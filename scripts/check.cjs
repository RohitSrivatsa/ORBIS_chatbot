// Self-check: node scripts/check.cjs  — asks sample questions and checks the passage each one gets.
const fs = require("fs");
const path = require("path");
const S = require("../assets/search.js");

const md = fs.readFileSync(path.join(__dirname, "../knowledge/StFX_Orbis_Staff_Chatbot_Knowledge_Base.md"), "utf8");
const index = S.buildIndex(md);

const cases = [
  ["A student can't see any job postings, what do I check?", /Have they submitted a \*\*Student Intention/],
  ["How do I give someone Experiential admin access?", /Manage Administrators[\s\S]*permission|permission[\s\S]*Manage Administrators/],
  ["What's the weather today?", null],
  ["What's the co-op fee for 2027?", null],
  ["Why can't a student see job postings?", /Have they submitted a \*\*Student Intention/],
  ["How do I release students for the job search?", /Releas/],
  ["How do I add a step to a workflow?", /Add New Step/],
  ["How do I attach a workflow to a course?", /Associate Term Courses/],
  ["How do I create an event with a waitlist?", /Enable Waiting List/],
  ["How do I set up a new advisor?", /Manage Member Providers/],
  ["What permissions does a student worker need to post jobs?", /Posting Rights/],
];

let fail = 0;
for (const [q, want] of cases) {
  const r = S.search(index, q);
  const got = r.outOfScope ? S.OUT_OF_SCOPE : S.answerMarkdown(r.results[0]);
  const ok = want === null ? r.outOfScope : !r.outOfScope && want.test(got);
  if (!ok) fail++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${q}\n      → [${r.outOfScope ? "out of scope" : r.results[0].p.section.title}] ${got.slice(0, 110).replace(/\n/g, " ")}\n`);
}
console.log(`${index.passages.length} passages indexed; ${fail} failed`);
process.exit(fail ? 1 : 0);
