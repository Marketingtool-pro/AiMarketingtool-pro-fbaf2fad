import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { track } from '../../services/funnel';
import { useAuthStore } from '../../store/authStore';
import { useToolsStore, type Generation } from '../../store/toolsStore';
import { useUsage } from '../../store/useUsage';
import { businessFrom, hasBusiness } from '../../utils/businessProfile';
import { factsToolFor, AD_TOOL } from '../../utils/firstAd';
import { leftLabel } from '../../utils/usage';
import { Colors, HEADER_TOP_PADDING, Spacing } from '../../constants/theme';

type IconName = React.ComponentProps<typeof Feather>['name'];

const CARD = '#171A2B';
const LINE = '#2A2E45';

// What people come for. Everything else is under "All tools".
// fromBusiness: the tool's box is filled in from My Business.
const JOBS: { slug: string; name: string; note: string; icon: IconName; color: string; fromBusiness?: boolean }[] = [
  { slug: AD_TOOL, name: 'Ad', note: 'Facebook, Instagram', icon: 'target', color: '#8B5CF6', fromBusiness: true },
  { slug: 'social-media-post-generator', name: 'Social post', note: 'Caption and hashtags', icon: 'instagram', color: '#EC4899' },
  { slug: 'product-description-writer', name: 'Product text', note: 'For your shop page', icon: 'shopping-bag', color: '#10B981', fromBusiness: true },
  { slug: 'email-writer', name: 'Email', note: 'Subject and message', icon: 'mail', color: '#3B82F6' },
];

/** A small drawing of what the tool gives back. Shapes only, no made-up text. */
const Sketch = ({ icon, color }: { icon: IconName; color: string }) => (
  <View style={styles.sketch}>
    <View style={[styles.sketchPicture, { backgroundColor: `${color}26` }]}>
      <Feather name={icon} size={22} color={color} />
    </View>
    <View style={styles.sketchLine} />
    <View style={styles.sketchRow}>
      <View style={[styles.sketchLine, { width: '45%' }]} />
      <View style={[styles.sketchButton, { backgroundColor: color }]} />
    </View>
  </View>
);

