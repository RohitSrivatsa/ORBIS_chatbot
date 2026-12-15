# Orbis Helper — StFX Xperience Portal

A simple chatbot for StFX staff and coordinators who use Orbis. It answers from one file:
`knowledge/StFX_Orbis_Staff_Chatbot_Knowledge_Base.md`.

It runs entirely in the browser on GitHub Pages. No server, no API key, no account, nothing stored.

**Live site:** https://rohitsrivatsa.github.io/ORBIS_chatbot/

## How it works

Two files in `knowledge/` drive every answer:

- `faq.md` — about 130 common questions, each with a "Go to" click path and short steps. These show first.
- `StFX_Orbis_Staff_Chatbot_Knowledge_Base.md` — the full guide. Used when no common question fits.

The page matches the question by keywords (`assets/search.js`) and shows the text word for word, so it never
invents menu names. If nothing matches well, it gives the out-of-scope reply. It is keyword search, not AI:
an unusual phrasing can miss, so the "Related questions" links and the question list help.

## Update the answers

**Add or fix a common question** — edit `knowledge/faq.md`:

```
## Co-op students                      ← group in the question list

### How do I add a student to co-op?   ← the question
Also: add student, enrol student        ← other wordings (helps search)
Go to: Co-op > COOP > ⋮ Actions > Add a Student

1. Step one…
2. Step two…
```

Only use menu names that are in the knowledge base file. The check below flags any that aren't.

**Update the full guide** — replace `knowledge/StFX_Orbis_Staff_Chatbot_Knowledge_Base.md` (same file name,
same `## 1. …` / `### 1.1 …` heading structure).

Push to `main`. GitHub Pages republishes in about a minute.

Check before pushing (needs Node):

```bash
node scripts/check.cjs
```

## GitHub Pages setting

Settings → Pages → Source: **Deploy from a branch** → Branch: **main**, folder **/ (root)**.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
