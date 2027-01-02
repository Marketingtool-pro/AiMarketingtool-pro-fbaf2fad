import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { Models, ExecutionMethod } from 'react-native-appwrite';
import { authService, dbService, account, functions, COLLECTIONS, Query, isAwaitingExternalOAuth } from '../services/appwrite';
import { biometricService } from '../services/biometric';
import { isE164 } from '../utils/phone';
import { isReviewerLogin, parseReviewerKeys } from '../utils/reviewerAuth';
import { readPlanOverride, serializePlanOverride } from '../utils/planOverride';
import { usageNow } from '../utils/usage';
import { signOutFirebase } from '../services/firebaseAuth';

// Appwrite Functions return responseBody as either an object (newer SDK)
// OR as a JSON string (older SDK) OR as a plain text error message (4xx).
// Always normalize to an object so consumers can read .success / .message safely.
//
// Not for AI replies: a non-JSON body comes back as { success:false, message: rb },
// and chat used to show `message` as the assistant's answer (a 502 HTML page
// became a "reply"). Chat now uses the strict extractChatReply in
// services/aiResponse.ts, which treats empty or non-JSON bodies as errors.
// The remaining callers (phone-session, delete-account, iap-verify, web
// checkout) gate on `success`/`url` and show `message` only as error text,
// so they keep this behaviour.
export function parseAppwriteResponse(rb: any): any {
  if (!rb) return {};
  if (typeof rb === 'object') return rb;
  if (typeof rb === 'string') {
    try { return JSON.parse(rb); }
    catch (error: any) {
      console.warn('[authStore] Failed to parse Appwrite responseBody as JSON', {
        error: error?.message ?? String(error),
        responseBody: rb,
      });
      return { success: false, message: rb };
    }
  }
  return {};
}

interface UserProfile {
  $id: string;
  userId: string;
  name: string;
  email: string;
  avatar?: string;
  subscription: 'free' | 'starter' | 'pro' | 'growth' | 'enterprise';
  generationsUsed: number;
  generationsLimit: number;
  credits?: number;
  generationsCount?: number;
  savedCount?: number;
  toolsUsed?: number;
  createdAt: string;
}

// Inline entitlement type — mirrors billingService.ts Entitlement.
// Defined here to avoid a circular import (billingService imports from authStore).
export interface LocalEntitlement {
  tier: 'starter' | 'pro' | 'enterprise';
  generationsLimit: number;
}

interface AuthState {
  user: Models.User<Models.Preferences> | null;
  profile: UserProfile | null;
  localSubscriptionOverride: 'free' | 'starter' | 'pro' | 'growth' | 'enterprise';
  isLoading: boolean;
  /** True once the first session check has finished. Only that check may cover the whole app. */
  hasCheckedAuth: boolean;
  isAuthenticated: boolean;
  error: string | null;
  tempPhone: string | null;
  tempVerificationId: string | null;
  /** Signed challenge from phone-session when the code went out over WhatsApp. */
  tempWhatsAppChallenge: string | null;
  biometricPending: boolean;
  mfaPending: boolean;

  // Actions
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithApple: () => Promise<void>;
  loginWithFacebook: () => Promise<void>;
  sendPhoneOTP: (phoneNumber: string) => Promise<string>;
  verifyPhoneOTP: (userId: string, code: string) => Promise<void>;
  clearOtpTemp: () => void;
  verifyTOTP: (otp: string) => Promise<void>;
  authenticateWithBiometric: () => Promise<boolean>;
  setup2FA: () => Promise<any>;
  enable2FA: (otp: string) => Promise<void>;
  disable2FA: () => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
  grantEntitlement: (tier: UserProfile['subscription'], generationsLimit: number) => Promise<void>;
  grantCredits: (amount: number) => Promise<void>;
  incrementGenerationsUsed: (by?: number) => Promise<void>;
  savePrefs: (changes: Record<string, unknown>) => Promise<void>;
  refreshProfile: () => Promise<void>;
  applyLocalEntitlement: (entitlement: LocalEntitlement) => void;
  clearError: () => void;
  fetchOrCreateProfile: (user: Models.User<Models.Preferences>) => Promise<UserProfile>;
}

