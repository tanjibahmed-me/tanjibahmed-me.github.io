import { describe, expect, it } from "vitest";
import { fullRows } from "./rows";

const total = (rows: number[]) => rows.reduce((a, b) => a + b, 0);

describe("fullRows", () => {
  it("never leaves one picture alone at the end on a wide screen", () => {
    for (let n = 5; n <= 40; n++) {
      const rows = fullRows(Array(n).fill(1), 1200, 20, 240);
      expect(total(rows)).toBe(n);
      expect(Math.min(...rows)).toBeGreaterThan(2);
    }
  });

  it("keeps every picture when the screen is tiny or the list is short", () => {
    expect(fullRows([], 300, 12, 120)).toEqual([]);
    expect(fullRows([1.5], 300, 12, 120)).toEqual([1]);
    expect(total(fullRows([1, 2, 1, 2, 1], 0, 12, 120))).toBe(5);
  });
});
