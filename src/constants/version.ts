import * as Application from 'expo-application';
import Constants from 'expo-constants';

/** The installed app's version; the web build has no native version, so it uses app.json. */
export const APP_VERSION = Application.nativeApplicationVersion ?? Constants.expoConfig?.version ?? '';
