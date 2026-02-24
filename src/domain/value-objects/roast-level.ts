export const ROAST_LEVELS = ["light", "medium", "dark"] as const;

export type RoastLevel = (typeof ROAST_LEVELS)[number];