// Plan, limits and credits are decided by the server (iap-verify); the app
// must never send them.
const SERVER_OWNED_PROFILE_FIELDS = new Set(['subscription', 'generationsLimit', 'credits', 'userId']);

function withoutServerOwnedFields(data: Partial<UserProfile>): Partial<UserProfile> {
  const allowed = Object.entries(data).filter(
    ([key]) => !SERVER_OWNED_PROFILE_FIELDS.has(key) && !key.startsWith('$'),
  );
  return Object.fromEntries(allowed) as Partial<UserProfile>;
}

const PLAN_OVERRIDE_KEY = 'local_subscription_override';

// The WhatsApp challenge must survive the app being closed. The user has to
// leave the app to read the code in WhatsApp, and Android often kills a
// backgrounded app; LoginScreen then restores the code box from 'pendingOTP',
// but the in-memory challenge was gone, so the correct code failed with
// "Verification session expired". The challenge holds no code (only an HMAC
// bound to it) and expires on the server after 5 minutes.
const WA_PENDING_KEY = 'pendingWhatsAppChallenge';

async function savePendingWhatsApp(phone: string, challenge: string): Promise<void> {
  try {
    await SecureStore.setItemAsync(WA_PENDING_KEY, JSON.stringify({ phone, challenge }));
  } catch {}
}

async function loadPendingWhatsApp(): Promise<{ phone: string; challenge: string } | null> {
  try {
    const raw = await SecureStore.getItemAsync(WA_PENDING_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.phone === 'string' && typeof parsed?.challenge === 'string') return parsed;
  } catch {}
  return null;
}

function clearPendingWhatsApp(): void {
  SecureStore.deleteItemAsync(WA_PENDING_KEY).catch(() => {});
}

/**
 * Store-review OTP bypass check.
 *
 * Deliberately strict, because this branch skips SMS verification entirely:
 *
 *  - Matches the FULL E.164 number. The previous implementation compared only
 *    the last 10 digits, which meant any number ending in the reviewer's last
 *    10 digits -- in any of the ~200 supported dialling codes -- could skip OTP.
 *  - Inert unless EXPO_PUBLIC_REVIEWER_PHONE is set. No hardcoded fallback.
 *
 * The reviewer CODE is never in the app: EXPO_PUBLIC_* values are inlined into
 * the JS bundle, and the code mints a real Appwrite session. The app only skips
 * the SMS for this number and forwards whatever code was typed; the
 * phone-session function checks it against its own REVIEWER_PHONE /
 * REVIEWER_OTP and refuses anything else.
 */
