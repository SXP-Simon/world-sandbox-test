import test from 'node:test';
import assert from 'node:assert/strict';
import { multiply } from '../src/r16-math.mjs';

test('multiply calculates product of two numbers', () => {
  assert.equal(multiply(3, 4), 12);
  assert.equal(multiply(-2, 5), -10);
  assert.equal(multiply(0, 99), 0);
});
