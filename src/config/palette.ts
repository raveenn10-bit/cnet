import type { BusinessDivision } from "./businesses";

/** Two-tone brand gradient (dark → light). */
export const grad = (d: BusinessDivision, deg = 135) => ({
  backgroundImage: `linear-gradient(${deg}deg, ${d.gradFrom} 0%, ${d.gradTo} 100%)`,
});

/** Two-tone highlight gradient for buttons and accents. */
export const hl = (d: BusinessDivision, deg = 120) => ({
  backgroundImage: `linear-gradient(${deg}deg, ${d.hlFrom} 0%, ${d.hlTo} 100%)`,
  color: d.onHighlightHex,
});

/** Gradient text in brand colours. */
export const gradText = (from: string, to: string) => ({
  backgroundImage: `linear-gradient(100deg, ${from}, ${to})`,
  WebkitBackgroundClip: "text" as const,
  backgroundClip: "text" as const,
  color: "transparent",
});
