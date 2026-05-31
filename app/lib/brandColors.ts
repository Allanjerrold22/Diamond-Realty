/** Shared brand orange palette — particles, 3D lights, and serif text gradient */
export const BRAND_ORANGE = {
  deep: "#c24607",
  warm: "#d66f2a",
  rich: "#bb2d07",
  highlight: "#ffdcbe",
  glow: "#fff4eb",
} as const;

/** Particle vertex colors (randomly mixed per point) */
export const BRAND_ORANGE_PARTICLE = [
  BRAND_ORANGE.deep,
  BRAND_ORANGE.warm,
  BRAND_ORANGE.rich,
] as const;

/** Serif text gradient stops — warm → deep → rich (no pale highlight) */
export const BRAND_ORANGE_TEXT_GRADIENT = [
  BRAND_ORANGE.warm,
  BRAND_ORANGE.deep,
  BRAND_ORANGE.rich,
] as const;
