"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Msg = { role: "user" | "assistant"; content: string; error?: boolean };

const STARTERS: { area: string; questions: string[] }[] = [
  { area: "Co-op", questions: ["Why can't a student see job postings?", "How do I release students for the job search?"] },
  { area: "Experiential", questions: ["How do I add a step to a workflow?", "How do I attach a workflow to a course?"] },
  { area: "Events", questions: ["How do I create an event with a waitlist?"] },
  { area: "Appointments", questions: ["How do I set up a new advisor?"] },
  { area: "Accounts", questions: ["What permissions does a student worker need to post jobs?"] },
];

const FRIENDLY_ERROR =
  "Sorry, I couldn't get an answer just now. Please try again in a moment. If it keeps happening, let the Orbis admin know.";

export default function Home() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 160) + "px";
  }, [input]);

  async function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    const history = [...messages.filter((m) => !m.error), { role: "user" as const, content: question }];
    setMessages([...messages, { role: "user", content: question }]);
    setInput("");
    setBusy(true);

    const controller = new AbortController();
    abortRef.current = controller;
    let answer = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-10).map(({ role, content }) => ({ role, content })) }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) throw new Error("request failed");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      setMessages((m) => [...m, { role: "assistant", content: "" }]);
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages((m) => [...m.slice(0, -1), { role: "assistant", content: answer }]);
      }
      if (!answer.trim()) throw new Error("empty answer");
    } catch {
      if (controller.signal.aborted) return;
      setMessages((m) => {
        const base = m[m.length - 1]?.role === "assistant" ? m.slice(0, -1) : m;
        return [...base, { role: "assistant", content: FRIENDLY_ERROR, error: true }];
      });
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
        setBusy(false);
        inputRef.current?.focus();
      }
    }
  }

  function newChat() {
    abortRef.current?.abort();
    abortRef.current = null;
    setBusy(false);
    setMessages([]);
    setInput("");
    inputRef.current?.focus();
  }

  const waiting = busy && messages[messages.length - 1]?.role === "user";

  return (
    <div className="flex h-dvh flex-col">
      <header className="border-b-4 border-gold bg-navy text-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <h1 className="text-lg font-bold sm:text-xl">Orbis Helper — StFX Xperience Portal</h1>
            <p className="text-sm text-white/80">Ask how to do something in Orbis.</p>
          </div>
          <button
            type="button"
            onClick={newChat}
            className="shrink-0 rounded-md border border-white/50 px-3 py-1.5 text-sm font-semibold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            New chat
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto" aria-live="polite" aria-busy={busy}>
        <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
          {messages.length === 0 ? (
            <section aria-labelledby="starters-heading">
              <h2 id="starters-heading" className="mb-4 text-base font-semibold text-navy">
                Not sure where to start? Try one of these:
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {STARTERS.map((group) => (
                  <div key={group.area}>
                    <h3 className="mb-2 border-l-4 border-gold pl-2 text-sm font-bold uppercase tracking-wide text-navy">
                      {group.area}
                    </h3>
                    <ul className="space-y-2">
                      {group.questions.map((q) => (
                        <li key={q}>
                          <button
                            type="button"
                            onClick={() => send(q)}
                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-[15px] text-navy hover:border-navy hover:bg-gold-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                          >
                            {q}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ) : (
            <ol className="space-y-6" aria-label="Conversation">
              {messages.map((m, i) =>
                m.role === "user" ? (
                  <li key={i} className="flex justify-end">
                    <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-navy px-4 py-2.5 text-white">
                      <span className="sr-only">You: </span>
                      {m.content}
                    </div>
                  </li>
                ) : (
                  <li key={i}>
                    <span className="sr-only">Orbis Helper: </span>
                    <div
                      className={
                        m.error
                          ? "rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-900"
                          : "prose prose-slate max-w-none prose-headings:text-navy prose-strong:text-navy prose-a:text-[#0070C0] prose-table:text-sm prose-th:bg-slate-50 prose-th:px-2 prose-td:px-2"
                      }
                    >
                      {m.error ? m.content : <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>}
                    </div>
                    {!m.error && m.content && !(busy && i === messages.length - 1) && <CopyButton text={m.content} />}
                  </li>
                ),
              )}
              {waiting && (
                <li aria-label="Orbis Helper is typing" className="flex gap-1.5 py-2">
                  <span className="dot h-2 w-2 rounded-full bg-navy" />
                  <span className="dot h-2 w-2 rounded-full bg-navy" />
                  <span className="dot h-2 w-2 rounded-full bg-navy" />
                </li>
              )}
            </ol>
          )}
          <div ref={bottomRef} />
        </div>
      </main>

      <div className="border-t border-slate-200 bg-white">
        <form
          className="mx-auto flex max-w-3xl items-end gap-2 px-4 pt-3 sm:px-6"
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <label htmlFor="question" className="sr-only">
            Your question about Orbis
          </label>
          <textarea
            id="question"
            ref={inputRef}
            rows={1}
            value={input}
            autoFocus
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send(input);
              }
            }}
            placeholder="Ask how to do something in Orbis…"
            className="min-h-11 flex-1 resize-none rounded-xl border border-slate-300 px-3.5 py-2.5 text-[15px] leading-snug placeholder:text-slate-500 focus:border-navy focus:outline-2 focus:outline-offset-1 focus:outline-gold"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="h-11 shrink-0 rounded-xl bg-navy px-5 font-semibold text-white hover:bg-navy-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-50"
          >
            Send
          </button>
        </form>
        <p className="mx-auto max-w-3xl px-4 pb-3 pt-2 text-center text-xs text-slate-600 sm:px-6">
          Answers are based on the StFX Orbis setup as last documented. If something looks different in the portal, check
          the named settings page.
        </p>
      </div>
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {}
      }}
      className="mt-2 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-navy hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
    >
      {copied ? "Copied" : "Copy"}
      <span className="sr-only" aria-live="polite">{copied ? " answer to clipboard" : " answer"}</span>
    </button>
  );
}
