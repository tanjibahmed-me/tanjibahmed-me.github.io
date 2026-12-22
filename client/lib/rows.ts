/**
 * Splits pictures into rows that each fill the full width, the last one too.
 * Takes width/height ratios and returns how many pictures go in each row,
 * choosing the split whose row heights stay closest to `target`.
 */
export const fullRows = (
  ratios: number[],
  width: number,
  gap: number,
  target: number,
): number[] => {
  // best[i]: the cheapest way to lay out the first i pictures
  const best = [{ cost: 0, size: 0 }];
  for (let end = 1; end <= ratios.length; end++) {
    best[end] = { cost: Infinity, size: 1 };
    let sum = 0;
    for (let size = 1; size <= end; size++) {
      sum += ratios[end - size];
      const height = (width - gap * (size - 1)) / sum;
      if (height <= 0) break;
      const cost = best[end - size].cost + Math.log(height / target) ** 2;
      if (cost < best[end].cost) best[end] = { cost, size };
    }
  }
  const rows: number[] = [];
  for (let end = ratios.length; end > 0; end -= best[end].size)
    rows.unshift(best[end].size);
  return rows;
};
