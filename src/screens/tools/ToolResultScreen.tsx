import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
  Alert,
  Linking,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as Clipboard from 'expo-clipboard';
// In-app browser so the desktop hand-off never backgrounds the app (backgrounding
// closed the app for users on both platforms).
import * as WebBrowser from 'expo-web-browser';
import { RootStackParamList } from '../../navigation/AppNavigator';
import { useToolsStore } from '../../store/toolsStore';
import { getAppSettings } from '../../utils/appSettings';
import { useAuthStore } from '../../store/authStore';
import { askForReview } from '../../services/askForReview';
import { track } from '../../services/funnel';
import { Colors, Gradients, Spacing, BorderRadius, HEADER_TOP_PADDING } from '../../constants/theme';
import { getToolIcon } from '../../constants/toolIcons';
// Shared tool-output pieces from the tool-UI blueprint (same set as the web app).
import OutputToolbar from '../../components/tool-output/OutputToolbar';
import EmptyState from '../../components/tool-output/EmptyState';
import ResultPicture from '../../components/tool-output/ResultPicture';
import AdPreview from '../../components/tool-output/AdPreview';
import PictureMaker from '../../components/tool-output/PictureMaker';
import PostPreview from '../../components/tool-output/PostPreview';
import ResultSections from '../../components/tool-output/ResultSections';
import { adParts } from '../../utils/adParts';
import { adsIn } from '../../utils/adsIn';
import { wordsFor } from '../../utils/adPicture';
import { layoutFor, postParts } from '../../utils/resultLayout';
import { businessFrom } from '../../utils/businessProfile';


// Character threshold — outputs longer than this start collapsed for readability,
// with an inline "Show full result" toggle. Every tool renders its FULL result on
// mobile; nothing is punted to desktop. (No desktop hand-off — that route 404s.)
const LARGE_OUTPUT_THRESHOLD = 2000;

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteType = RouteProp<RootStackParamList, 'ToolResult'>;

interface GeneratedOutput {
  id: string;
  content: string;
  liked: boolean;
}

const ToolResultScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteType>();
  const { toolSlug, result, inputs: savedInputs, fromHistory } = route.params;
  const { tools, addGeneration } = useToolsStore();
  const { user } = useAuthStore();

  const tool = tools.find(t => t.slug === toolSlug);

  // Parse results from AI generation
  const [outputs, setOutputs] = useState<GeneratedOutput[]>(
    result?.outputs?.map((content: string, index: number) => ({
      id: `output-${index}`,
      content,
      liked: false,
    })) || []
  );

  const [selectedOutput, setSelectedOutput] = useState<string | null>(outputs[0]?.id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showFullContent, setShowFullContent] = useState(false);
  const [pictures, setPictures] = useState<Record<string, string>>({});
  const business = businessFrom(user?.prefs);
  const [isSaved, setIsSaved] = useState(!!fromHistory); // opened from History: already saved

  // Auto-save to history on mount
  useEffect(() => {
    const autoSave = async () => {
      if (result?.outputs?.length && user && tool && !isSaved && getAppSettings().autoSave) {
        try {
          await addGeneration({
            userId: user.$id,
            toolId: tool.$id,
            toolName: tool.name,
            input: savedInputs || {},
            output: result.outputs.join('\n\n---\n\n'),
            outputType: tool.outputType || 'text',
            createdAt: new Date().toISOString(),
            isFavorite: false,
          });
          setIsSaved(true);
        } catch {
          // Silent fail — user can manually save
        }
      }
    };
    autoSave();
  }, [result, user, tool, isSaved, addGeneration, savedInputs]);

  // Collapse only long results for readability — purely a mobile display choice.
  // The full output is always available inline via "Show full result".
  const isLargeOutput = useMemo(
    () => outputs.some(o => o.content.length > LARGE_OUTPUT_THRESHOLD),
    [outputs]
  );

  const resultKept = () => {
    track('result_copied', { tool: toolSlug });
    void askForReview();
  };

  const handleCopy = async (content: string, id: string) => {
    await Clipboard.setStringAsync(content);
    resultKept();
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleShare = async (content: string) => {
    try {
      await Share.share({
        message: content,
      });
    } catch (error) {
      console.error('Share error:', error);
    }
  };

  const handleLike = (id: string) => {
    setOutputs(prev =>
      prev.map(output =>
        output.id === id ? { ...output, liked: !output.liked } : output
      )
    );
  };

  // MOBILE_TOOLS_POLICY.md (owner decision, URL corrected 2026-07-04) mandates
  // this button opens the web app login — the same entry the marketingtool.pro
  // "Get Started" funnel uses. The SPA root "/" and the old /tools/<slug> deep
  // routes both client-render 404, so link only to the working URL.
  const DESKTOP_URL = 'https://app.marketingtool.pro/login';
  const handleViewOnDesktop = async () => {
    try {
      await WebBrowser.openBrowserAsync(DESKTOP_URL);
    } catch {
      try { await Linking.openURL(DESKTOP_URL); } catch {}
    }
  };

  const handleEmailResult = async () => {
    const allContent = outputs.map(o => o.content).join('\n\n---\n\n');
    const subject = encodeURIComponent(`${tool?.name || 'Tool'} Result - MarketingTool`);
    const body = encodeURIComponent(allContent);
    Linking.openURL(`mailto:?subject=${subject}&body=${body}`);
  };

  const handleRegenerate = () => {
    if (tool && savedInputs) {
      navigation.navigate('ToolDetail', { toolSlug: tool.slug, prefillInputs: savedInputs });
    } else {
      navigation.goBack();
    }
  };

  const handleSaveToHistory = async () => {
    if (isSaved) {
      Alert.alert('Already Saved', 'This content is already in your history.');
      return;
    }
    if (!user || !tool) return;
    try {
      await addGeneration({
        userId: user.$id,
        toolId: tool.$id,
        toolName: tool.name,
        input: savedInputs || {},
        output: outputs.map(o => o.content).join('\n\n---\n\n'),
        outputType: tool.outputType || 'text',
        createdAt: new Date().toISOString(),
        isFavorite: false,
      });
      setIsSaved(true);
      Alert.alert('Saved', 'Content saved to your history');
    } catch {
      Alert.alert('Error', 'Could not save. Please try again.');
    }
  };

  const handleExport = () => {
    Alert.alert(
      'Export Options',
      'Choose export format',
      [
        { text: 'Copy All', onPress: () => handleCopyAll() },
        { text: 'Share', onPress: () => handleShareAll() },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleCopyAll = async () => {
    const allContent = outputs.map(o => o.content).join('\n\n---\n\n');
    await Clipboard.setStringAsync(allContent);
    Alert.alert('Copied', 'All outputs copied to clipboard');
    track('result_copied', { tool: toolSlug });
  };

  const handleShareAll = async () => {
    const allContent = outputs.map(o => o.content).join('\n\n---\n\n');
    await handleShare(allContent);
  };

  return (
    <View style={styles.screenContainer}>
      {/* Header */}
      <LinearGradient colors={Gradients.dark} style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Feather name="arrow-left" size={24} color={Colors.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Results</Text>
          <TouchableOpacity onPress={handleExport} style={styles.exportButton}>
            <Feather name="download" size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>

        {tool && (
          <View style={styles.toolInfo}>
            <View style={styles.toolIcon}>
              <Image
                source={getToolIcon(tool.slug, tool.category)}
                style={{ width: 44, height: 44 }}
                resizeMode="contain"
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.toolName}>{tool.name}</Text>
              <Text style={styles.outputCount}>{outputs.length === 1 ? '1 output generated' : `${outputs.length} outputs generated`}</Text>
            </View>
          </View>
        )}
      </LinearGradient>

      {/* Output Tabs: only when there is something to choose between */}
      {outputs.length > 1 && (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsScroll}
        contentContainerStyle={styles.tabsContent}
      >
        {outputs.map((output, index) => (
          <TouchableOpacity
            key={output.id}
            style={[styles.tab, selectedOutput === output.id && styles.tabActive]}
            onPress={() => setSelectedOutput(output.id)}
          >
            <Text style={[styles.tabText, selectedOutput === output.id && styles.tabTextActive]}>
              Option {index + 1}
            </Text>
            {output.liked && (
              <Feather name="heart" size={14} color={Colors.error} />
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
      )}

      {/* Content */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {outputs.length === 0 && (
          <EmptyState
            icon="file-text"
            title="No result to show"
            description="This run did not return any output. Try generating again."
            actionLabel={tool && savedInputs ? 'Try again' : 'Go back'}
            onAction={tool && savedInputs ? handleRegenerate : () => navigation.goBack()}
          />
        )}
        {outputs.map((output) => {
          const ad = adParts(output.content);
          const post = ad ? null : postParts(output.content);
          // A plan or report with finished ads in it: each one is shown as an ad.
          const chunks = ad || post ? [] : adsIn(output.content);
          const mixed = chunks.some((c) => c.kind === 'ad');
          return (
          <View
            key={output.id}
            style={[
              styles.outputCard,
              selectedOutput === output.id && styles.outputCardSelected,
              selectedOutput !== output.id && styles.outputCardHidden,
            ]}
          >
            {/* Long results start collapsed; tap "Show full result" for the full output inline.
                Rendered as formatted rich text (MarkdownText), not raw markdown source. */}
            {ad ? (
              <AdPreview ad={ad} business={business.name} link={business.link} picture={pictures[output.id]} onCopied={resultKept} />
            ) : post ? (
              <PostPreview post={post} business={business.name} picture={pictures[output.id]} onCopied={resultKept} />
            ) : mixed ? (
              chunks.map((c, i) => {
                const key = `${output.id}-${i}`;
                return c.kind === 'text' ? (
                  <ResultSections key={key} text={c.text} layout={layoutFor(tool?.category, c.text)} onCopied={resultKept} />
                ) : (
                  <View key={key} style={{ marginBottom: Spacing.lg }}>
                    <AdPreview ad={c.ad} business={business.name} link={business.link} picture={pictures[key]} onCopied={resultKept} />
                    <PictureMaker
                      words={wordsFor(`${c.ad.headline}\n${c.ad.primary}\n${c.ad.description}`, c.ad, null)}
                      business={business.name}
                      onPhoto={(uri) => setPictures((p) => ({ ...p, [key]: uri }))}
                      onMade={resultKept}
                    />
                  </View>
                );
              })
            ) : isLargeOutput && !showFullContent ? (
              <>
                {/* MOBILE_TOOLS_POLICY.md: "Clearly state when a preview is
                    shown." The collapsed view renders maxChars={1200} of a
                    longer result, so say so in the UI. Without this line the
                    only signal was the "Show full result" button, which does
                    not tell the user the tool finished or that what they are
                    reading is partial. */}
                <View style={styles.previewNotice}>
                  <Feather name="check-circle" size={14} color={Colors.success} />
                  <Text style={styles.previewNoticeText}>
                    Tool completed. Showing a preview for readability — tap below for the full result.
                  </Text>
                </View>
                <ResultSections text={output.content} layout={layoutFor(tool?.category, output.content)} maxChars={1200} onCopied={resultKept} />
                <TouchableOpacity
                  style={styles.showMoreBtn}
                  onPress={() => setShowFullContent(true)}
                >
                  <Feather name="chevron-down" size={16} color={Colors.secondary} />
                  <Text style={styles.showMoreText}>Show full result</Text>
                </TouchableOpacity>
              </>
            ) : (
              <ResultSections text={output.content} layout={layoutFor(tool?.category, output.content)} onCopied={resultKept} />
            )}

            {!mixed && (ad || post || tool?.picture || layoutFor(tool?.category, output.content) === 'shop') && (
              <PictureMaker
                words={wordsFor(output.content, ad, post)}
                business={business.name}
                given={pictures[output.id]}
                onPhoto={(uri) => setPictures((p) => ({ ...p, [output.id]: uri }))}
                onMade={resultKept}
              />
            )}

            {tool?.picture && !fromHistory && (
              <ResultPicture
                toolSlug={tool.slug}
                text={output.content}
                onPicture={(image) => setPictures((p) => ({ ...p, [output.id]: image }))}
              />
            )}

            {/* Collapse toggle for already-expanded long results */}
            {isLargeOutput && showFullContent && (
              <TouchableOpacity
                style={styles.showMoreBtn}
                onPress={() => setShowFullContent(false)}
              >
                <Feather name="chevron-up" size={16} color={Colors.secondary} />
                <Text style={styles.showMoreText}>Collapse</Text>
              </TouchableOpacity>
            )}

            {/* Long results render FULL inline via "Show full result" above, AND
                (per MOBILE_TOOLS_POLICY.md owner decision) a "View Full on Desktop"
                button opens the working web app root. Email + Copy also give the
                complete output; nothing is truncated. */}
            {isLargeOutput && (
              <View style={styles.desktopBanner}>
                <View style={styles.desktopBannerHeader}>
                  <Feather name="check-circle" size={18} color={Colors.success} />
                  <Text style={styles.desktopBannerTitle}>Your full result is right here</Text>
                </View>
                <Text style={styles.desktopBannerText}>
                  Tap “Show full result” above to read the entire output on your phone. You can also email the full result to yourself or copy it.
                </Text>
                <View style={styles.desktopActions}>
                  <TouchableOpacity style={styles.desktopActionBtn} onPress={handleViewOnDesktop}>
                    <Feather name="external-link" size={16} color={Colors.white} />
                    <Text style={styles.desktopActionText}>View Full on Desktop</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.desktopActionBtnOutline} onPress={handleEmailResult}>
                    <Feather name="mail" size={16} color={Colors.secondary} />
                    <Text style={styles.desktopActionOutlineText}>Email Full Result</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.desktopActionBtnOutline} onPress={() => handleCopy(output.content, output.id)}>
                    <Feather name={copiedId === output.id ? 'check' : 'copy'} size={16} color={Colors.secondary} />
                    <Text style={styles.desktopActionOutlineText}>{copiedId === output.id ? 'Copied!' : 'Copy Full Result'}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* The web app is the main product; the phone is a companion, so
                EVERY tool result must offer the full workspace — not just the
                long ones. Results over LARGE_OUTPUT_THRESHOLD keep the richer
                policy-mandated "View Full on Desktop" banner above; this is the
                compact equivalent for everything shorter, which previously
                surfaced no web-app entry at all. */}
            {!isLargeOutput && (
              <TouchableOpacity style={[styles.desktopActionBtnOutline, { marginTop: Spacing.md }]} onPress={handleViewOnDesktop}>
                <Feather name="external-link" size={16} color={Colors.accentLight} />
                <Text style={styles.desktopActionOutlineText}>Open in Web App</Text>
              </TouchableOpacity>
            )}

            {/* Action Buttons — shared OutputToolbar: Copy, Export .txt, Share, Like, Save */}
            <OutputToolbar
              output={output.content}
              fileName={`${tool?.slug || toolSlug}-output`}
              onShare={() => handleShare(output.content)}
              onLike={() => handleLike(output.id)}
              liked={output.liked}
              onSave={handleSaveToHistory}
              saved={isSaved}
            />
          </View>
          );
        })}

        {/* Word Count */}
        <View style={styles.statsCard}>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Words</Text>
            <Text style={styles.statValue}>
              {outputs.find(o => o.id === selectedOutput)?.content.split(/\s+/).filter(Boolean).length || 0}
            </Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Characters</Text>
            <Text style={styles.statValue}>
              {outputs.find(o => o.id === selectedOutput)?.content.length || 0}
            </Text>
          </View>
          <View style={styles.statRow}>
            <Text style={styles.statLabel}>Reading Time</Text>
            <Text style={styles.statValue}>
              {Math.ceil((outputs.find(o => o.id === selectedOutput)?.content.split(/\s+/).filter(Boolean).length || 0) / 200)} min
            </Text>
          </View>
        </View>

        {/* Improvement Tips */}
        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>💡 Tips for Better Results</Text>
          <Text style={styles.tipText}>• Be specific with your input details</Text>
          <Text style={styles.tipText}>• Try different tones for variety</Text>
          <Text style={styles.tipText}>• Use keywords relevant to your audience</Text>
          <Text style={styles.tipText}>• Check facts, prices and promises before you post</Text>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={handleRegenerate}
        >
          <Feather name="refresh-cw" size={20} color={Colors.secondary} />
          <Text style={styles.secondaryButtonText}>Regenerate</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Main')}
        >
          <LinearGradient colors={Gradients.primary} style={styles.primaryButtonGradient}>
            <Feather name="plus" size={20} color={Colors.white} />
            <Text style={styles.primaryButtonText}>New Generation</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#0D0F1C',
  },
  header: {
    paddingTop: HEADER_TOP_PADDING,
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.white,
  },
  exportButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toolInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toolIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  toolName: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.white,
  },
  outputCount: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  tabsScroll: {
    maxHeight: 50,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tabsContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    marginRight: Spacing.sm,
    gap: 6,
  },
  tabActive: {
    backgroundColor: Colors.secondary,
  },
  tabText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  tabTextActive: {
    color: Colors.white,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: Spacing.lg,
  },
  outputCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  outputCardSelected: {
    borderWidth: 2,
    borderColor: Colors.secondary,
  },
  outputCardHidden: {
    display: 'none',
  },
  outputText: {
    fontSize: 16,
    color: Colors.white,
    lineHeight: 26,
    marginBottom: Spacing.lg,
  },
  previewNotice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    marginBottom: Spacing.sm,
  },
  previewNoticeText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: Colors.textSecondary,
  },
  showMoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.md,
    gap: 4,
  },
  showMoreText: {
    fontSize: 14,
    color: Colors.secondary,
    fontWeight: '600',
  },
  desktopBanner: {
    backgroundColor: Colors.secondary + '12',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.secondary + '30',
  },
  desktopBannerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  desktopBannerTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.secondary,
  },
  desktopBannerText: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
    marginBottom: Spacing.md,
  },
  desktopActions: {
    gap: Spacing.sm,
  },
  desktopActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.secondary,
    paddingVertical: 10,
    borderRadius: BorderRadius.sm,
    gap: 8,
    marginBottom: 6,
  },
  desktopActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
  desktopActionBtnOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.secondary + '50',
    paddingVertical: 10,
    borderRadius: BorderRadius.sm,
    gap: 8,
    marginBottom: 6,
  },
  desktopActionOutlineText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.secondary,
  },
  statsCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  statLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
  tipsCard: {
    backgroundColor: Colors.secondary + '15',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: Spacing.sm,
  },
  tipText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: Spacing.lg,
    paddingBottom: 34,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: Spacing.md,
  },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.secondary,
    gap: Spacing.sm,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.secondary,
  },
  primaryButton: {
    flex: 1,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  primaryButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: Spacing.sm,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
  },
});

export default ToolResultScreen;
