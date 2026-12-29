// The JavaScript mask must match the one OpenCV made in the training notebook.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { prepare } from '../mask.js';
const read = f => readFileSync(new URL('fixtures/' + f, import.meta.url));
for (const shape of ['centred', 'triangle']) test(`${shape} mask matches OpenCV`, () => {
  const want = read(shape + '.mask'), { mask } = prepare(read('photo.rgb'), shape);
  assert.ok(mask.filter((v, i) => v === want[i]).length / want.length > 0.998);
});
