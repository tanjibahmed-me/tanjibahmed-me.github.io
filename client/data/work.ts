import manifest from "./work.generated.json";

export type Work = (typeof manifest)[number];

export const byCategory = (category: string): Work[] =>
  manifest.filter((w) => w.category === category);

/** Finds specific pieces by original file name; missing ones are skipped. */
export const pick = (...keys: string[]): Work[] =>
  keys.flatMap((key) => manifest.find((w) => w.key === key) ?? []);
