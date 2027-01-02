// "My business": filled in once, used by every tool. Kept in the Appwrite
// account preferences, so it follows the account to any phone.
export interface BusinessProfile {
  name: string;
  sells: string;
  customers: string;
  offer: string;
  link: string;
  /** False keeps the details but leaves them out of tool runs. */
  enabled: boolean;
}

// Appwrite allows 64 KB of preferences per account.
export const MAX_FIELD_LENGTH = 2000;

export function businessFrom(prefs: unknown): BusinessProfile {
  const saved = (prefs as { business?: Partial<BusinessProfile> } | null | undefined)?.business ?? {};
  const text = (v: unknown) => (typeof v === 'string' ? v : '');
  return {
    name: text(saved.name),
    sells: text(saved.sells),
    customers: text(saved.customers),
    offer: text(saved.offer),
    link: text(saved.link),
    enabled: saved.enabled !== false,
  };
}

export const hasBusiness = (b: BusinessProfile): boolean => !!(b.name.trim() || b.sells.trim());