function isReviewerPhone(e164: string): boolean {
  const phone = process.env.EXPO_PUBLIC_REVIEWER_PHONE?.trim();
  if (!phone) return false;
  return e164 === `+${phone.replace(/\D/g, '')}`;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  localSubscriptionOverride: 'free',
  isLoading: true,
  hasCheckedAuth: false,
  isAuthenticated: false,
  error: null,
  tempPhone: null,
  tempVerificationId: null,
  tempWhatsAppChallenge: null,
  biometricPending: false,
  mfaPending: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });

    // Reviewer bypass for App Store / Play Store — allows entry even if
    // Appwrite is unreachable or the demo account wasn't created.
    // Normalize email (trim + lowercase) and trim the password so iOS autofill
    // whitespace or an auto-capitalized first letter can never defeat the match.
    // The bundle holds only salted PBKDF2 keys (EXPO_PUBLIC_REVIEWER_PASSWORD_PBKDF2,
    // set in EAS env, see src/utils/reviewerAuth.ts): every EXPO_PUBLIC_* value is
    // readable in the shipped app, so the password itself must never be one. If the
    // env var is missing the bypass is simply disabled and normal Appwrite login runs.
    const reviewerKeys = parseReviewerKeys(process.env.EXPO_PUBLIC_REVIEWER_PASSWORD_PBKDF2);
    if (await isReviewerLogin(email, password, reviewerKeys)) {
      const mockUser = {
        $id: 'reviewer_bypass',
        name: 'App Store Reviewer',
        email: 'demo@marketingtool.pro',
        registration: new Date().toISOString(),
        status: true,
        passwordUpdate: new Date().toISOString(),
        emailVerification: true,
        phoneVerification: true,
        // The free week is over, so the reviewer meets the plans screen.
        prefs: { usage: { period: 'free-over', limit: 0, creditsUsed: 0, trialStart: '2026-01-01T00:00:00.000Z' } },
      };
      // Still try to fetch/create a real profile in Appwrite so the app
      // behaves normally, but ignore errors so the reviewer isn't blocked.
      // Guideline 2.1(b): the reviewer account is a FREE account with its trial
      // generations used up, so App Review can SEE the post-trial In-App Purchase
      // flow — tapping Generate (or Profile -> Manage Plan) opens the StoreKit
      // paywall. All tools are open on every plan now, so a free account no
      // longer shows "locked" tools; only the generation quota gates.
      try {
        const profile = await get().fetchOrCreateProfile(mockUser as any);
        const reviewerProfile: UserProfile = {
          ...profile,
          subscription: 'free',
          generationsUsed: 3,
          generationsLimit: 3,
        };
        set({ user: mockUser as any, profile: reviewerProfile, isAuthenticated: true, isLoading: false });
      } catch {
        const fallbackProfile: UserProfile = {
          $id: 'reviewer_bypass',
          userId: 'reviewer_bypass',
          name: 'App Store Reviewer',
          email: 'demo@marketingtool.pro',
          subscription: 'free',
          generationsUsed: 3,
          generationsLimit: 3,
          createdAt: new Date().toISOString(),
        };
        set({ user: mockUser as any, profile: fallbackProfile, isAuthenticated: true, isLoading: false });
      }
      return;
    }

    try {
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Login timeout')), 30000)
      );
      await Promise.race([authService.login(email, password), timeoutPromise]);
      // getCurrentUserOrMfa, not getCurrentUser: the latter returns null both
      // for "no session" and for "session is valid but still owes a second
      // factor", and that conflation silently dropped every MFA-enabled login.
      const cur = await Promise.race([authService.getCurrentUserOrMfa(), timeoutPromise]) as any;
      if (cur?.mfaRequired) {
        set({ mfaPending: true, isLoading: false });
        return;
      }
      const user = cur?.user;
      if (user) {
        const profile = await get().fetchOrCreateProfile(user);
        set({ user, profile, isAuthenticated: true, isLoading: false });
        
        const bioAvailable = await biometricService.isBiometricAvailable();
        if (bioAvailable) {
          // Check if already enabled in settings before forcing it
          const bioEnabled = await biometricService.isBiometricEnabled();
          if (!bioEnabled) {
             // We could prompt here, but let's keep it simple
          }
        }
      } else {
        throw new Error('Signed in, but your account could not be loaded. Please try again.');
      }
    } catch (error: any) {
      if (error.type === 'user_mfa_required' || (error.code === 401 && error.message?.includes('MFA'))) {
        set({ mfaPending: true, isLoading: false });
        return;
      }
      set({ error: error.message || 'Login failed', isLoading: false });
      throw error;
    }
  },

  verifyTOTP: async (otp: string) => {
    set({ isLoading: true, error: null });
    try {
      await authService.completeMfaLogin(otp);
      const user = await authService.getCurrentUser();
      if (!user) throw new Error('Signed in, but your account could not be loaded. Please try again.');
      const profile = await get().fetchOrCreateProfile(user);
      set({ user, profile, isAuthenticated: true, isLoading: false, mfaPending: false });
    } catch (error: any) {
      set({ error: error.message || 'Invalid 2FA code', isLoading: false });
      throw error;
    }
  },

  setup2FA: async () => {
    return await authService.createTOTP();
  },

  enable2FA: async (otp: string) => {
    set({ isLoading: true });
    try {
      // Must verify the TOTP code before enabling MFA, otherwise any caller
      // could enable MFA without proving they own the authenticator.
      await authService.verify2FA(otp);
      await authService.update2FA(true);
      const user = await authService.getCurrentUser();
      set({ user, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  disable2FA: async () => {
    set({ isLoading: true });
    try {
      await authService.update2FA(false);
      const user = await authService.getCurrentUser();
      set({ user, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },

  register: async (email: string, password: string, name: string) => {
    set({ isLoading: true, error: null });
    try {
      await authService.createAccount(email, password, name);
      const user = await authService.getCurrentUser();
      if (!user) throw new Error('Account created, but it could not be loaded. Please sign in.');
      const profile = await get().fetchOrCreateProfile(user);
      set({ user, profile, isAuthenticated: true, isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'Registration failed', isLoading: false });
      throw error;
    }
  },

  loginWithGoogle: async () => {
    set({ isLoading: true, error: null });
    try {
      const session = await authService.loginWithGoogle();
      if (session) {
        // See authService.getCurrentUserOrMfa: a session that still owes a
        // second factor is a SUCCESSFUL login, not a failed one. Reading it as
        // failure is what sent MFA-enabled accounts back to onboarding after
        // the Google account picker.
        const { user, mfaRequired } = await authService.getCurrentUserOrMfa();
        if (mfaRequired) {
          set({ mfaPending: true, isLoading: false });
          return;
        }
        if (user) {
          const profile = await get().fetchOrCreateProfile(user);
          set({ user, profile, isAuthenticated: true, isLoading: false });
          return;
        }
      }
      // An external-browser handoff is still in flight; the deep link finishes it.
      // Reporting failure here flashes a false error over a login about to succeed.
      if (isAwaitingExternalOAuth()) { set({ isLoading: false }); return; }
      set({ isLoading: false, error: 'Google login was cancelled or failed' });
    } catch (error: any) {
      set({ error: error.message || 'Google login failed', isLoading: false });
      throw error;
    }
  },

  loginWithApple: async () => {
    set({ isLoading: true, error: null });
    try {
      const session = await authService.loginWithApple();
      if (session) {
        const user = await authService.getCurrentUser();
        if (user) {
          const profile = await get().fetchOrCreateProfile(user);
          set({ user, profile, isAuthenticated: true, isLoading: false });
          return;
        }
      }
      // An external-browser handoff is still in flight; the deep link finishes it.
      // Reporting failure here flashes a false error over a login about to succeed.
      if (isAwaitingExternalOAuth()) { set({ isLoading: false }); return; }
      set({ isLoading: false, error: 'Apple login was cancelled or failed' });
    } catch (error: any) {
      set({ error: error.message || 'Apple login failed', isLoading: false });
      throw error;
    }
  },

  loginWithFacebook: async () => {
    set({ isLoading: true, error: null });
    try {
      const session = await authService.loginWithFacebook();
      if (session) {
        const user = await authService.getCurrentUser();
        if (user) {
          const profile = await get().fetchOrCreateProfile(user);
          set({ user, profile, isAuthenticated: true, isLoading: false });
          return;
        }
      }
      // An external-browser handoff is still in flight; the deep link finishes it.
      // Reporting failure here flashes a false error over a login about to succeed.
      if (isAwaitingExternalOAuth()) { set({ isLoading: false }); return; }
      set({ isLoading: false, error: 'Facebook login was cancelled or failed' });
    } catch (error: any) {
      set({ error: error.message || 'Facebook login failed', isLoading: false });
      throw error;
    }
  },

  clearOtpTemp: () => {
    clearPendingWhatsApp();
    set({ tempPhone: null, tempVerificationId: null, tempWhatsAppChallenge: null });
  },

  sendPhoneOTP: async (phoneNumber: string) => {
    // Firebase Phone Auth — Google's SMS infrastructure (Uber/Ola pattern).
    // Trusted by users; handles silent push on iOS / SMS auto-retrieval on
    // Android automatically. firebaseAuth service is in services/firebaseAuth.ts.
    set({ error: null });
    try {
      // Already E.164 - normalized by the caller via src/utils/phone.ts.
      // This used to re-derive it and default non-'+' input to +91, which
      // silently routed a non-Indian user's OTP to a wrong number. Refuse
      // rather than mis-deliver; the same guard lives in firebaseAuth.ts.
      const formatted = phoneNumber;
      if (!isE164(formatted)) {
        // Log, do not throw. LoginScreen already normalized and fell back; a
        // throw here would be a second silent stop in front of Firebase.
        if (__DEV__) console.warn('[Auth] Number is not E.164:', formatted);
      }

      // Reviewer bypass for store review (App Store Guideline 2.1(b)).
      // Inert unless BOTH env vars are explicitly set, and matched on the FULL
      // number. The previous check compared only the last 10 digits, so any
      // number ending in those digits -- in any supported country -- skipped
      // OTP entirely. The hardcoded '+919999999999' fallback also meant the
      // bypass stayed live even with no configuration at all.
      const isReviewer = isReviewerPhone(formatted);

      if (isReviewer) {
        if (__DEV__) console.log('[Auth] Reviewer bypass active for', formatted);
        set({ tempPhone: formatted, tempVerificationId: formatted });
        return formatted;
      }

      // WhatsApp OTP only (MSG91, sent by the phone-session function, which
      // holds the MSG91 key). Firebase SMS is no longer used: on Android it
      // failed after every new build (Play Integrity / app verification), and
      // the user saw "Phone sign-in is not available on this device".
      // Bounded: a slow server must not leave the user on a spinner forever.
      const waExec: any = await Promise.race([
        functions.createExecution(
          'phone-session',
          JSON.stringify({ action: 'whatsapp_send', phone: formatted }),
          false, '/', ExecutionMethod.POST,
          { 'Content-Type': 'application/json' }
        ),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Could not send the WhatsApp code. Please try again.')), 20000)
        ),
      ]);
      const wa = parseAppwriteResponse(waExec.responseBody);
      if (!wa.success || typeof wa.challenge !== 'string') {
        throw new Error(wa.error || 'Could not send the WhatsApp code. Please try again.');
      }
      set({ tempPhone: formatted, tempVerificationId: formatted, tempWhatsAppChallenge: wa.challenge });
      await savePendingWhatsApp(formatted, wa.challenge);
      return formatted;
    } catch (error: any) {
      if (__DEV__) console.log('[Auth] Send OTP error:', error.message);
      set({ error: error.message || 'Failed to send OTP' });
      throw error;
    }
  },

  verifyPhoneOTP: async (_userId: string, code: string) => {
    set({ error: null });
    try {
      // App was closed while the user read the code in WhatsApp: restore the
      // number and challenge saved by sendPhoneOTP.
      if (!get().tempWhatsAppChallenge) {
        const pending = await loadPendingWhatsApp();
        if (pending && (!get().tempPhone || get().tempPhone === pending.phone)) {
          set({ tempPhone: pending.phone, tempVerificationId: pending.phone, tempWhatsAppChallenge: pending.challenge });
        }
      }
      const rawPhone = get().tempPhone || _userId;
      if (!rawPhone) {
        throw new Error('Verification session expired. Please request a new code.');
      }

      // rawPhone comes from tempPhone, which sendPhoneOTP already validated as
      // E.164, so no re-derivation and never inject a country code here.
      const phone = rawPhone;

      let firebaseUid: string;
      // Firebase ID token proving this device just passed OTP for `phone`.
      // phone-session v2 derives the account from this token alone; v1 (live
      // until every installed app sends it) still reads firebaseUid + phone,
      // so both are sent and either function version works.
      let reviewerFields: { reviewerPhone: string; reviewerCode: string } | undefined;
      let whatsappFields: { whatsappChallenge: string; whatsappCode: string } | undefined;
      const waChallenge = get().tempWhatsAppChallenge;

      // Reviewer bypass — full-number match, and only when explicitly
      // configured. See sendPhoneOTP for why the previous last-10-digits
      // comparison was unsafe across ~200 dialling codes. No SMS was sent for
      // this number, so the typed code goes to phone-session, which alone
      // decides whether it is the reviewer code.
      if (isReviewerPhone(phone)) {
        firebaseUid = 'reviewer_bypass_' + phone.replace(/\D/g, '').slice(-10);
        reviewerFields = { reviewerPhone: phone, reviewerCode: code.trim() };
      } else if (waChallenge) {
        // Code came over WhatsApp: phone-session checks it against the signed
        // challenge and takes the phone number from the challenge, not from us.
        firebaseUid = 'whatsapp_' + phone.replace(/\D/g, '');
        whatsappFields = { whatsappChallenge: waChallenge, whatsappCode: code.trim() };
      } else {
        throw new Error('Verification session expired. Please request a new code.');
      }

      // Mint Appwrite session via phone-session function. It returns a
      // one-time secret we exchange for a session token. Sync execution —
      // guests can't poll executions.read.
      const sessionExec = await functions.createExecution(
        'phone-session',
        JSON.stringify({ firebaseUid, phone, displayName: '', ...reviewerFields, ...whatsappFields }),
        false, '/', ExecutionMethod.POST,
        { 'Content-Type': 'application/json' }
      );

      const sessionResult = parseAppwriteResponse(sessionExec.responseBody);
      if (!sessionResult.success || !sessionResult.userId || !sessionResult.secret) {
        throw new Error(sessionResult.error || 'Failed to create session');
      }

      // Appwrite refuses createSession while a session is already active, which
      // is why this used to deleteSession('current') unconditionally first. But
      // on a fresh OTP login there IS no session, so that call could only ever
      // fail — a guaranteed-404/401 round-trip paid on EVERY login, with its
      // result thrown away. Create first; only clear and retry in the genuine
      // re-login case, so the common path costs one round-trip instead of two.
      //
      // Goes through authService.createTokenSession, not account.createSession:
      // the SDK exposes only the parsed body, so the x-fallback-cookies header
      // that carries the session is unreachable and the session is lost on
      // Android the moment it is created. Email and OAuth already took this
      // route; phone was the last path still on the SDK.
      try {
        await authService.createTokenSession(sessionResult.userId, sessionResult.secret);
      } catch {
        try { await account.deleteSession('current'); } catch {}
        await authService.createTokenSession(sessionResult.userId, sessionResult.secret);
      }

      // Same reasoning as loginWithGoogle: an MFA-pending session is a login
      // that worked. Treating it as "could not fetch user" turned a solvable
      // second-factor prompt into a hard OTP failure.
      const { user, mfaRequired } = await authService.getCurrentUserOrMfa();
      if (mfaRequired) {
        clearPendingWhatsApp();
        set({ mfaPending: true, tempPhone: null, tempVerificationId: null, tempWhatsAppChallenge: null });
        return;
      }
      if (!user) throw new Error('Session created but could not fetch user');

      // Authenticate as soon as the session is real.
      //
      // fetchOrCreateProfile is one more Appwrite round-trip (two for a new user:
      // listDocuments then createDocument) sitting behind a 30s timeout, and it
      // already returns a defaultProfile when it fails. So it was never a gate on
      // login — only a delay in front of the home screen, and on a slow network a
      // very long one. Land the user now and fill the profile in behind them.
      clearPendingWhatsApp();
      set({ user, isAuthenticated: true, tempPhone: null, tempVerificationId: null, tempWhatsAppChallenge: null });

      get()
        .fetchOrCreateProfile(user)
        .then((profile) => set({ profile }))
        .catch(() => { /* defaultProfile already applied inside; never block login */ });
      return;
    } catch (error: any) {
      if (__DEV__) console.log('[Auth] Verify OTP error:', error.message);
      set({ error: error.message || 'Invalid OTP' });
      throw error;
    }
  },

  authenticateWithBiometric: async () => {
    try {
      const bioEnabled = await biometricService.isBiometricEnabled();
      if (!bioEnabled) return false;

      const success = await biometricService.authenticate('Login with biometrics');
      if (success) {
        set({ isLoading: true });
        const user = await authService.getCurrentUser();
        if (user) {
          const profile = await get().fetchOrCreateProfile(user);
          set({ user, profile, isAuthenticated: true, isLoading: false, biometricPending: false });
          return true;
        }
        set({ isLoading: false });
      }
      return false;
    } catch {
      set({ isLoading: false });
      return false;
    }
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      await authService.logout();
      // Sign out of Firebase too — phone-auth users have a Firebase session
      // alongside the Appwrite one. Failing to sign out leaves the Firebase
      // user logged in and triggers stale-state behavior on next login.
      try { await signOutFirebase(); } catch {}
      set({
        user: null,
        profile: null,
        isAuthenticated: false,
        isLoading: false,
        biometricPending: false,
        mfaPending: false,
        // The stored purchase stays for the account that made it (see planOverride.ts).
        localSubscriptionOverride: 'free',
      });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  checkAuth: async () => {
    set({ isLoading: true });
    try {
      // Check if biometric is enabled
      const bioEnabled = await biometricService.isBiometricEnabled();
      if (bioEnabled) {
        set({ biometricPending: true });
      }

      // Add timeout to prevent hanging on unreachable API
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Auth check timeout')), 30000)
      );
      const cur = await Promise.race([
        authService.getCurrentUserOrMfa(),
        timeoutPromise
      ]) as any;
      // A stored session that still owes a second factor must land on the MFA
      // prompt, not on onboarding -- otherwise the app forgets a real session
      // on every cold start and the user can never finish signing in.
      if (cur?.mfaRequired) {
        set({ user: null, profile: null, isAuthenticated: false, mfaPending: true, isLoading: false });
        return;
      }
      const user = cur?.user;
      if (user) {
        const profile = await get().fetchOrCreateProfile(user);
        set({ user, profile, isAuthenticated: true, isLoading: false });
      } else {
        set({ user: null, profile: null, isAuthenticated: false, isLoading: false });
      }
    } catch {
      // On error or timeout, proceed as not authenticated
      set({ user: null, profile: null, isAuthenticated: false, isLoading: false });
    } finally {
      set({ hasCheckedAuth: true });
    }
  },

  resetPassword: async (email: string) => {
    set({ isLoading: true, error: null });
    try {
      await authService.resetPassword(email);
      set({ isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'Password reset failed', isLoading: false });
      throw error;
    }
  },

  updateProfile: async (data: Partial<UserProfile>) => {
    const { profile } = get();
    if (!profile) return;

    set({ isLoading: true });
    try {
      const updated = await dbService.updateDocument<UserProfile & Models.Document>(
        COLLECTIONS.USERS,
        profile.$id,
        withoutServerOwnedFields(data)
      );
      set({ profile: updated as UserProfile, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  // Unlock the entitlement the instant a StoreKit/Play purchase is confirmed.
  // Local only: the SecureStore override keeps the unlock across restarts, and
  // the profile's plan is written by iap-verify after the store confirms the
  // purchase. The app never writes plan tier or limits to the profile.
  grantEntitlement: async (tier, generationsLimit) => {
    set({ localSubscriptionOverride: tier });
    const { profile, user } = get();
    if (user) {
      try {
        await SecureStore.setItemAsync(PLAN_OVERRIDE_KEY, serializePlanOverride(user.$id, tier));
      } catch (e: any) {
        console.warn('[AuthStore] Save local subscription override failed:', e);
      }
    }
    if (!profile) return;
    set({ profile: { ...profile, subscription: tier, generationsLimit } });
  },

  // Token packs are "added instantly to your account" (pricing page). Credit
  // locally from the finished transaction; iap-verify adds the credits to the
  // profile once the store confirms the purchase, and refreshProfile() reads
  // them back. The app never writes a credit balance.
  grantCredits: async (amount: number) => {
    const { profile } = get();
    if (!profile) return;
    set({ profile: { ...profile, credits: (profile.credits ?? 0) + amount } });
  },

  // Count a successful generation against the user's plan quota. Optimistic
  // local increment first (the counter must move immediately so the "X
  // remaining" display updates and the quota gate works), then best-effort
  // persist to the same field so refreshProfile() reads back a consistent
  // value. A failed write must not lose the count or block the user.
  incrementGenerationsUsed: async (by = 1) => {
    const { profile, user, localSubscriptionOverride } = get();
    if (!profile) return;
    const now = usageNow(profile, user?.prefs, localSubscriptionOverride);
    const generationsUsed = now.used + by;
    const newPeriod = JSON.stringify((user?.prefs as { usage?: unknown } | undefined)?.usage) !== JSON.stringify(now.record);
    set({
      profile: { ...profile, generationsUsed },
      ...(user && newPeriod ? { user: { ...user, prefs: { ...user.prefs, usage: now.record } } } : {}),
    });
    try {
      const updated = await dbService.updateDocument<UserProfile & Models.Document>(
        COLLECTIONS.USERS,
        profile.$id,
        { generationsUsed }
      );
      // A pack bought a moment ago may not be on the server record yet.
      set({ profile: { ...updated, credits: Math.max(updated.credits ?? 0, profile.credits ?? 0) } as UserProfile });
      // After the count: if this fails, the next run starts the period again
      // instead of charging the old count to the new one.
      if (newPeriod) await get().savePrefs({ usage: now.record });
    } catch (error: any) {
      console.warn('[AuthStore] incrementGenerationsUsed persist failed (local count kept):', error);
    }
  },

  // Saved in Appwrite with the account, next to any other preferences.
  savePrefs: async (changes) => {
    const user = await authService.savePrefs(changes);
    set({ user });
  },

  refreshProfile: async () => {
    const { user } = get();
    if (!user) return;
    try {
      const profile = await get().fetchOrCreateProfile(user);
      set({ profile });
    } catch (error: any) {
      console.error('[AuthStore] Refresh profile failed:', error);
    }
  },

  // Immediately apply a purchase entitlement to the local profile so the UI
  // unlocks Pro features without waiting for a server round-trip. This is the
  // client-side half of the Guideline 2.1(b) fix; the server sync happens
  // asynchronously via iap-verify and refreshProfile.
  applyLocalEntitlement: (entitlement: LocalEntitlement) => {
    const { profile } = get();
    if (!profile) return;
    const tierRank: Record<string, number> = { free: 0, starter: 1, pro: 2, enterprise: 3 };
    const currentRank = tierRank[profile.subscription] ?? 0;
    const newRank     = tierRank[entitlement.tier] ?? 0;
    if (newRank >= currentRank) {
      set({
        profile: {
          ...profile,
          subscription:     entitlement.tier,
          generationsLimit: entitlement.generationsLimit,
        },
      });
    }
  },

  clearError: () => set({ error: null }),

  fetchOrCreateProfile: async (user: Models.User<Models.Preferences>): Promise<UserProfile> => {
    const defaultProfile: UserProfile = {
      $id: user.$id,
      userId: user.$id,
      name: user.name || '',
      email: user.email,
      subscription: 'free',
      generationsUsed: 0,
      generationsLimit: 3,
      createdAt: new Date().toISOString(),
    };

    // Every sign-in path comes through here, so this is where the phone's stored
    // purchase is matched to the account.
    try {
      const raw = await SecureStore.getItemAsync(PLAN_OVERRIDE_KEY);
      if (raw) {
        const { tier, legacy } = readPlanOverride(raw, user.$id);
        if (legacy) await SecureStore.setItemAsync(PLAN_OVERRIDE_KEY, serializePlanOverride(user.$id, tier));
        set({ localSubscriptionOverride: tier });
      }
    } catch (e: any) {
      console.warn('[AuthStore] Load local subscription override failed:', e);
    }

    try {
      const profileTimeout = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('Profile fetch timeout')), 30000)
      );

      // Try to fetch existing profile
      const profiles = await Promise.race([
        dbService.listDocuments<UserProfile & Models.Document>(
          COLLECTIONS.USERS,
          [Query.equal('userId', user.$id)]
        ),
        profileTimeout,
      ]);

      if (profiles.documents.length > 0) {
        return profiles.documents[0] as UserProfile;
      }

      // Create new profile
      const newProfile = await Promise.race([
        dbService.createDocument<UserProfile & Models.Document>(
          COLLECTIONS.USERS,
          {
            userId: user.$id,
            name: user.name || '',
            email: user.email,
            subscription: 'free',
            generationsUsed: 0,
            generationsLimit: 3,
            createdAt: new Date().toISOString(),
          }
        ),
        profileTimeout,
      ]);

      return newProfile as UserProfile;
    } catch (error: any) {
      // Surface network/timeout errors in state so the UI can show a warning.
      // We still return a temporary defaultProfile so auth isn't blocked.
      if (error?.message && !error.message.includes('Document with the requested ID')) {
        console.warn('[AuthStore] fetchOrCreateProfile failed:', error.message);
        set({ error: 'Profile load failed — some features may be limited.' });
      }
      return defaultProfile;
    }
  },
}));

export default useAuthStore;
