import { type Tier, TIERS } from './tiers';

// The plan unlocked on this phone by a store purchase, before the server has
// written it to the profile. It belongs to ONE account: a phone is often used
// by more than one, and a bare tier string gave the next account that signed in
// the previous account's paid plan.

const isTier = (value: unknown): value is Tier => typeof value === 'string' && (TIERS as readonly string[]).includes(value);

/** Value to store for this account's purchase. */
export function serializePlanOverride(userId: string, tier: Tier): string {
  return JSON.stringify({ userId, tier });
}

/**
 * The stored plan for `userId`, or 'free' when it belongs to someone else.
 * Older builds stored only the tier; that value is taken over by the account
 * signed in at the first start after the update (`legacy`).
 */
export function readPlanOverride(raw: string | null, userId: string): { tier: Tier; legacy: boolean } {
  if (!raw) return { tier: 'free', legacy: false };
  if (isTier(raw)) return { tier: raw, legacy: true };
  try {
    const parsed = JSON.parse(raw);
    if (parsed?.userId === userId && isTier(parsed?.tier)) return { tier: parsed.tier, legacy: false };
  } catch { /* unreadable value: treat as no purchase */ }
  return { tier: 'free', legacy: false };
}
