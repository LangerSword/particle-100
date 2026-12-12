import { TALES, WORLDS } from './bible.mjs';
import * as T1 from './tales/a.mjs';
import * as T2 from './tales/b.mjs';
import * as T3 from './tales/c.mjs';
import * as T4 from './tales/d.mjs';
import * as T5 from './tales/e.mjs';

const IMPL = new Map();
for (const [k, mod] of Object.entries({ a: T1, b: T2, c: T3, d: T4, e: T5 })) {
  if (!Array.isArray(mod.list)) { console.error(`${k}: missing export const list`); process.exit(1); }
  for (const t of mod.list) {
    if (IMPL.has(t.n)) console.error(`duplicate implementation for ${t.n}`);
    IMPL.set(t.n, { ...t, mod: k });
  }
}

let bad = 0;
const fail = (m) => { console.error('  ' + m); bad++; };

if (TALES.length !== 100) fail(`bible has ${TALES.length} tales, needs 100`);
const seenN = new Set(), seenT = new Set();
for (const t of TALES) {
  if (seenN.has(t.n)) fail(`duplicate tale number ${t.n}`);
  seenN.add(t.n);
  if (t.t.length > 46) fail(`${t.n}: title too long`);
  const key = t.t.toLowerCase().replace(/[^a-z]/g, '');
  if (seenT.has(key)) fail(`${t.n}: duplicate title "${t.t}"`);
  seenT.add(key);
  if (!t.l || t.l.length > 96) fail(`${t.n}: line must be 1–96 chars`);
  if (!(t.w >= 0 && t.w < WORLDS.length)) fail(`${t.n}: world ${t.w} does not exist`);
  if (!t.m || t.m.length < 12) fail(`${t.n}: needs a mechanic hint`);
}

for (const [n, impl] of IMPL) {
  if (!seenN.has(n)) fail(`implementation ${n} is not in the bible`);
  if (typeof impl.script !== 'string' || impl.script.length < 400) fail(`${n}: script too short to be a plate`);
  if (!/function\s+draw\s*\(/.test(impl.script)) fail(`${n}: must define draw(t, dt)`);
  if (impl.three && !/THREE\./.test(impl.script)) fail(`${n}: marked three but never touches THREE`);
  try { new Function(impl.script); } catch (e) { fail(`${n}: syntax — ${e.message}`); }
}

const missing = TALES.filter((t) => !IMPL.has(t.n)).map((t) => t.n);
console.log(`${TALES.length} tales in the bible, ${IMPL.size} written, ${bad} problem(s)`);
if (missing.length) console.log(`unwritten: ${missing.length === 100 ? 'all' : missing.join(',')}`);
if (bad) process.exit(1);
