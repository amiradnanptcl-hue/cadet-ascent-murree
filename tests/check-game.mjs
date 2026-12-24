// Run from the repository root with Node 20 or later, or pass the site directory.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { runInNewContext } from 'node:vm';

const source = readFileSync(resolve(process.argv[2] ?? 'docs', 'academy.js'), 'utf8');

// Use the game's data, paper generator and scoring logic directly. No rendering,
// network or persistent storage is necessary. Top-level declarations start in
// column zero and functions end either on the first line or at a closing brace.
const lines = source.split(/\r?\n/);
function declaration(prefix) {
  const start = lines.findIndex(line => line.startsWith(prefix));
  assert(start >= 0, 'Missing declaration ' + prefix);
  if (!/[{[]$/.test(lines[start].trimEnd())) return lines[start];
  const end = lines.findIndex((line, i) => i > start && /^[}\]]$/.test(line));
  assert(end > start, 'Unclosed declaration ' + prefix);
  return lines.slice(start, end + 1).join('\n');
}
const snippets = ['const BANK=', 'const subj=', 'const interview=', 'const objective='].map(declaration);
for (const fn of ['blank', 'shuffle', 'sampleIDs', 'pickBank', 'openSet', 'newMock',
  'maxMarks', 'tally', 'layout', 'inUrdu']) {
  snippets.push(declaration('function ' + fn + '('));
}

const game = runInNewContext(`
  'use strict';
  const range = n => Array.from({length:n}, (_,i) => i);
  const storeGame = () => {}, renderQuiz = () => {};
  let seed = 202728;
  Math.random = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
  ${snippets.join('\n')}
  const save = blank();
  ({BANK, WORDS, UNITS, subj, marks, interview, save, layout, inUrdu, tally, newMock, itemKey})
`, {}, { timeout: 2000, contextCodeGeneration: { strings: false, wasm: false } });
const { BANK, WORDS, UNITS, subj, marks, interview, save, layout, inUrdu, tally, newMock, itemKey } = game;

assert.equal(marks.join(), '30,20,20,20,30,20,10');
assert.equal(BANK.map(group => group.length).join(), '60,72,70,49,60,32');
assert.equal(UNITS.map(group => group.length).join(), '5,12,13,7,5,4');
function checkUrdu(text) {
  assert.match(text, /\p{Script=Arabic}/u);
  assert.doesNotMatch(text, /[A-Za-z]/);
}
for (const [s, rows] of BANK.entries()) {
  const topics = UNITS[s];
  const ids = topics.flatMap(([, group]) => group).sort((a, b) => a - b);
  assert.deepEqual([...ids], [...rows.keys()], 'Chapter coverage for ' + subj[s]);
  assert.equal(new Set(rows.map(row => row[0])).size, rows.length, 'Duplicate question in ' + subj[s]);
  assert.equal(inUrdu(s), s === 3 || s === 4);
  for (const [name, group] of topics) {
    assert(name.trim() && group.length);
    if (inUrdu(s)) checkUrdu(name);
  }
  for (const [index, row] of rows.entries()) {
    const label = subj[s] + ' question ' + (index + 1);
    assert.equal(row.length, s === 5 ? 9 : 7, label);
    assert(row.every(value => typeof value === 'string' && value.trim()), label);
    assert.equal(new Set(row.slice(1, 5).map(option => option.trim())).size, 4, label);
    if (s === 5) assert.equal(new URL(row[7]).protocol, "https:", label);
    if (inUrdu(s)) checkUrdu(row.join(' '));
  }
}
for (const lang of ['en', 'ur']) {
  const {prompts, sayings} = WORDS[lang];
  assert.equal(prompts.length, 6);
  assert.equal(sayings.length, 10);
  for (const [format, prompt, rubric, model] of prompts) {
    assert(format && prompt && model);
    assert.equal(rubric.length, 5);
    if (format === 'مضمون') assert(model.trim().split(/\s+/).length >= 250);
  }
  if (lang === 'ur') [...prompts, ...sayings].forEach(row => checkUrdu(row.flat().join(' ')));
}
assert.equal(interview.length, 4);
assert(interview.every(([, prompts]) => prompts.length === 3));
assert.equal(interview.flatMap(([, , criteria]) => criteria).length, 10);

const papers = 12;
for (let n = 0; n < papers; n++) {
  newMock();
  const paper = save.mock;
  const {mc, open, max, wait, sum} = tally(paper);
  assert.equal(paper.items.length, 125);
  assert.equal(max, 150);
  assert.equal(sum, 0);
  assert.equal(wait, 30);
  assert.equal(new Set(mc.map(itemKey)).size, 120);
  assert.equal(open.map(x => x.k).join(), 'essay,say,essay,say,oral');
  for (const [s, target] of marks.entries()) {
    const part = tally(paper, s);
    assert.equal(part.max, target);
    if (s === 6) continue;
    assert.equal(part.mc.length, 20);
    for (const [topic, ids] of UNITS[s]) {
      assert(part.mc.some(x => ids.includes(x.j)), 'Missing topic ' + topic);
    }
  }
  for (const item of mc) {
    const last = save.lastPos;
    const previous = save.positions[itemKey(item)];
    layout(item);
    assert.equal([...item.order].sort().join(), '1,2,3,4');
    const position = item.order.indexOf(1);
    assert.notEqual(position, last);
    assert.notEqual(position, previous);
    item.v = 2;
  }
  assert.equal(tally(paper).sum, 0);
  for (const item of mc) item.v = 1;
  assert.equal(tally(paper).sum, 120);
  for (const item of open) {
    if (item.k === 'say') assert.equal(new Set(item.ref).size, 5);
    item.checks = Array(item.k === 'oral' ? 10 : 5).fill(true);
    item.graded = true;
  }
  assert.equal(tally(paper).wait, 0);
  assert.equal(tally(paper).sum, 150);
}
assert.equal(Object.keys(save.seen).length, BANK.flat().length);
console.log(`Passed: ${BANK.flat().length} questions, ${UNITS.flat().length} chapters, ${papers} mock exams, 150 marks each.`);
