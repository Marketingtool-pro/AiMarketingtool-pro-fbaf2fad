import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Linking,
  Platform,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore, parseAppwriteResponse } from '../../store/authStore';
import * as Haptics from '../../utils/haptics';
import { billingService, PURCHASE_CANCELLED, TOKENS_SKU, entitlementForProduct, CREDITS_PER_TOKEN_PACK, type Entitlement } from '../../services/billingService';
import { yearlySavingPercent, type StorePrice } from '../../services/storePrices';
import { functions } from '../../services/appwrite';
import { openWebPage } from '../../utils/openWebPage';
import { ExecutionMethod } from 'react-native-appwrite';
import { track } from '../../services/funnel';

interface Plan {
  id: string;
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  yearlyTotal: number;
  description: string;
  features: { text: string; included: boolean }[];
  popular?: boolean;
}

const SubscriptionScreen = () => {
  const navigation = useNavigation();
  const { profile, applyLocalEntitlement, grantCredits, grantEntitlement } = useAuthStore();
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('yearly');
  const [selectedPlan, setSelectedPlan] = useState<string>('pro');
  const [isLoading, setIsLoading] = useState(false);
  // Localized prices from Play / the App Store, keyed by sku. Empty until loaded
  // (or when the store is unavailable), in which case the USD list below shows.
  const [storePrices, setStorePrices] = useState<Record<string, StorePrice>>({});
  // Tracks what the in-flight purchase is, so the (async) listener can show the
  // right success message. v15 delivers the outcome via listeners, not inline.
  const pendingKindRef = useRef<'subscription' | 'consumable' | null>(null);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    billingService.initialize().catch(err => console.error('[Billing] Init failed:', err));
    let active = true;
    billingService.getStorePrices()
      .then(prices => { if (active) setStorePrices(prices); })
      .catch(err => console.warn('[Billing] Store prices unavailable:', err));
    track('plans_opened');
    billingService.startListeners({
      onSuccess: async (productId: string, entitlement?: Entitlement | null) => {
        track('purchase_done', { product: productId });
        setIsLoading(false);
        const kind = pendingKindRef.current;
        pendingKindRef.current = null;
        // Apply entitlement immediately so Pro features unlock without waiting
        // for the server round-trip (Guideline 2.1b fix — client-side unlock).
        // billingService uses tier 'growth' for the top mobile plan; the local
        // entitlement store's top tier is 'enterprise' — map across so the unlock
        // type-checks and the highest plan still unlocks.
        if (entitlement) {
          applyLocalEntitlement({
            tier: entitlement.tier === 'growth' ? 'enterprise' : entitlement.tier,
            generationsLimit: entitlement.generationsLimit,
          });
        }
        if (kind === 'consumable') {
          // Credit locally first — tokens are "added instantly" (pricing page)
          // and the server verify can fail in Apple's sandbox.
          await grantCredits(CREDITS_PER_TOKEN_PACK);
          Alert.alert('Success', `${CREDITS_PER_TOKEN_PACK} generations added to your account!`);
        } else {
          // Unlock Pro immediately from the finished transaction — do NOT wait on
          // the server verify (it can fail in Apple's sandbox). This is the fix
          // for "pro feature remained locked after purchase".
          const ent = entitlementForProduct(productId);
          if (ent) await grantEntitlement(ent.tier, ent.generationsLimit);
          Alert.alert('Success', 'Your subscription is now active!', [
            { text: 'OK', onPress: () => { navigation.goBack(); } },
          ]);
        }
      },
      onError: (message: string) => {
        setIsLoading(false);
        pendingKindRef.current = null;
        track('purchase_failed', { cancelled: message === PURCHASE_CANCELLED ? 1 : 0 });
        if (message === PURCHASE_CANCELLED) return; // user cancelled — no alert
        Alert.alert('Purchase Failed', message || 'Could not complete the purchase. Please try again.');
      },
    });
    return () => {
      active = false;
      billingService.end().catch(() => {});
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // List only what this app does today. Prices match marketingtool.pro/pricing/.
  const plans: Plan[] = [
    {
      id: 'free',
      name: 'Free',
      monthlyPrice: 0, yearlyPrice: 0, yearlyTotal: 0,
      description: 'Free for 7 days, 3 generations a day',
      features: [
        { text: 'Every tool is open', included: true },
        { text: '3 generations a day for 7 days', included: true },
        { text: 'Your week starts with your first result', included: true },
        { text: 'No card needed', included: true },
      ],
    },
    {
      id: 'starter',
      name: 'Starter',
      monthlyPrice: 29, yearlyPrice: 17, yearlyTotal: 199,
      description: 'For one business',
      features: [
        { text: '200 generations every month', included: true },
        { text: 'Every tool is open', included: true },
        { text: 'Pictures for your ads and posts', included: true },
        { text: 'Results fit your business details', included: true },
      ],
    },
    {
      id: 'pro',
      name: 'Pro',
      monthlyPrice: 59, yearlyPrice: 42, yearlyTotal: 499,
      description: 'For weekly campaigns',
      popular: true,
      features: [
        { text: '500 generations every month', included: true },
        { text: 'Every tool is open', included: true },
        { text: 'Pictures for your ads and posts', included: true },
        { text: 'Results fit your business details', included: true },
      ],
    },
    {
      id: 'growth',
      name: 'Growth',
      monthlyPrice: 99, yearlyPrice: 83, yearlyTotal: 999,
      description: 'For agencies and large advertisers',
      features: [
        { text: '1,500 generations every month', included: true },
        { text: 'Every tool is open', included: true },
        { text: 'Pictures for your ads and posts', included: true },
        { text: 'Results fit your business details', included: true },
      ],
    },
    {
      id: 'agency',
      name: 'Agency',
      monthlyPrice: 0, yearlyPrice: 0, yearlyTotal: 0,
      description: 'White-label + dedicated AI optimization',
      features: [
        { text: 'Unlimited generations', included: true },
        { text: 'White-label solution', included: true },
        { text: 'Full API access', included: true },
        { text: 'Custom integrations', included: true },
        { text: 'SLA + dedicated support', included: true },
      ],
    },
  ];

  type PlanId = 'free' | 'starter' | 'pro' | 'growth' | 'agency';

  // IAP Product IDs — MUST exactly match App Store Connect + Play Console.
  const PLAN_TO_SKU: Record<PlanId, { monthly: string; yearly: string } | null> = {
    free: null,
    starter: {
      monthly: 'pro.marketingtool.starter.monthly',
      yearly:  'pro.marketingtool.starter.yearly',
    },
    pro: {
      monthly: 'pro.marketingtool.pro.monthly',
      yearly:  'pro.marketingtool.pro.yearly',
    },
    growth: {
      monthly: 'pro.marketingtool.growth.monthly',
      yearly:  'pro.marketingtool.growth.yearly',
    },
    agency: null,
  };

  const storePriceFor = (planId: string, period: 'monthly' | 'yearly'): StorePrice | undefined => {
    const skuInfo = PLAN_TO_SKU[planId as PlanId];
    return skuInfo ? storePrices[skuInfo[period]] : undefined;
  };

  // Yearly saving from the local store prices; the USD list only when the store
  // has not answered, so the badge never states a saving the store won't honour.
  const savingPercentFor = (plan: Plan): number | null => {
    const fromStore = yearlySavingPercent(storePriceFor(plan.id, 'monthly'), storePriceFor(plan.id, 'yearly'));
    if (fromStore !== null || storePriceFor(plan.id, 'yearly')) return fromStore;
    if (plan.monthlyPrice <= 0) return null;
    return yearlySavingPercent(
      { display: '', amount: plan.monthlyPrice, currency: 'USD' },
      { display: '', amount: plan.yearlyTotal, currency: 'USD' },
    );
  };
  const maxSavingPercent = Math.max(0, ...plans.map(p => savingPercentFor(p) ?? 0));
  const tokenPrice = storePrices[TOKENS_SKU]?.display ?? '$3';

  const handlePurchase = async (sku: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const userId = profile?.userId || profile?.$id;
    if (!userId) {
      Alert.alert('Sign In Required', 'Please sign in before making a purchase.');
      return;
    }

    setIsLoading(true);
    pendingKindRef.current = 'consumable';
    track('purchase_started', { product: sku });
    try {
      const result = await billingService.requestPurchase(sku, userId!);
      if (result.pending) return; // outcome arrives via listener (onSuccess/onError)
      pendingKindRef.current = null;
      setIsLoading(false);
      Alert.alert('Purchase Failed', result.error || 'Could not start the purchase.');
    } catch (err: any) {
      pendingKindRef.current = null;
      setIsLoading(false);
      Alert.alert('Error', err.message || 'Could not process purchase.');
    }
  };

  const handleSubscribe = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    const userId = profile?.userId || profile?.$id;
    if (!userId && selectedPlan !== 'free' && selectedPlan !== 'agency') {
      Alert.alert('Sign In Required', 'Please sign in before subscribing.');
      return;
    }

    if (selectedPlan === 'free') {
      Alert.alert('Free plan', 'You get 3 generations a day for 7 days, starting with your first result.');
      navigation.goBack();
      return;
    }

    if (selectedPlan === 'agency') {
      Linking.openURL('mailto:help@marketingtool.pro?subject=Agency%20Plan%20Inquiry');
      return;
    }

    setIsLoading(true);
    try {
      const skuInfo = PLAN_TO_SKU[selectedPlan as PlanId];
      if (Platform.OS === 'ios' || Platform.OS === 'android') {
        if (!skuInfo) {
          Alert.alert('Unavailable', 'This plan is not available in the mobile app.');
          return;
        }
        const sku = billingPeriod === 'monthly' ? skuInfo.monthly : skuInfo.yearly;
        pendingKindRef.current = 'subscription';
        track('purchase_started', { product: sku });
        const result = await billingService.requestPurchase(sku, userId!);
        if (result.pending) return; // outcome arrives via listener (onSuccess/onError)
        pendingKindRef.current = null;
        setIsLoading(false);
        Alert.alert('Purchase Failed', result.error || 'Could not start the purchase. Please try again.');
        return;
      }

      // Web-only checkout logic (for other platforms or testing)
      if (Platform.OS === 'web') {
        const userEmail = (profile as any)?.email || '';
        const execution = await functions.createExecution(
          'iap-verify',
          JSON.stringify({
            planId: selectedPlan,
            billingPeriod,
            userId,
            userEmail,
            platform: Platform.OS,
          }),
          false, '/', ExecutionMethod.POST,
        );
        const result = parseAppwriteResponse(execution.responseBody);
        if (result.url) {
          await Linking.openURL(result.url);
        } else {
          Alert.alert('Checkout Error', result.error || result.message || 'Could not start checkout.');
        }
      }    } catch (err: any) {
      Alert.alert('Error', err.message || 'Could not open checkout.');
    } finally { setIsLoading(false); }
  };

  const handleManageSubscription = () => {
    if (Platform.OS === 'ios') {
      Linking.openURL('itms-apps://apps.apple.com/account/subscriptions');
    } else if (Platform.OS === 'android') {
      Linking.openURL('https://play.google.com/store/account/subscriptions');
    } else {
      // Web / desktop: the previous target
      // (https://marketingtool.pro/account/billing) returned 404.
      // /pricing/ is the live page.
      void openWebPage('https://marketingtool.pro/pricing/');
    }
  };

  const handleRestorePurchases = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Use the Mobile App', 'Restore Purchases works in the iOS and Android apps, where your store purchases live.');
      return;
    }
    const userId = profile?.userId || profile?.$id;
    if (!userId) {
      Alert.alert('Sign In Required', 'Please sign in before restoring purchases.');
      return;
    }
    setIsLoading(true);
    try {
      const result = await billingService.restorePurchases(userId);
      if (result.success) {
        // Unlock locally from the restored entitlement — don't depend on server verify.
        if (result.entitlement) {
          await grantEntitlement(result.entitlement.tier, result.entitlement.generationsLimit);
        }
        Alert.alert('Restored', `${result.count ?? 0} purchase(s) restored.`, [
          { text: 'OK', onPress: () => { navigation.goBack(); } },
        ]);
      } else {
        Alert.alert('Nothing to Restore', result.error || 'No previous purchases found for this Apple ID / Google account.');
      }
    } catch (err: any) {
      Alert.alert('Restore Failed', err.message || 'Could not restore purchases.');
    } finally { setIsLoading(false); }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backBtnLeft} onPress={() => navigation.goBack()}>
        <View style={styles.closeBtnBg}>
          <Feather name="chevron-left" size={24} color="#FFF" />
        </View>
      </TouchableOpacity>
      <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.goBack()}>
        <View style={styles.closeBtnBg}>
          <Feather name="x" size={22} color="#FFF" />
        </View>
      </TouchableOpacity>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {/* Rich Hero Header (NO JPEG) */}
        <View style={styles.heroSection}>
          <LinearGradient
            colors={['rgba(124, 58, 237, 0.2)', 'rgba(13, 15, 28, 0)']}
            style={styles.heroGradient}
          >
            <View style={styles.heroContent}>
              <View style={styles.heroLeft}>
                <View style={styles.trialBadge}>
                  <Feather name="zap" size={12} color="#F59E0B" />
                  <Text style={styles.trialBadgeText}>Free for 7 days</Text>
                </View>
                <Text style={styles.heroTitle}>Scale Your Marketing with AI</Text>
                <Text style={styles.heroSub}>Generate ad copy, SEO content, emails & campaigns on demand.</Text>
              </View>
              <View style={styles.heroRight}>
                <Image 
                  source={require('../../../assets/images/tool-icons-v2/trophy.png')} 
                  style={styles.heroIcon} 
                  resizeMode="contain" 
                />
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Trust Stats Bar — only verifiable facts */}
        <View style={styles.trustStatsBar}>
          <View style={styles.trustStat}>
            <Text style={styles.trustStatValue}>All tools</Text>
            <Text style={styles.trustStatLabel}>On every plan</Text>
          </View>
          <View style={styles.trustDivider} />
          <View style={styles.trustStat}>
            <Text style={styles.trustStatValue}>7 days</Text>
            <Text style={styles.trustStatLabel}>Free</Text>
          </View>
          <View style={styles.trustDivider} />
          <View style={styles.trustStat}>
            <Text style={styles.trustStatValue}>Cancel</Text>
            <Text style={styles.trustStatLabel}>Anytime</Text>
          </View>
        </View>

        {/* Billing Toggle */}
        <View style={styles.billingWrap}>
          <View style={styles.billingToggle}>
            <TouchableOpacity
              style={[styles.billingOpt, billingPeriod === 'monthly' && styles.billingOptActive]}
              onPress={() => { Haptics.selectionAsync(); setBillingPeriod('monthly'); }}
            >
              <Text style={[styles.billingText, billingPeriod === 'monthly' && styles.billingTextActive]}>Monthly</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.billingOpt, billingPeriod === 'yearly' && styles.billingOptActive]}
              onPress={() => { Haptics.selectionAsync(); setBillingPeriod('yearly'); }}
            >
              <Text style={[styles.billingText, billingPeriod === 'yearly' && styles.billingTextActive]}>Yearly</Text>
              {maxSavingPercent > 0 && (
                <View style={styles.saveBadge}><Text style={styles.saveBadgeText}>Save up to {maxSavingPercent}%</Text></View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Plans */}
        <View style={styles.plansWrap}>
          {plans.map((plan) => {
            const selected = selectedPlan === plan.id;
            const isAgency = plan.id === 'agency';
            const isYearly = billingPeriod === 'yearly';
            const storeMonthly = storePriceFor(plan.id, 'monthly');
            const storeYearly = storePriceFor(plan.id, 'yearly');
            const savingPercent = savingPercentFor(plan);
            return (
              <TouchableOpacity
                key={plan.id}
                style={[styles.planCard, selected && styles.planCardSelected]}
                onPress={() => { Haptics.selectionAsync(); setSelectedPlan(plan.id); }}
              >
                {plan.popular && (
                  <View style={styles.popularBadge}>
                    <Text style={styles.popularText}>BEST VALUE</Text>
                  </View>
                )}
                <View style={styles.planTop}>
                  <View style={[styles.radio, selected && styles.radioSelected]}>
                    {selected && <View style={styles.radioInner} />}
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.planName}>{plan.name}</Text>
                    <Text style={styles.planDesc}>{plan.description}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    {plan.id === 'free' ? (
                      <Text style={styles.planPrice}>$0<Text style={{fontSize: 14}}>/free</Text></Text>
                    ) : isAgency ? (
                      <Text style={styles.planPrice}>Custom</Text>
                    ) : isYearly ? (
                      // Apple 3.1.2(c): the BILLED amount must be the most clear & conspicuous
                      // price element. The total charged ($/year) is the large+bold hero
                      // (planPrice) with an explicit "billed annually" label; the calculated
                      // monthly equivalent is rendered clearly subordinate — smaller, dimmer,
                      // parenthesised and labelled "equivalent" so it cannot be mistaken for
                      // the amount charged.
                      // The equivalent line needs a per-month figure; it is only
                      // shown for the USD fallback, never derived from a local price.
                      <>
                        <Text style={styles.planPrice}>{storeYearly?.display ?? `$${plan.yearlyTotal}`}<Text style={styles.priceUnit}>/year</Text></Text>
                        <Text style={styles.priceBilledNote}>billed annually</Text>
                        {!storeYearly && (
                          <Text style={styles.priceEquiv}>(${plan.yearlyPrice}/mo equivalent)</Text>
                        )}
                      </>
                    ) : (
                      <>
                        <Text style={styles.planPrice}>{storeMonthly?.display ?? `$${plan.monthlyPrice}`}<Text style={styles.priceUnit}>/mo</Text></Text>
                        <Text style={styles.priceBilledNote}>billed monthly</Text>
                      </>
                    )}
                  </View>
                </View>
                {isYearly && !isAgency && savingPercent !== null && (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6, marginLeft: 36 }}>
                    <Feather name="tag" size={11} color="#22C55E" />
                    <Text style={{ fontSize: 12, color: '#22C55E', fontWeight: '700' }}>Save {savingPercent}% vs monthly</Text>
                  </View>
                )}
                <View style={styles.featList}>
                  {plan.features.map((f, i) => (
                    <View key={i} style={styles.featRow}>
                      <Feather name={f.included ? 'check' : 'x'} size={14} color={f.included ? '#22C55E' : 'rgba(255,255,255,0.3)'} />
                      <Text style={[styles.featText, !f.included && { color: 'rgba(255,255,255,0.4)', textDecorationLine: 'line-through' }]}>{f.text}</Text>
                    </View>
                  ))}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Consumable "100 Extra Generations" — registered on BOTH stores now
            (App Store: pro.marketingtool.tokens, Play: tokens). Must be VISIBLE
            to the reviewer per Guideline 2.1(b): "make sure they are complete,
            up-to-date, visible to the reviewer and functional." Hidden only on
            web (no IAP there). */}
        {Platform.OS !== 'web' && (
        <TouchableOpacity
          style={{ paddingHorizontal: 20, marginTop: 28 }}
          onPress={() => handlePurchase(TOKENS_SKU)}
          activeOpacity={0.7}
        >
          <Text style={{ fontSize: 22, fontWeight: '900', color: '#FFF', marginBottom: 6 }}>Need More Generations?</Text>
          <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginBottom: 16 }}>
            Buy extra tokens anytime when you reach your monthly limit.
          </Text>
          <View style={{ backgroundColor: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: 18, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)' }}>
            <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)', marginRight: 14 }} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: '#FFF', fontSize: 16, fontWeight: '700' }}>100 Generations</Text>
              <Text style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, marginTop: 2 }}>Added instantly to your account</Text>
            </View>
            <Text style={{ color: '#A78BFA', fontSize: 22, fontWeight: '900' }}>{tokenPrice}</Text>
          </View>
        </TouchableOpacity>
        )}

        {/* Restore + Manage — Apple 3.1.1 / Google Play Billing policy */}
        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 24, marginTop: 24 }}>
          <TouchableOpacity onPress={handleRestorePurchases} disabled={isLoading}>
            <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, textDecorationLine: 'underline' }}>
              {isLoading ? 'Restoring…' : 'Restore Purchases'}
            </Text>
          </TouchableOpacity>
          {Platform.OS !== 'web' && (
            <TouchableOpacity onPress={handleManageSubscription}>
              <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, textDecorationLine: 'underline' }}>
                Manage Subscription
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Required legal disclosure for auto-renewable subscriptions */}
        {Platform.OS !== 'web' && (
          <Text style={styles.legalText}>
            Payment will be charged to your {Platform.OS === 'ios' ? 'Apple ID' : 'Google Play'} account at confirmation of purchase. Subscription automatically renews unless auto-renew is turned off at least 24 hours before the end of the current period. Manage or cancel in your account settings.
          </Text>
        )}

        <View style={{ height: 140 }} />
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.subBtn} onPress={handleSubscribe} disabled={isLoading}>
          <LinearGradient colors={['#7C3AED', '#5B21B6']} style={styles.subBtnGrad}>
            {isLoading ? <ActivityIndicator color="#FFF" /> : (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Feather name="zap" size={18} color="#FFF" />
                <Text style={styles.subBtnText}>Subscribe Now</Text>
              </View>
            )}
          </LinearGradient>
        </TouchableOpacity>
        <Text style={styles.secureText}>Cancel anytime. Secure payment via Store.</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 16, marginTop: 8 }}>
          {/* Guideline 3.1.2 requires working Terms/Privacy links on the
              subscription screen. /terms and /privacy both return 404 --
              the live pages are /terms-policy/ and /privacy-policy/. */}
          <TouchableOpacity onPress={() => void openWebPage('https://marketingtool.pro/terms-policy/')}>
            <Text style={{ fontSize: 11, color: '#71717A', textDecorationLine: 'underline' }}>Terms of Use</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => void openWebPage('https://marketingtool.pro/privacy-policy/')}>
            <Text style={{ fontSize: 11, color: '#71717A', textDecorationLine: 'underline' }}>Privacy Policy</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D0F1C' },
  closeBtn: { position: 'absolute', top: 56, right: 20, zIndex: 10 },
  backBtnLeft: { position: 'absolute', top: 56, left: 20, zIndex: 10 },
  closeBtnBg: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.05)', justifyContent: 'center', alignItems: 'center' },
  heroSection: { height: 240, backgroundColor: '#0D0F1C' },
  heroGradient: { flex: 1, paddingHorizontal: 24, justifyContent: 'center', paddingTop: 40 },
  heroContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heroLeft: { flex: 1 },
  heroRight: { width: 100, height: 100, justifyContent: 'center', alignItems: 'center' },
  heroIcon: { width: 120, height: 120 },
  heroTitle: { fontSize: 24, fontWeight: '800', color: '#FFFFFF', marginBottom: 8, lineHeight: 32 },
  heroSub: { fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 20 },
  trustStatsBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(22, 24, 36, 0.7)', marginHorizontal: 20, marginTop: -24, paddingVertical: 14, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  trustStat: { flex: 1, alignItems: 'center' },
  trustStatValue: { fontSize: 16, fontWeight: '800', color: '#FFFFFF' },
  trustStatLabel: { fontSize: 10, fontWeight: '600', color: '#A1A1AA', textTransform: 'uppercase', marginTop: 2 },
  trustDivider: { width: 1, height: 24, backgroundColor: 'rgba(255,255,255,0.08)' },
  trialBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(245,158,11,0.15)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, marginBottom: 12, alignSelf: 'flex-start', borderWidth: 1, borderColor: 'rgba(245, 158, 11, 0.2)' },
  trialBadgeText: { fontSize: 11, fontWeight: '700', color: '#F59E0B', textTransform: 'uppercase' },
  billingWrap: { alignItems: 'center', paddingTop: 40, paddingBottom: 16 },
  billingToggle: { flexDirection: 'row', backgroundColor: 'rgba(22, 24, 36, 0.55)', padding: 3, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  billingOpt: { paddingVertical: 10, paddingHorizontal: 18, borderRadius: 11, flexDirection: 'row', alignItems: 'center', gap: 6 },
  billingOptActive: { backgroundColor: '#7C3AED' },
  billingText: { color: '#A1A1AA', fontWeight: '600', fontSize: 14 },
  billingTextActive: { color: '#FFF' },
  saveBadge: { backgroundColor: 'rgba(34,197,94,0.2)', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  saveBadgeText: { fontSize: 10, color: '#22C55E', fontWeight: 'bold' },
  plansWrap: { paddingHorizontal: 20, gap: 12 },
  planCard: { backgroundColor: '#161824', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  planCardSelected: { borderColor: '#7C3AED', backgroundColor: 'rgba(124,58,237,0.05)' },
  popularBadge: { backgroundColor: '#F59E0B', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, alignSelf: 'flex-start', marginBottom: 12 },
  popularText: { fontSize: 10, fontWeight: '900', color: '#000' },
  planTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  radioSelected: { borderColor: '#7C3AED' },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#7C3AED' },
  planName: { fontSize: 18, fontWeight: '800', color: '#FFF' },
  planDesc: { fontSize: 12, color: '#A1A1AA', marginTop: 2 },
  // Apple 3.1.2(c): planPrice is the BILLED amount — the most clear & conspicuous
  // pricing element. Everything below it is intentionally smaller and dimmer.
  planPrice: { fontSize: 26, fontWeight: '900', color: '#FFF', letterSpacing: -0.5 },
  priceUnit: { fontSize: 14, fontWeight: '700', color: 'rgba(255,255,255,0.9)' },
  priceBilledNote: { fontSize: 11, fontWeight: '600', color: 'rgba(255,255,255,0.7)', marginTop: 2, textAlign: 'right' },
  priceEquiv: { fontSize: 10, fontWeight: '400', color: 'rgba(255,255,255,0.4)', marginTop: 1, textAlign: 'right' },
  featList: { marginTop: 20, gap: 10 },
  featRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  featText: { fontSize: 14, color: '#D4D4D8' },
  legalText: { fontSize: 11, color: 'rgba(255,255,255,0.45)', lineHeight: 16, paddingHorizontal: 24, marginTop: 16, textAlign: 'center' },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 20, paddingBottom: 40, paddingTop: 20, backgroundColor: 'rgba(13,15,28,0.95)', borderTopWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  subBtn: { borderRadius: 16, overflow: 'hidden', height: 56 },
  subBtnGrad: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  subBtnText: { fontSize: 18, fontWeight: '900', color: '#FFF' },
  secureText: { textAlign: 'center', marginTop: 12, fontSize: 12, color: '#71717A' },
});

export default SubscriptionScreen;