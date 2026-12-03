import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync('index.html', 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const context = vm.createContext({});
vm.runInContext(script.slice(0, script.indexOf('(function app()')), context);
for (let n = 3; n <= 60; n++) {
  const x = context.model(n);
  const completed = x.board(x.all);
  assert.equal(x.valid(completed), true, `${n}×${n} must be a normal magic square`);
  if (x.type === 'single') {
    assert.equal(x.targets.length, x.m * (2 * x.k - 1));
    assert.equal(x.targets.includes(x.k * n), false, 'exclude the leftmost central-row swap');
    assert.equal(x.targets.includes(x.k * n + x.k), true, 'include the central swap');
    assert.equal(x.sums(x.board(x.bands)).rows.every(v => v === x.goal), true);
    assert.equal(x.sums(x.board(x.bands)).cols.every(v => v === x.goal), true);
  }
}
assert.equal(readFileSync('dist/index.html', 'utf8'), html, 'deployed HTML must match source exactly');
console.log('Verified all 58 orders from 3 to 60, Strachey swaps, and identical source/deployment HTML.');
