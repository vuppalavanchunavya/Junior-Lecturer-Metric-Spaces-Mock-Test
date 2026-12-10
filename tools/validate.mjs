// Static checks on the question banks (Paper 1 and Paper 2). Run: node tools/validate.mjs   (exit code 1 on any problem)
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ['js/questions.js', 'js/questions2.js', 'js/questions3.js', 'js/questions4.js', 'js/content.js']) vm.runInContext(readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'), ctx, { filename: f });
const { QUESTIONS, QUESTIONS2, QUESTIONS3, QUESTIONS4, TOPICS, LEVELS, CONTENT } = ctx.window;

const errors = [];
const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim().toLowerCase();
const levelFor = (n) => (n <= 10 ? 1 : n <= 25 ? 2 : n <= 40 ? 3 : 4);
const allowedTags = /<\/?(b|i|sub|sup|br)>/g;

function check(Q, label) {
  const err = (m) => errors.push(`${label} ${m}`);
  if (!Array.isArray(Q) || Q.length !== 50) { err(`expected 50 questions, found ${Q?.length}`); return new Set(); }
  const ids = new Set(), texts = new Set();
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
    // every rendered field may use only simple inline tags; a bare "<" must be written &lt;
    const fields = [q.q, q.sub, q.concept, q.why, ...q.o, ...Object.values(q.wrong || {}), ...(q.steps || [])];
    if (fields.some((f) => /</.test(String(f).replace(allowedTags, '')))) err(`${tag}: stray "<" in rendered text (use &lt;)`);
    topicCount[q.topic] = (topicCount[q.topic] || 0) + 1;
    levelCount[q.level] = (levelCount[q.level] || 0) + 1;
  });
  if (Math.max(...pos) > 16 || Math.min(...pos) < 9) err(`answer letters unbalanced: A${pos[0]} B${pos[1]} C${pos[2]} D${pos[3]}`);
  for (const t of Object.keys(TOPICS)) if (!topicCount[t]) err(`topic ${t} (${TOPICS[t].name}) has no question`);

  console.log(`${label}: ${Q.length} questions`);
  console.log(`  answer letters: A ${pos[0]}  B ${pos[1]}  C ${pos[2]}  D ${pos[3]}`);
  console.log('  levels:', Object.entries(levelCount).map(([l, c]) => `${LEVELS[l]} ${c}`).join(' | '));
  for (const [t, c] of Object.entries(topicCount).sort()) console.log(`  ${t} ${String(c).padStart(2)}  ${TOPICS[t].name}`);
  return texts;
}

const t1 = check(QUESTIONS, 'Paper 1');
const t2 = check(QUESTIONS2, 'Paper 2');
const t3 = check(QUESTIONS3, 'Paper 3');
const t4 = check(QUESTIONS4, 'Paper 4');
for (const t of t2) if (t1.has(t)) errors.push(`Paper 2 repeats a Paper 1 question word for word: "${t.slice(0, 70)}…"`);
for (const t of t3) if (t1.has(t) || t2.has(t)) errors.push(`Paper 3 repeats an earlier question word for word: "${t.slice(0, 70)}…"`);
for (const t of t4) if (t1.has(t) || t2.has(t) || t3.has(t)) errors.push(`Paper 4 repeats an earlier question word for word: "${t.slice(0, 70)}…"`);
QUESTIONS3.forEach((q, i) => { if (!q.src || q.src.length < 8) errors.push(`Paper 3 Q${i + 1}: missing source (src)`); });
if (!CONTENT || !CONTENT.revision?.length || !CONTENT.plan || !CONTENT.pyq?.length) errors.push('content.js: revision sheet, plan or PYQ notes missing');
if (!CONTENT?.focus?.[2]?.length || !CONTENT?.focus?.[3]?.length) errors.push('content.js: Paper 2 / Paper 3 focus notes missing');

if (errors.length) { console.error(`\n${errors.length} problem(s):\n - ` + errors.join('\n - ')); process.exit(1); }
console.log('\nOK: all checks passed');
