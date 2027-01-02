import { FREE_DAYS, TIER_GENERATIONS, effectiveTier } from './tiers';

// How many generations an account has left. The count is `generationsUsed` on
// the Appwrite profile; this record, kept in the Appwrite account preferences,
// says which day or month that count belongs to.
export interface UsageRecord {
  period: string;
  /** Plan allowance in that period, to tell plan use from bought credits. */
  limit: number;
  /** First free generation: the free week starts here. */
  trialStart?: string;
  /** Bought credits spent in earlier periods. They never come back. */
  creditsUsed: number;
}

export interface Usage {
  used: number;
  left: number;
  unlimited: boolean;
  trialOver: boolean;
  record: UsageRecord;
}

interface Account {
  subscription?: string | null;
  generationsUsed?: number;
  credits?: number;
}

const DAY_MS = 86_400_000;

function savedRecord(prefs: unknown): UsageRecord | null {
  const r = (prefs as { usage?: UsageRecord } | null | undefined)?.usage;
  return r && typeof r.period === 'string' ? r : null;
}

export function usageNow(
  account: Account | null | undefined,
  prefs: unknown,
  override?: string | null,
  now: Date = new Date(),
): Usage {
  const tier = effectiveTier(account?.subscription, override);
  const allowance = TIER_GENERATIONS[tier];
  const saved = savedRecord(prefs);

  let period = now.toISOString().slice(0, 7);
  let limit = allowance;
  let trialStart = saved?.trialStart;
  if (tier === 'free') {
    if (!trialStart || Number.isNaN(Date.parse(trialStart))) trialStart = now.toISOString();
    const day = Math.max(0, Math.floor((now.getTime() - Date.parse(trialStart)) / DAY_MS));
    period = day < FREE_DAYS ? `free-${day + 1}` : 'free-over';
    if (day >= FREE_DAYS) limit = 0;
  }

  const counted = account?.generationsUsed ?? 0;
  const samePeriod = saved?.period === period;
  const used = samePeriod ? counted : 0;
  const creditsUsed =
    (saved?.creditsUsed ?? 0) + (samePeriod ? 0 : Math.max(0, counted - (saved?.limit ?? allowance)));
  const credits = Math.max(0, (account?.credits ?? 0) - creditsUsed);

  return {
    used,
    left: Math.max(0, limit + credits - used),
    unlimited: tier === 'enterprise',
    trialOver: period === 'free-over',
    record: { period, limit, creditsUsed, ...(trialStart ? { trialStart } : {}) },
  };
}

export const leftLabel = (u: Usage): string => (u.unlimited ? '∞' : String(u.left));

export function limitMessage(u: Usage, tier: string): string {
  if (u.trialOver) return 'Your free week is over. Pick a plan to keep creating, or buy 100 extra generations.';
  if (tier === 'free') return 'You have used today’s 3 free generations. Come back tomorrow for 3 more, or pick a plan to keep going now.';
  return `You have used all generations on your ${tier} plan this month. They renew on the 1st. You can also buy 100 extra or move to a bigger plan.`;
}
