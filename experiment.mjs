// Eight fictional visitors per version keeps every possible split inspectable.
export const groupSize = 8;

function combinations(n, k) {
  let count = 1;
  for (let i = 1; i <= k; i++) count = count * (n - i + 1) / i;
  return count;
}

export function compare(a, b) {
  if (![a, b].every(count => Number.isInteger(count) && count >= 0 && count <= groupSize)) {
    throw new RangeError("Choose a count from 0 through 8 for each version.");
  }
  const total = a + b;
  const splits = [];
  for (let left = Math.max(0, total - groupSize); left <= Math.min(total, groupSize); left++) {
    const right = total - left;
    const ways = combinations(groupSize, left) * combinations(groupSize, right);
    splits.push({ a: left, b: right, ways });
  }
  const observed = splits.find(split => split.a === a);
  const allWays = combinations(2 * groupSize, total);
  const tailWays = splits.reduce((sum, split) => sum + (split.ways <= observed.ways ? split.ways : 0), 0);
  return { gap: (b - a) * 100 / groupSize, splits, observed, tailWays, allWays, p: tailWays / allWays };
}
