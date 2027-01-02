export const TIERS = ['free', 'starter', 'pro', 'growth', 'enterprise'] as const;
export type Tier = (typeof TIERS)[number];

export const TIER_RANK: Record<Tier, number> = { free: 0, starter: 1, pro: 2, growth: 3, enterprise: 4 };

// Generations per month on a paid plan. The free plan gives this many per day
// for FREE_DAYS days.
export const TIER_GENERATIONS: Record<Tier, number> = {
  free: 3,
  starter: 200,
  pro: 500,
  growth: 1500,
  enterprise: 999999,
};
export const FREE_DAYS = 7;

// The server profile or a finished store purchase on this phone: highest wins,
// because the server write can fail in Apple's sandbox.
export const effectiveTier = (profileTier?: string | null, override?: string | null): Tier => {
  const p = (profileTier && profileTier in TIER_RANK ? profileTier : 'free') as Tier;
  const o = (override && override in TIER_RANK ? override : 'free') as Tier;
  return TIER_RANK[p] >= TIER_RANK[o] ? p : o;
};
