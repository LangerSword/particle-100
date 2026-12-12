/**
 * Pre-flight for mechanics modules: no browser needed.
 *   node src/lint.mjs            all modules
 *   node src/lint.mjs b          one module
 */
import * as A from './studies/a.mjs';
import * as B from './studies/b.mjs';
import * as C from './studies/c.mjs';
import * as D from './studies/d.mjs';
import * as E from './studies/e.mjs';

const MODS = { a: A, b: B, c: C, d: D, e: E };
const only = process.argv[2];
const PAIRS = ['gs', 'sg', 'ms', 'sm'];
const CHROME = ['bar', 'corner', 'side', 'poster', 'ticker'];
const LOOK = ['grain', 'scan', 'frame', 'vignette'];

let bad = 0, total = 0;
const nums = new Map();

for (const [key, mod] of Object.entries(MODS)) {
  if (only && key !== only) continue;
  if (!Array.isArray(mod.list)) { console.error(`${key}: missing export const list`); bad++; continue; }
  for (const e of mod.list) {
    total++;
    const fail = (msg) => { console.error(`  ${key}/${e.n ?? '?'} ${e.slug ?? ''}: ${msg}`); bad++; };
    if (typeof e.n !== 'number') fail('n must be a number');
    if (nums.has(e.n)) fail(`number ${e.n} already used by ${nums.get(e.n)}`);
    nums.set(e.n, `${key}/${e.slug}`);
    if (!/^[a-z]+$/.test(e.verb || '')) fail('verb must be a single lowercase word');
    if (!e.verb || e.verb.length > 18) fail('verb 1-18 chars');
    
    
    
                    if (typeof e.script !== 'string' || e.script.length < 200) fail('script too short');
    if (typeof e.script === 'string') { if (!/function\s+draw\s*\(/.test(e.script)) fail('script must define draw(t, dt)'); try { new Function(e.script); } catch (err) { fail('syntax: ' + err.message); } }
  }
}

const missing = [];
for (let i = 1; i <= 100; i++) if (!nums.has(i)) missing.push(i);

console.log(`${total} entries checked, ${bad} problem(s)`);
if (missing.length && !only) console.log(`not written yet: ${missing.length === 100 ? 'all' : missing.join(', ')}`);
if (bad) process.exit(1);
