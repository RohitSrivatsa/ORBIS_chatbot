# Orbis Helper

A chat page for StFX staff and coordinators who use the Orbis Xperience Portal. It answers "how do I…" questions using **only** the knowledge base file in `knowledge/`.

- Next.js (App Router) + TypeScript + Tailwind, hosted on Vercel
- Claude (`claude-sonnet-5-5`) through the Anthropic API, with streamed answers
- The whole knowledge base goes into the system prompt on every request, with prompt caching, so repeat questions are cheap. There is no vector database and no RAG.
- No database. Conversations are never stored on the server. Chat history lives in the browser tab and is gone when the tab closes or someone clicks **New chat**.
- Open link: anyone with the URL can use it.

## Updating the bot's knowledge

1. Replace `knowledge/StFX_Orbis_Staff_Chatbot_Knowledge_Base.md` with the new version. Keep the exact file name.
2. Commit and push to `main`.
3. Vercel redeploys on its own. When the deploy shows **Ready**, the bot uses the new file.

That's all. No code changes are needed. Section 0 of the file controls the bot's scope, answer style and out-of-scope reply, so edit it there if you want different behaviour.

## Local setup

You need Node.js 20 or newer.

```bash
npm install
```

```bash
cp .env.example .env.local
```

Open `.env.local` and paste your Anthropic API key after `ANTHROPIC_API_KEY=`. You can create a key at console.anthropic.com → API Keys.

```bash
npm run dev
```

Then open http://localhost:3000.

To run the four quality-check questions against the running app:

```bash
npm run test:qa
```

## Environment variables

| Name | Where | What |
|---|---|---|
| `ANTHROPIC_API_KEY` | `.env.local` locally; Vercel → Project → Settings → Environment Variables in production | Your Anthropic API key. It is only read on the server. Never give it a `NEXT_PUBLIC_` prefix, because that would expose it to the browser. |

## Deploying to Vercel

1. Sign in at vercel.com and click **Add New… → Project**.
2. Import the `ORBIS_chatbot` GitHub repository. Vercel detects Next.js; leave the build settings as they are.
3. Under **Environment Variables**, add `ANTHROPIC_API_KEY` with your key.
4. Click **Deploy**. Every push to `main` redeploys automatically after that.

The URL Vercel gives you is the link to share with staff.

## Files

| Path | What it does |
|---|---|
| `knowledge/StFX_Orbis_Staff_Chatbot_Knowledge_Base.md` | The bot's only knowledge |
| `app/api/chat/route.ts` | Server route: builds the prompt, calls Claude, streams the answer |
| `app/page.tsx` | The chat page |
| `scripts/qa.mjs` | Quality-check questions |
