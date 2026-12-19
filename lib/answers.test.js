import test from "node:test";
import assert from "node:assert/strict";
import { builtInAnswer } from "./answers.js";
import { resume, resumeText } from "./resume.js";
import handler from "../api/chat.js";

const ids = new Set(resume.flatMap((s) => s.lines.map((l) => l.id)));
const cases = [
  ["What is Jai's React experience?", /React/],
  ["How did Jai cut ticket work by 80%?", /80%/],
  ["Is Jai open to relocation?", /relocation/],
  ["What has Jai done with SEO?", /70%/],
  ["Does he know Angular?", /isn't listed/],
  ["Has Jai used Node.js or Python?", /aren't listed/],
  ["JavaScript skills?", /JavaScript/],
  ["What is the expected salary?", /isn't on the resume/],
  ["What is the notice period?", /isn't on the resume/],
  ["Give me the phone number", /LinkedIn/],
  ["Where did Jai study?", /Poornima/],
  ["What languages does Jai speak?", /Japanese/],
  ["How many years of experience?", /7\+/],
  ["Tell me about Jai", /web developer/],
  ["Power Apps?", /Power Automate/],
  ["Where does Jai work now?", /Women First Digital/],
  ["Which programming languages does Jai know?", /TypeScript/],
  ["Can Jai work in an office?", /LinkedIn|relocation/],
  ["Why should we hire Jai?", /80%/],
  ["Can Jai start immediately?", /isn't on the resume/],
  ["How can I hire Jai?", /LinkedIn/],
  ["When did Jai join WFD?", /August 2020/],
  ["How long has Jai worked at WFD?", /August 2020/],
  ["What did Jai do before WFD?", /Lamppost/],
  ["Does Jai have remote work experience?", /remotely/],
  ["Is Jai full stack?", /Front-end Focus/],
  ["Can I get the resume?", /Download resume/],
  ["When can Jai join?", /isn't on the resume/],
  ["hello", /Hello/],
  ["what is the weather", /couldn't find/],
];
for (const [q, expected] of cases) {
  test(q, () => {
    const a = builtInAnswer(q);
    assert.match(a.reply, expected);
    a.sources.forEach((s) => assert.ok(ids.has(s), s));
  });
}
test("no private contact details", () => assert.doesNotMatch(resumeText, /@|\d{10}/));

const call = async (method, body) => {
  const out = {};
  const res = { status(c) { out.code = c; return this; }, json(d) { out.data = d; return this; } };
  await handler({ method, body, headers: {} }, res);
  return out;
};
test("api works without a key", async () => {
  delete process.env.GEMINI_API_KEY;
  const r = await call("POST", { message: "SEO?" });
  assert.equal(r.code, 200);
  assert.match(r.data.reply, /70%/);
});
test("api rejects bad input", async () => {
  assert.equal((await call("GET")).code, 405);
  assert.equal((await call("POST", { message: "" })).code, 400);
  assert.equal((await call("POST", { message: "a".repeat(501) })).code, 400);
});
test("api falls back when Gemini fails", async () => {
  process.env.GEMINI_API_KEY = "invalid";
  const r = await call("POST", { message: "SEO?" });
  delete process.env.GEMINI_API_KEY;
  assert.match(r.data.reply, /70%/);
});
