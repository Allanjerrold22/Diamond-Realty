// WhyDiamond section scroll phases (0–1)
export const WHY_PHASE = {
  ASSEMBLE_END: 0.55,
  XFADE_IN_START: 0.42,
  XFADE_IN_END: 0.68,
  TITLE_IN: [0.28, 0.62] as const,
  TITLE_OUT: [0.72, 0.82] as const,
  BG_DARK_START: 0.22,
  BG_DARK_END: 0.68,
  /** Model dissolves into a quick smoke whoosh of particles */
  EXIT_START: 0.8,
  EXIT_END: 0.94,
} as const;
