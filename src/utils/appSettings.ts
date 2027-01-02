import AsyncStorage from '@react-native-async-storage/async-storage';

// Settings that change how the app behaves on this phone.
const STORAGE_KEY = 'app_settings_v1';

export interface AppSettings {
  autoSave: boolean;
  hapticFeedback: boolean;
}

let current: AppSettings = { autoSave: true, hapticFeedback: true };

export const getAppSettings = (): AppSettings => current;

export async function loadAppSettings(): Promise<AppSettings> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    const saved = raw ? JSON.parse(raw) : null;
    if (typeof saved?.autoSave === 'boolean') current = { ...current, autoSave: saved.autoSave };
    if (typeof saved?.hapticFeedback === 'boolean') current = { ...current, hapticFeedback: saved.hapticFeedback };
  } catch { /* keep the defaults */ }
  return current;
}

export async function saveAppSetting(key: keyof AppSettings, value: boolean): Promise<void> {
  const next = { ...current, [key]: value };
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  current = next;
}
