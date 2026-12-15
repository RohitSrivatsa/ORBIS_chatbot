// Offline answer engine: splits the knowledge base into passages and returns the
// best match for a question, word for word. No AI, no network calls.
// shortcut: keyword matching (BM25 + prefix match), not language understanding; upgrade to an LLM backend if phrasing misses become common.
(function (root) {
  const OUT_OF_SCOPE =
    "That's outside the scope of this chatbot. I can only help with how to use and configure the StFX Orbis portal.";

  const STOP = new Set(("a an the and or of to in on for at by with from as is are was be been do does did i me my we our " +
    "you your it its this that these those how what why where when which who whom can could should would will " +
    "there their them they he she his her not no yes if then so than too very just about into out up get got " +
    "need needs want make see find use using some any all one give gives someone somebody anyone person " +
    "people help tell show way thing please able go new").split(" "));

  function stem(w) {
    if (w.length > 5 && w.endsWith("ings")) w = w.slice(0, -1);
    if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3).replace(/([^aeiou])\1$/, "$1");
    if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
    if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2).replace(/([^aeiou])\1$/, "$1");
    if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) w = w.slice(0, -1);
    if (w.length > 4 && w.endsWith("e")) w = w.slice(0, -1); // approve ~ approving ~ approved
    return w;
  }

  function tokenize(text) {
    return text
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/\b(can't|cannot|can not|unable to)\b/g, " cant ")
      .replace(/\b(isn't|doesn't|won't|aren't|don't|didn't|not)\b/g, " not_ ")
      .replace(/\blog(ged|ging)? ?in(to)?\b/g, " login ")
      .replace(/co-op/g, "coop")
      .replace(/wait ?list|waiting list/g, "waitlist")
      .replace(/[^a-z0-9]+/g, " ")
      .split(" ")
      .filter((w) => w.length > 1 && !STOP.has(w))
      .map(stem);
  }

  // ---- Parse the markdown into passages -------------------------------------
  function parse(md) {
    const lines = md.replace(/\r/g, "").split("\n");
    const sections = []; // {h2, title, md}
    let h2 = "", sec = null;
    const newSec = (title) => { sec = { h2, title, lines: [] }; sections.push(sec); };
    for (const line of lines) {
      const m = /^(#{1,4}) (.*)/.exec(line);
      if (m && m[1].length === 2) { h2 = m[2]; newSec(m[2]); continue; }
      if (m && m[1].length === 3) { newSec(m[2]); continue; }
      if (!sec || /^0\./.test(h2)) continue; // skip the title block and the bot instructions
      sec.lines.push(line);
    }

    const passages = [];
    for (const s of sections) {
      s.md = s.lines.join("\n").trim().replace(/\n-{3,}$/, "").trim();
      // split into blocks on blank lines, keeping code fences whole
      const blocks = [];
      let cur = [], fence = false;
      for (const line of s.lines) {
        if (line.startsWith("```")) fence = !fence;
        if (!fence && line.trim() === "" ) { if (cur.length) blocks.push(cur), (cur = []); continue; }
        cur.push(line);
      }
      if (cur.length) blocks.push(cur);

      let sub = ""; // nearest #### heading inside the section
      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];
        if (/^#### /.test(b[0])) { sub = b[0].slice(5); if (b.length === 1) continue; }
        if (b[0].startsWith("---")) continue;
        if (b[0].startsWith("|")) {
          // one passage per table row, each with the header row for context
          const [head, sep, ...rows] = b;
          for (const row of rows) passages.push(mk(s, sub, [head, sep, row].join("\n"), row.split("|")[1]));
          continue;
        }
        let text = b.join("\n");
        // a lead-in line ending with ":" belongs with the list that follows it
        if (/:\**\s*$/.test(text) && blocks[i + 1] && /^(\d+\.|-) /.test(blocks[i + 1][0])) {
          text += "\n\n" + blocks[++i].join("\n");
        }
        if (b.every((l) => /^(- |  )/.test(l)) && b.length > 1) {
          // a plain bullet list: one passage per bullet (with its indented sub-lines)
          const items = [];
          for (const l of b) l.startsWith("- ") ? items.push([l]) : items[items.length - 1].push(l);
          for (const it of items) passages.push(mk(s, sub, it.join("\n")));
          continue;
        }
        passages.push(mk(s, sub, text));
      }
    }
    return { sections, passages };
  }

  function mk(section, sub, text, label) {
    const head = (sub ? sub + " " : "") + section.title.replace(/^[\d.]+/, "") + " " + (label || "");
    const weight = /^8\./.test(section.h2) ? 0.5 : 1; // glossary defines terms; prefer how-to passages
    return { section, sub, text, weight, tokens: tokenize(text), headTokens: tokenize(head) };
  }

  // ---- Curated questions (knowledge/faq.md) -----------------------------------
  // "## Area", then "### Question", optional "Also:" and "Go to:" lines, then the answer.
  function parseFaq(md) {
    const faqs = [];
    let area = "", cur = null;
    for (const line of (md || "").replace(/\r/g, "").split("\n")) {
      const m = /^(#{2,3}) (.*)/.exec(line);
      if (m && m[1] === "##") { area = m[2].trim(); cur = null; continue; }
      if (m) { cur = { area, q: m[2].trim(), also: "", path: [], lines: [] }; faqs.push(cur); continue; }
      if (!cur) continue;
      if (/^Also:/i.test(line)) cur.also = line.slice(5).trim();
      else if (/^Go to:/i.test(line)) cur.path = line.slice(6).split(">").map((x) => x.trim()).filter(Boolean);
      else cur.lines.push(line);
    }
    for (const f of faqs) f.body = f.lines.join("\n").trim();
    return faqs;
  }

  function faqPassage(f) {
    const section = { h2: f.area, title: f.q, md: f.body };
    return { section, sub: "", text: f.body, faq: f, weight: 1.4, // hand-written answers beat raw passages
      qTokens: [...new Set(tokenize(f.q))], tokens: tokenize(f.body), headTokens: tokenize(f.q + " " + f.also + " " + f.path.join(" ")) };
  }

  // ---- BM25 index ------------------------------------------------------------
  function buildIndex(md, faqMd) {
    const { sections, passages } = parse(md);
    const faqs = parseFaq(faqMd);
    passages.push(...faqs.map(faqPassage));
    const df = new Map();
    let total = 0;
    for (const p of passages) {
      p.tf = new Map();
      for (const t of p.tokens) p.tf.set(t, (p.tf.get(t) || 0) + 1);
      for (const t of p.headTokens) p.tf.set(t, (p.tf.get(t) || 0) + 2); // headings are curated: weight them above body text
      p.len = p.tokens.length + p.headTokens.length;
      total += p.len;
      for (const t of p.tf.keys()) df.set(t, (df.get(t) || 0) + 1);
    }
    const N = passages.length;
    const idf = (t) => Math.log(1 + (N - (df.get(t) || 0) + 0.5) / ((df.get(t) || 0) + 0.5));
    return { sections, passages, faqs, df, idf, avg: total / N, vocab: [...df.keys()] };
  }

  // Query words also match vocabulary words that share a 4+ letter prefix (admin ~ administrators).
  function expand(index, q) {
    if (index.df.has(q)) return [[q, 1]];
    if (q.length < 4) return [];
    return index.vocab
      .filter((v) => v.length >= 4 && (v.startsWith(q) || q.startsWith(v)))
      .map((v) => [v, 0.7]);
  }

  function search(index, question) {
    const qTokens = [...new Set(tokenize(question))];
    if (!qTokens.length) return { outOfScope: true, results: [] };
    const k1 = 1.2, b = 0.4;
    const maxIdf = Math.log(1 + (index.passages.length + 0.5) / 0.5);
    const definition = /^\s*(what('s| is| are| does)|define|meaning)\b/i.test(question) && qTokens.length <= 3;
    const scored = index.passages.map((p) => {
      let score = 0, matchedWeight = 0, hits = 0;
      for (const q of qTokens) {
        let best = 0;
        for (const [t, w] of expand(index, q)) {
          const tf = p.tf.get(t);
          if (!tf) continue;
          const s = w * index.idf(t) * ((tf * (k1 + 1)) / (tf + k1 * (1 - b + (b * p.len) / index.avg)));
          if (s > best) best = s;
        }
        if (best) { score += best; hits++; matchedWeight += qWeight(index, q, maxIdf); }
      }
      const share = hits / qTokens.length; // passages that match more of the question rank higher
      // a curated question worded like the user's question gets up to double weight
      const like = p.faq ? jaccard(qTokens, p.qTokens) : 0;
      return { p, score: score * (definition && p.weight < 1 ? 2 : p.weight) * share * share * (1 + like), matchedWeight };
    });
    scored.sort((a, b2) => b2.score - a.score);

    const totalWeight = qTokens.reduce((s, q) => s + qWeight(index, q, maxIdf), 0);
    const top = scored[0];
    const coverage = top.matchedWeight / totalWeight;
    const h2 = top.p.section.h2;
    const scopeSection = /^0\./.test(h2) || /^9\./.test(h2);
    if (!top.score || coverage < 0.6 || scopeSection) return { outOfScope: true, results: scored.slice(0, 5) };
    return { outOfScope: false, results: scored.filter((r) => r.score > 0).slice(0, 5), coverage };
  }

  function jaccard(a, b) {
    const B = new Set(b);
    const inter = a.filter((x) => B.has(x)).length;
    return inter / (a.length + B.size - inter || 1);
  }

  // How much a query word "matters": unknown words count as much as the rarest word.
  function qWeight(index, q, maxIdf) {
    const forms = expand(index, q);
    return forms.length ? Math.max(...forms.map(([t]) => index.idf(t))) : maxIdf;
  }

  // Short sections read best whole (steps + notes); long ones show just the matching passage.
  function answerMarkdown(result) {
    const p = result.p;
    if (p.faq) return p.faq.body;
    return p.section.md.length <= 900 ? p.section.md : (p.sub ? "#### " + p.sub + "\n\n" : "") + p.text;
  }

  const api = { OUT_OF_SCOPE, buildIndex, parseFaq, search, tokenize, answerMarkdown };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.OrbisSearch = api;
})(this);
