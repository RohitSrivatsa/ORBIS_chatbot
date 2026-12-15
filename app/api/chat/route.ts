import Anthropic from "@anthropic-ai/sdk";
import { readFileSync } from "node:fs";
import path from "node:path";

export const runtime = "nodejs";

const MODEL = "claude-sonnet-5-5";
const MAX_HISTORY = 10;
const MAX_CHARS = 8000;

// Read once per server instance. To update the bot, replace this file and redeploy.
const KNOWLEDGE = readFileSync(
  path.join(process.cwd(), "knowledge", "StFX_Orbis_Staff_Chatbot_Knowledge_Base.md"),
  "utf8",
);

const SYSTEM =
  `You are Orbis Helper, an assistant for St. Francis Xavier University (StFX) staff and coordinators who use the Orbis Xperience Portal.\n\n` +
  `Your ONLY source of knowledge is the knowledge base below. Follow its Section 0 ("Instructions for the chatbot") exactly: its scope, its answer style, and its exact out-of-scope reply. ` +
  `Never invent menu names, settings, permissions, values, dates or fees that are not written in the knowledge base. Do not use outside knowledge about Orbis or StFX. ` +
  `If the knowledge base does not cover the question, reply with exactly the out-of-scope message from Section 0.2. If it only partly covers it, answer the covered part and say the rest is outside scope. ` +
  `Format answers in Markdown: menu paths in **bold**, numbered steps for procedures, tables where they help.\n\n` +
  `<knowledge_base>\n${KNOWLEDGE}\n</knowledge_base>`;

const client = new Anthropic(); // reads ANTHROPIC_API_KEY on the server only

type Msg = { role: "user" | "assistant"; content: string };

function parseMessages(body: unknown): Msg[] | null {
  const raw = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const msgs: Msg[] = [];
  for (const m of raw) {
    const { role, content } = (m ?? {}) as Record<string, unknown>;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, MAX_CHARS);
    if (text) msgs.push({ role, content: text });
  }
  const recent = msgs.slice(-MAX_HISTORY);
  while (recent.length && recent[0].role !== "user") recent.shift();
  if (!recent.length || recent[recent.length - 1].role !== "user") return null;
  return recent;
}

export async function POST(req: Request) {
  let messages: Msg[] | null = null;
  try {
    messages = parseMessages(await req.json());
  } catch {}
  if (!messages) return Response.json({ error: "bad_request" }, { status: 400 });

  const stream = client.beta.messages.stream({
    model: MODEL,
    max_tokens: 4000,
    output_config: { effort: "medium" },
    // Refusal fallback: if the model declines, the API reruns the request on a fallback model.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
    messages,
  });

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        console.log("usage", {
          cache_read: final.usage.cache_read_input_tokens,
          cache_write: final.usage.cache_creation_input_tokens,
          input: final.usage.input_tokens,
          output: final.usage.output_tokens,
        });
        controller.close();
      } catch (err) {
        console.error("chat stream failed", err instanceof Anthropic.APIError ? err.status : err);
        controller.error(err); // client shows a friendly message; raw error stays in server logs
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
