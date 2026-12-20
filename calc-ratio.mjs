// Round 20 G2 contributor PR sample (intentionally contains divide-by-zero bug)
export function computeRatio(numerator, denominator) {
  // BUG: does not guard denominator === 0 or non-finite inputs
  return numerator / denominator;
}
