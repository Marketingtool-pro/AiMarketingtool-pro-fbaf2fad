import AsyncStorage from '@react-native-async-storage/async-storage';

// "My business": filled in once, used by every tool. Kept on this phone, per
// account, so a second person signing in on the same phone never sees it.
export interface BusinessProfile {
  name: string;
  sells: string;
  customers: string;
  offer: string;
  link: string;
  /** False keeps the details but leaves them out of tool runs. */
  enabled: boolean;
}

export const EMPTY_BUSINESS: BusinessProfile = { name: '', sells: '', customers: '', offer: '', link: '', enabled: true };

const key = (userId: string) => `business_profile_v1:${userId}`;

export async function loadBusiness(userId?: string): Promise<BusinessProfile> {
  if (!userId) return EMPTY_BUSINESS;
  try {
    const saved = JSON.parse((await AsyncStorage.getItem(key(userId))) || '{}');
    const text = (v: unknown) => (typeof v === 'string' ? v : '');
    return {
      name: text(saved.name),
      sells: text(saved.sells),
      customers: text(saved.customers),
      offer: text(saved.offer),
      link: text(saved.link),
      enabled: saved.enabled !== false,
    };
  } catch {
    return EMPTY_BUSINESS;
  }
}

export async function saveBusiness(userId: string, profile: BusinessProfile): Promise<void> {
  await AsyncStorage.setItem(key(userId), JSON.stringify(profile));
}

export const hasBusiness = (b: BusinessProfile): boolean => !!(b.name.trim() || b.sells.trim());
