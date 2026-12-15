// Self-check: node scripts/check.cjs
// 1. Sample questions get the right answer.  2. Every FAQ question finds itself.
// 3. Every bold menu name and "Go to" step in faq.md exists in the knowledge base (nothing invented).
const fs = require("fs");
const path = require("path");
const S = require("../assets/search.js");

const read = (f) => fs.readFileSync(path.join(__dirname, "../knowledge", f), "utf8");
const kb = read("StFX_Orbis_Staff_Chatbot_Knowledge_Base.md");
const faqMd = read("faq.md");
const index = S.buildIndex(kb, faqMd);
let fail = 0;
const bad = (msg) => { fail++; console.log("FAIL  " + msg); };

const cases = [
  ["A student can't see any job postings, what do I check?", /Have they submitted a \*\*Student Intention/],
  ["How do I give someone Experiential admin access?", /Manage Administrators[\s\S]*Experiential Education Admin|Experiential Education Admin[\s\S]*Manage Administrators/],
  ["What's the weather today?", null],
  ["What's the co-op fee for 2027?", null],
  ["How to add a co-op job posting", /Post a Job/],
  ["How to add a student", /Add a Student|Create An Account/],
  ["How do I release students for the job search?", /Releas/],
  ["How do I add a step to a workflow?", /Add New Step/],
  ["How do I attach a workflow to a course?", /Associate Term Courses/],
  ["How do I create an event with a waitlist?", /Enable Waiting List/],
  ["How do I set up a new advisor?", /Manage Member Providers/],
  ["What permissions does a student worker need to post jobs?", /Posting Rights/],
  ["reset my password", null],
];
for (const [q, want] of cases) {
  const r = S.search(index, q);
  const got = r.outOfScope ? S.OUT_OF_SCOPE : S.answerMarkdown(r.results[0]);
  const ok = want === null ? r.outOfScope : !r.outOfScope && want.test(got);
  ok ? console.log(`PASS  ${q}`) : bad(`${q}\n      → ${got.slice(0, 120).replace(/\n/g, " ")}`);
}

// Each curated question should come back as the top answer (or second, when two are near twins).
for (const f of index.faqs) {
  const r = S.search(index, f.q);
  const top2 = r.results.slice(0, 2).map((x) => x.p.faq && x.p.faq.q);
  if (r.outOfScope || !top2.includes(f.q)) bad(`FAQ doesn't find itself: ${f.q}`);
  if (!f.body) bad(`FAQ has no answer: ${f.q}`);
}

// Grounding: names must exist in the knowledge base. Generic place words are allowed.
const KB = kb.toLowerCase();
const GENERIC = /^(any search results list|global search box \(top-left\)|module|record|their record|employer record|student record|job posting|co-op record|event|workflow step|workflow template|experience type|placement record|work term record|search results|dashboard|back to module configuration)$/i;
const norm = (s) => s.toLowerCase().replace(/\\/g, "").trim();
for (const f of index.faqs) {
  for (const seg of f.path) if (!GENERIC.test(seg) && !KB.includes(norm(seg))) bad(`"Go to" step not in KB: "${seg}" (${f.q})`);
  for (const m of f.body.matchAll(/\*\*(.+?)\*\*/g)) {
    const names = m[1].split(/\s*→\s*/); // a bold click path: check each step
    for (const n of names) if (!/\[/.test(n) && !KB.includes(norm(n).replace(/\.$/, ""))) bad(`Bold name not in KB: "${n}" (${f.q})`);
  }
}

console.log(`\n${index.faqs.length} questions, ${index.passages.length} passages; ${fail} failed`);
process.exit(fail ? 1 : 0);
