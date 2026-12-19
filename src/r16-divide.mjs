// Contributor PR: divide helper (fixed divide-by-zero guard)
export function divide(a, b) {
  if (b === 0) {
    throw new RangeError("Division by zero");
  }
  return a / b;
}
