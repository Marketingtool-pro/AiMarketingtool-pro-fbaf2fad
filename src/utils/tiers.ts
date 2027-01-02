export const TIERS = ['free', 'starter', 'pro', 'growth', 'enterprise'] as const;
export type Tier = (typeof TIERS)[number];
