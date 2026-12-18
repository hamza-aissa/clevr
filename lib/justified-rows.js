// Splits pictures into full rows: in each row every picture has the same height and
// the row fills the whole width. Nothing is cropped and no row is left half empty.
function split(ratios, count) {
  const n = ratios.length;
  const sums = ratios.reduce((all, ratio) => [...all, all.at(-1) + ratio], [0]);
  const ideal = sums[n] / count;
  // best[k][i]: smallest imbalance when the first i pictures fill k rows.
  const best = Array.from({ length: count + 1 }, () => Array(n + 1).fill(Infinity));
  const from = Array.from({ length: count + 1 }, () => Array(n + 1).fill(0));
  best[0][0] = 0;
  for (let k = 1; k <= count; k++) for (let i = k; i <= n; i++) for (let j = k - 1; j < i; j++) {
    const cost = best[k - 1][j] + (sums[i] - sums[j] - ideal) ** 2;
    if (cost < best[k][i] - 1e-9) { best[k][i] = cost; from[k][i] = j; }
  }
  const sizes = [];
  for (let k = count, i = n; k > 0; k--) { sizes.unshift(i - from[k][i]); i = from[k][i]; }
  return sizes;
}

function layout(ratios, target, columns) {
  const total = ratios.reduce((sum, ratio) => sum + ratio, 0);
  const same = ratios.every(ratio => Math.abs(ratio - ratios[0]) < .02);
  const exact = same && columns.find(count => ratios.length % count === 0);
  const count = Math.max(1, Math.min(ratios.length, exact ? ratios.length / exact : Math.round(total / target)));
  let index = 0;
  return split(ratios, count).flatMap(size => {
    const row = ratios.slice(index, index += size);
    // A row with too little in it keeps a normal height instead of growing huge.
    const sum = Math.max(row.reduce((a, b) => a + b, 0), target * .55);
    return row.map(ratio => ({ share: ratio / sum, gaps: size - 1 }));
  });
}

export function justify(items) {
  const ratios = items.map(item => (item.width && item.height ? item.width / item.height : item.type === 'video' ? 9 / 16 : 4 / 5));
  const reels = ratios.every(ratio => ratio < .62);
  const desktop = layout(ratios, reels ? 2.25 : 3, reels ? [4, 5, 3] : []);
  const phone = layout(ratios, reels ? 1.125 : 1.45, reels ? [2] : []);
  return items.map((item, index) => ({ item, ratio: ratios[index], desktop: desktop[index], phone: phone[index] }));
}
