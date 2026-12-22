import manifest from "./work.generated.json";

export type Work = (typeof manifest)[number];

/** Lets the browser take the smallest copy that is still sharp, which saves memory. */
export const cardSet = (w: Work) =>
  `${w.tiny} ${w.tinyWidth}w, ${w.small} ${w.smallWidth}w`;

export const byCategory = (category: string): Work[] =>
  manifest.filter((w) => w.category === category);

/** Finds specific pieces by original file name; missing ones are skipped. */
export const pick = (...keys: string[]): Work[] =>
  keys.flatMap((key) => manifest.find((w) => w.key === key) ?? []);
