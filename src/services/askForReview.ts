import * as StoreReview from 'expo-store-review';
import { useAuthStore } from '../store/authStore';

const ASK_AFTER = 3;
const WAIT_MS = 120 * 86_400_000;

/** Call when someone copies or shares a result: they found it worth using. */
export async function askForReview(): Promise<void> {
  try {
    const { user, savePrefs } = useAuthStore.getState();
    if (!user) return;
    const saved = (user.prefs as { review?: { kept?: number; askedAt?: number } }).review;
    const kept = (saved?.kept ?? 0) + 1;
    const due = kept >= ASK_AFTER && Date.now() - (saved?.askedAt ?? 0) > WAIT_MS;
    if (!due) {
      if (kept <= ASK_AFTER) await savePrefs({ review: { ...saved, kept } });
      return;
    }
    if (!(await StoreReview.hasAction())) return;
    await savePrefs({ review: { kept, askedAt: Date.now() } });
    await StoreReview.requestReview();
  } catch { /* a review request must never get in the way */ }
}
