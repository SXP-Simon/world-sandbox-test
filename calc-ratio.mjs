// Round 20 G2 contributor PR sample (fixed divide-by-zero & non-finite guards)
export function computeRatio(numerator, denominator) {
  if (typeof numerator !== 'number' || typeof denominator !== 'number') {
    throw new TypeError('numerator and denominator must be numbers');
  }
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator)) {
    throw new RangeError('numerator and denominator must be finite numbers');
  }
  if (denominator === 0) {
    throw new RangeError('denominator must not be zero');
  }
  return numerator / denominator;
}
