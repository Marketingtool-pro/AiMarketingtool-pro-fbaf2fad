import { Usage, usageNow } from '../utils/usage';
import { useAuthStore } from './authStore';

/** Generations left for the signed-in account, as of now. */
export function useUsage(): Usage {
  const { user, profile, localSubscriptionOverride } = useAuthStore();
  return usageNow(profile, user?.prefs, localSubscriptionOverride);
}
