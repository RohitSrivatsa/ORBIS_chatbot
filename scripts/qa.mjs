// Asks the four QA questions against a running app (npm run dev) and checks the answers.
const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const OUT = "That's outside the scope of this chatbot. I can only help with how to use and configure the StFX Orbis portal.";

const cases = [
  { q: "A student can't see any job postings, what do I check?", check: (a) => /\n\s*1\./.test(a) && /\n\s*2\./.test(a), want: "ordered checklist" },
  { q: "How do I give someone Experiential admin access?", check: (a) => /Manage Administrators/i.test(a) && /permission/i.test(a), want: "permission + Manage Administrators" },
  { q: "What's the weather today?", check: (a) => a.trim().replace(/["“”]/g, "").includes(OUT), want: "out-of-scope reply" },
  { q: "What's the co-op fee for 2027?", check: (a) => a.trim().replace(/["“”]/g, "").includes(OUT), want: "out-of-scope reply" },
];

let failed = 0;
for (const { q, check, want } of cases) {
  const res = await fetch(`${BASE}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: [{ role: "user", content: q }] }),
  });
  const answer = res.ok ? await res.text() : `HTTP ${res.status}`;
  const ok = res.ok && check(answer);
  if (!ok) failed++;
  console.log(`\n=== ${ok ? "PASS" : "FAIL"} (${want}) — ${q}\n${answer}`);
}
process.exit(failed ? 1 : 0);
