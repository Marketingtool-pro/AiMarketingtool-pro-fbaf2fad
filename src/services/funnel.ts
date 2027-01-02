import analytics from '@react-native-firebase/analytics';

// Steps from install to sale, so we can see where people stop. Never send what
// a person typed or what a tool wrote.
export type FunnelStep =
  | 'onboarding_done'
  | 'account_created'
  | 'make_ad_opened'
  | 'tool_run'
  | 'tool_result'
  | 'tool_failed'
  | 'result_copied'
  | 'limit_reached'
  | 'plans_opened'
  | 'purchase_started'
  | 'purchase_done'
  | 'purchase_failed';

export function track(step: FunnelStep, details: Record<string, string | number> = {}): void {
  try {
    analytics().logEvent(step, details).catch(() => {});
  } catch { /* counting must never break the app */ }
}
