import test from 'node:test';
import assert from 'node:assert/strict';
import { clamp } from '../src/r19-clamp.mjs';

test('clamp restricts value to [min, max]', () => {
  assert.equal(clamp(5, 1, 10), 5);
  assert.equal(clamp(-3, 1, 10), 1);
  assert.equal(clamp(15, 1, 10), 10);
  assert.equal(clamp(1, 1, 10), 1);
  assert.equal(clamp(10, 1, 10), 10);
});

test('clamp throws RangeError when min > max', () => {
  assert.throws(() => clamp(5, 10, 1), RangeError);
});
