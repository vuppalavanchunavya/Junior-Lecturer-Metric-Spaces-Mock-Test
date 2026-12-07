// Static checks on the question bank. Run: node tools/validate.mjs   (exit code 1 on any problem)
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ['js/questions.js', 'js/content.js']) vm.runInContext(readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'), ctx, { filename: f });
const { QUESTIONS: Q, TOPICS, LEVELS, CONTENT } = ctx.window;

const errors = [];
const err = (m) => errors.push(m);
const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim().toLowerCase();

if (!Array.isArray(Q) || Q.length !== 50) err(`expected 50 questions, found ${Q?.length}`);
const ids = new Set(), texts = new Set();
const levelFor = (n) => (n <= 10 ? 1 : n <= 25 ? 2 : n <= 40 ? 3 : 4);
const pos = [0, 0, 0, 0], topicCount = {}, levelCount = {};

Q.forEach((q, i) => {
  const n = i + 1, tag = `Q${n}`;
  if (q.id !== n) err(`${tag}: id is ${q.id}, expected ${n} (ids must run 1..50 in order)`);
  if (ids.has(q.id)) err(`${tag}: duplicate id`); ids.add(q.id);
  const t = strip(q.q);
  if (!t || t.length < 15) err(`${tag}: question text missing or too short`);
  if (texts.has(t)) err(`${tag}: duplicate question text`); texts.add(t);
  if (!TOPICS[q.topic]) err(`${tag}: unknown topic ${q.topic}`);
  if (!q.sub) err(`${tag}: missing subtopic`);
  if (q.level !== levelFor(n)) err(`${tag}: level ${q.level} but position needs ${levelFor(n)} (${LEVELS[levelFor(n)]})`);
  if (!Array.isArray(q.o) || q.o.length !== 4) err(`${tag}: needs exactly 4 options`);
  else {
    q.o.forEach((o, k) => { if (!strip(o)) err(`${tag}: option ${'ABCD'[k]} empty`); });
    if (new Set(q.o.map(strip)).size !== 4) err(`${tag}: options are not distinct`);
  }
  if (!Number.isInteger(q.a) || q.a < 0 || q.a > 3) err(`${tag}: answer index ${q.a} out of range`);
  else pos[q.a]++;
  for (const k of ['concept', 'why']) if (!q[k] || strip(q[k]).length < 25) err(`${tag}: explanation field "${k}" missing or too short`);
  const wrongKeys = Object.keys(q.wrong || {}).map(Number).sort();
  const expected = [0, 1, 2, 3].filter((k) => k !== q.a);
  if (JSON.stringify(wrongKeys) !== JSON.stringify(expected)) err(`${tag}: "wrong" must explain exactly options ${expected.map((k) => 'ABCD'[k]).join(', ')}; has ${wrongKeys.map((k) => 'ABCD'[k]).join(', ')}`);
  for (const k of wrongKeys) if (strip(q.wrong[k]).length < 15) err(`${tag}: explanation for wrong option ${'ABCD'[k]} too short`);
  if (q.steps && (!Array.isArray(q.steps) || q.steps.some((s) => !strip(s)))) err(`${tag}: empty step`);
  if (/[<>]/.test(q.q.replace(/<\/?(b|i|sub|sup|br)>/g, ''))) err(`${tag}: stray < or > in question text (use &lt; &gt;)`);
  topicCount[q.topic] = (topicCount[q.topic] || 0) + 1;
  levelCount[q.level] = (levelCount[q.level] || 0) + 1;
});

if (Math.max(...pos) > 16 || Math.min(...pos) < 9) err(`answer letters unbalanced: A${pos[0]} B${pos[1]} C${pos[2]} D${pos[3]}`);
for (const t of Object.keys(TOPICS)) if (!topicCount[t]) err(`topic ${t} (${TOPICS[t].name}) has no question`);
if (!CONTENT || !CONTENT.revision?.length || !CONTENT.plan || !CONTENT.pyq?.length) err('content.js: revision sheet, plan or PYQ notes missing');

console.log(`questions: ${Q.length}`);
console.log(`answer letters: A ${pos[0]}  B ${pos[1]}  C ${pos[2]}  D ${pos[3]}`);
console.log('levels:', Object.entries(levelCount).map(([l, c]) => `${LEVELS[l]} ${c}`).join(' | '));
console.log('topics:'); for (const [t, c] of Object.entries(topicCount).sort()) console.log(`  ${t} ${String(c).padStart(2)}  ${TOPICS[t].name}`);
if (errors.length) { console.error(`\n${errors.length} problem(s):\n - ` + errors.join('\n - ')); process.exit(1); }
console.log('\nOK: all checks passed');
