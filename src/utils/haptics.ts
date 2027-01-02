import * as Haptics from 'expo-haptics';
import { getAppSettings } from './appSettings';

// Same calls as expo-haptics, but silent when Settings > Haptic Feedback is off.
export const ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle;
export const NotificationFeedbackType = Haptics.NotificationFeedbackType;

export const impactAsync = async (style?: Haptics.ImpactFeedbackStyle): Promise<void> => {
  if (getAppSettings().hapticFeedback) await Haptics.impactAsync(style);
};
export const notificationAsync = async (type?: Haptics.NotificationFeedbackType): Promise<void> => {
  if (getAppSettings().hapticFeedback) await Haptics.notificationAsync(type);
};
export const selectionAsync = async (): Promise<void> => {
  if (getAppSettings().hapticFeedback) await Haptics.selectionAsync();
};