const firstLine = (text: string) =>
  text.split('\n').map((l) => l.replace(/[#*|`]/g, '').trim()).find((l) => l.length > 12) || 'Open to read';

const DashboardScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { tools, fetchTools, generations, fetchGenerations } = useToolsStore();
  const { user, profile, localSubscriptionOverride } = useAuthStore();
  const usage = useUsage();
  const [refreshing, setRefreshing] = useState(false);

  const business = businessFrom(user?.prefs);
  const mine = user ? generations.filter((g) => g.userId === user.$id) : [];
  const kept = (user?.prefs as { review?: { kept?: number } } | undefined)?.review?.kept ?? 0;
  const planLoaded = !!(profile?.subscription || localSubscriptionOverride);
  const isFree = (!profile?.subscription || profile.subscription === 'free') && localSubscriptionOverride === 'free';
  const name = user?.name && !/^\+?\d+$/.test(user.name) ? user.name.split(' ')[0] : '';

  useEffect(() => {
    fetchTools();
    if (user?.$id) fetchGenerations(user.$id);
  }, [user?.$id, fetchTools, fetchGenerations]);

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([fetchTools(), user?.$id ? fetchGenerations(user.$id) : null]);
    setRefreshing(false);
  };

  const openJob = (job: (typeof JOBS)[number]) => {
    track('make_ad_opened', { tool: job.slug });
    const filled = job.fromBusiness ? factsToolFor(job.slug, business) : null;
    if (filled) navigation.navigate('ToolDetail', filled);
    else if (job.fromBusiness) navigation.navigate('BusinessProfile', { makeWith: job.slug });
    else navigation.navigate('ToolDetail', { toolSlug: job.slug });
  };

  const openResult = (g: Generation) =>
    navigation.navigate('ToolResult', {
      result: { outputs: g.output.split('\n\n---\n\n') },
      toolSlug: tools.find((t) => t.$id === g.toolId)?.slug ?? g.toolId,
      inputs: g.input,
      fromHistory: true,
    } as any);

  const steps = [
    { label: 'Add your business', done: hasBusiness(business), go: () => navigation.navigate('BusinessProfile', { makeWith: AD_TOOL }) },
    { label: 'Make your first ad', done: mine.length > 0, go: () => openJob(JOBS[0]) },
    { label: 'Copy or share a result', done: kept > 0, go: () => (mine[0] ? openResult(mine[0]) : openJob(JOBS[0])) },
  ];
  const doneCount = steps.filter((s) => s.done).length;
  const next = steps.find((s) => !s.done);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.secondary} />}
    >
      <View style={styles.header}>
        <Text style={styles.hello} numberOfLines={1}>{name ? `Hi, ${name}` : 'Welcome'}</Text>
        <TouchableOpacity style={styles.left} onPress={() => navigation.navigate('Subscription')} accessibilityLabel="Open plans">
          <Feather name="zap" size={14} color={Colors.gold} />
          <Text style={styles.leftText}>{planLoaded ? `${leftLabel(usage)} left${isFree && !usage.trialOver ? ' today' : ''}` : '—'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.bell} onPress={() => navigation.navigate('Notifications')} accessibilityLabel="Notifications">
          <Feather name="bell" size={20} color={Colors.white} />
        </TouchableOpacity>
      </View>

      {next && (
        <View style={styles.start}>
          <View style={styles.startTop}>
            <Text style={styles.startTitle}>Get started</Text>
            <Text style={styles.startCount}>{`${doneCount} of ${steps.length}`}</Text>
          </View>
          <View style={styles.track}>
            <View style={[styles.trackDone, { width: `${Math.max(4, (doneCount / steps.length) * 100)}%` }]} />
          </View>
          {steps.map((s) => (
            <View key={s.label} style={styles.step}>
              <Feather name={s.done ? 'check-circle' : 'circle'} size={18} color={s.done ? Colors.success : Colors.textTertiary} />
              <Text style={[styles.stepText, s.done && styles.stepDone]}>{s.label}</Text>
            </View>
          ))}
          <TouchableOpacity style={styles.startButton} onPress={next.go}>
            <Text style={styles.startButtonText}>{next.label}</Text>
            <Feather name="arrow-right" size={18} color={Colors.white} />
          </TouchableOpacity>
        </View>
      )}

      <Text style={styles.section}>Create</Text>
      <View style={styles.grid}>
        {JOBS.map((job) => (
          <TouchableOpacity key={job.slug} style={styles.job} onPress={() => openJob(job)} activeOpacity={0.85}>
            <Sketch icon={job.icon} color={job.color} />
            <Text style={styles.jobName}>{job.name}</Text>
            <Text style={styles.jobNote}>{job.note}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {mine.length > 0 && (
        <>
          <Text style={styles.section}>Your latest work</Text>
          {mine.slice(0, 3).map((g) => (
            <TouchableOpacity key={g.$id} style={styles.row} onPress={() => openResult(g)}>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>{g.toolName}</Text>
                <Text style={styles.rowNote} numberOfLines={1}>{firstLine(g.output)}</Text>
              </View>
              <Feather name="chevron-right" size={20} color={Colors.textTertiary} />
            </TouchableOpacity>
          ))}
        </>
      )}

      <Text style={styles.section}>More</Text>
      <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('Main', { screen: 'Tools' } as any)}>
        <Feather name="grid" size={20} color={Colors.accentLight} />
        <View style={styles.rowText}>
          <Text style={styles.rowTitle}>All tools</Text>
          <Text style={styles.rowNote}>Ads, SEO, shop, email and reports</Text>
        </View>
        <Feather name="chevron-right" size={20} color={Colors.textTertiary} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('Main', { screen: 'Chat' } as any)}>
        <Feather name="message-circle" size={20} color={Colors.accentLight} />
        <View style={styles.rowText}>
          <Text style={styles.rowTitle}>Ask the assistant</Text>
          <Text style={styles.rowNote}>Get help with any marketing question</Text>
        </View>
        <Feather name="chevron-right" size={20} color={Colors.textTertiary} />
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  content: { paddingTop: HEADER_TOP_PADDING, paddingHorizontal: 20, paddingBottom: 110, width: '100%', maxWidth: 720, alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 20 },
  hello: { flex: 1, color: Colors.white, fontSize: 26, fontWeight: '700' },
  left: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 40, paddingHorizontal: 14, borderRadius: 20, backgroundColor: CARD },
  leftText: { color: Colors.white, fontSize: 13, fontWeight: '600' },
  bell: { width: 40, height: 40, borderRadius: 20, backgroundColor: CARD, alignItems: 'center', justifyContent: 'center' },

  start: { backgroundColor: CARD, borderRadius: 18, padding: 18, borderWidth: 1, borderColor: LINE },
  startTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  startTitle: { color: Colors.white, fontSize: 18, fontWeight: '700' },
  startCount: { color: Colors.textSecondary, fontSize: 14 },
  track: { height: 4, borderRadius: 2, backgroundColor: LINE, marginTop: 12, marginBottom: 8 },
  trackDone: { height: 4, borderRadius: 2, backgroundColor: Colors.secondaryLight },
  step: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 7 },
  stepText: { color: Colors.text, fontSize: 15 },
  stepDone: { color: Colors.textTertiary, textDecorationLine: 'line-through' },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 50,
    borderRadius: 14,
    backgroundColor: Colors.secondary,
    marginTop: 12,
  },
  startButtonText: { color: Colors.white, fontSize: 16, fontWeight: '700' },

  section: { color: Colors.white, fontSize: 18, fontWeight: '700', marginTop: 28, marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  job: { width: '48.3%', backgroundColor: CARD, borderRadius: 18, padding: 12, borderWidth: 1, borderColor: LINE },
  jobName: { color: Colors.white, fontSize: 16, fontWeight: '700', marginTop: 12 },
  jobNote: { color: Colors.textSecondary, fontSize: 13, marginTop: 2 },
  sketch: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 8, gap: 7 },
  sketchPicture: { height: 62, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  sketchLine: { height: 6, borderRadius: 3, backgroundColor: '#D5D9E3', width: '80%' },
  sketchRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sketchButton: { width: 30, height: 12, borderRadius: 4 },

  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, backgroundColor: CARD, borderRadius: 14, padding: 14, marginBottom: 10 },
  rowText: { flex: 1 },
  rowTitle: { color: Colors.white, fontSize: 15, fontWeight: '600' },
  rowNote: { color: Colors.textSecondary, fontSize: 13, marginTop: 2 },
});

export default DashboardScreen;
