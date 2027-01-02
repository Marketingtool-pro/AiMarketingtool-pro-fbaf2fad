import { beforeEach, describe, expect, mock, test } from 'bun:test';

// The real store and the real appwrite service, on top of a fake Appwrite server
// and a fake secure storage.
const secure = new Map<string, string>();
const calls: string[] = [];
let offline = false;
let currentUser: any = null;

const call = (name: string, result?: unknown) => async () => {
  calls.push(name);
  if (offline) throw new Error('Network request failed');
  return result;
};

class Client {
  config = {}; headers = {};
  setEndpoint() { return this; } setProject() { return this; } setPlatform() { return this; } setSession() { return this; }
  subscribe() { return () => {}; }
  async call() {}
}
class Account {
  get = async () => { if (offline) throw new Error('Network request failed'); if (!currentUser) throw Object.assign(new Error('guest'), { code: 401 }); return currentUser; };
  deleteSession = call('deleteSession');
  getPrefs = async () => currentUser.prefs;
  updatePrefs = async ({ prefs }: any) => { currentUser = { ...currentUser, prefs }; return currentUser; };
  createMfaChallenge = call('createMfaChallenge', { $id: 'c1' });
  updateMfaChallenge = call('updateMfaChallenge');
  updateMfaAuthenticator = call('updateMfaAuthenticator');
}
class Databases {
  updateDocument = async (_d: string, _c: string, _i: string, data: any) => ({ $id: 'd', userId: currentUser?.$id, subscription: 'free', ...data });

  listDocuments = async () => ({ total: 1, documents: [{ $id: 'd', userId: currentUser?.$id, subscription: 'free', generationsUsed: 0, generationsLimit: 3 }] });
}
const noop = new Proxy(function () {}, { get: () => () => noop, apply: () => noop }) as any;

mock.module('react-native-appwrite', () => ({
  Client, Account, Databases, Storage: class {}, Functions: class {}, ID: { unique: () => 'id' },
  Query: new Proxy({}, { get: () => () => '' }), OAuthProvider: {}, AuthenticatorType: { Totp: 'totp' },
  AuthenticationFactor: { Totp: 'totp' }, ExecutionMethod: { POST: 'POST' }, Models: {},
}));
mock.module('expo-secure-store', () => ({
  getItemAsync: async (k: string) => secure.get(k) ?? null,
  setItemAsync: async (k: string, v: string) => { secure.set(k, v); },
  deleteItemAsync: async (k: string) => { secure.delete(k); },
}));
mock.module('expo-web-browser', () => ({ maybeCompleteAuthSession: () => {} }));
mock.module('expo-linking', () => ({ openURL: async () => {} }));
mock.module('react-native', () => ({ Platform: { OS: 'android' } }));
mock.module('@react-native-firebase/crashlytics', () => ({ default: () => noop }));
mock.module('../services/biometric', () => ({ biometricService: { isBiometricEnabled: async () => false, isBiometricAvailable: async () => false } }));
mock.module('../services/firebaseAuth', () => ({ signOutFirebase: async () => {}, clearVerification: async () => {}, reportOTPFailure: () => {} }));
mock.module('../utils/reviewerAuth', () => ({ isReviewerLogin: async () => false, parseReviewerKeys: () => [] }));

(globalThis as any).__DEV__ = false;
const { useAuthStore } = await import('./authStore');
const state = () => useAuthStore.getState();
const signInAs = async (id: string) => { currentUser = { $id: id, name: id, email: `${id}@x.y`, prefs: {} }; await state().checkAuth(); };

beforeEach(() => { secure.clear(); calls.length = 0; offline = false; currentUser = null; });

describe('auth store', () => {
  test('signing out works with no network', async () => {
    await signInAs('a');
    secure.set('appwrite_session_secret', 's');
    offline = true;
    await state().logout();
    expect(state().isAuthenticated).toBe(false);
    expect(state().user).toBeNull();
    expect(secure.has('appwrite_session_secret')).toBe(false);
  });

  test('a paid plan does not pass to the next account on the phone', async () => {
    await signInAs('buyer');
    await state().grantEntitlement('growth', 1500);
    await state().logout();
    await signInAs('other');
    expect(state().localSubscriptionOverride).toBe('free');
    await state().logout();
    await signInAs('buyer');
    expect(state().localSubscriptionOverride).toBe('growth');
  });

  test('a 2FA sign-in answers the login challenge', async () => {
    currentUser = { $id: 'a', name: 'a', email: 'a@x.y', prefs: {} };
    useAuthStore.setState({ mfaPending: true });
    await state().verifyTOTP('123456');
    expect(calls).toEqual(['createMfaChallenge', 'updateMfaChallenge']);
    expect(state().isAuthenticated).toBe(true);
    expect(state().mfaPending).toBe(false);
  });

  test('a later sign-in does not reset the first session check', async () => {
    await state().checkAuth();
    expect(state().hasCheckedAuth).toBe(true);
    const pending = state().logout();
    expect(state().isLoading).toBe(true);
    expect(state().hasCheckedAuth).toBe(true);
    await pending;
  });

  test('a run is counted in Appwrite with its free day, and bought credits stay', async () => {
    await signInAs('a');
    await state().grantCredits(100);
    await state().incrementGenerationsUsed();
    expect(state().profile?.generationsUsed).toBe(1);
    expect(state().profile?.credits).toBe(100);
    expect(currentUser.prefs.usage.period).toBe('free-1');
    await state().savePrefs({ business: { name: 'Shop' } });
    expect(currentUser.prefs.usage.period).toBe('free-1');
    expect((state().user?.prefs as any).business.name).toBe('Shop');
  });
});
