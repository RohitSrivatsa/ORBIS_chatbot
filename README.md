# Orbis Helper — StFX Xperience Portal

A simple chatbot for StFX staff and coordinators who use Orbis. It answers from one file:
`knowledge/StFX_Orbis_Staff_Chatbot_Knowledge_Base.md`.

It runs entirely in the browser on GitHub Pages. No server, no API key, no account, nothing stored.

**Live site:** https://rohitsrivatsa.github.io/ORBIS_chatbot/

## How it works

The page loads the knowledge base and matches each question to the closest part of it by keywords
(`assets/search.js`). It shows that part word for word, so it never invents menu names or settings.
If nothing matches well, it gives the out-of-scope reply.

It is keyword search, not AI: an unusual phrasing can miss. The "Also related" links under each
answer usually catch it; otherwise, rephrase with the Orbis term (e.g. "posting", "workflow", "waitlist").

## Update the knowledge

1. Replace `knowledge/StFX_Orbis_Staff_Chatbot_Knowledge_Base.md` with the new version (same file name).
   Keep the `## 1. …` / `### 1.1 …` heading structure; answers are cut at those headings.
2. Push to `main`. GitHub Pages republishes in about a minute.

Optional check before pushing (needs Node):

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
