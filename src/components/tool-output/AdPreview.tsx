import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import type { AdParts } from '../../utils/adParts';
import { BorderRadius, Colors, Spacing } from '../../constants/theme';
import { copyText } from './exportOutput';

const INK = '#14161F';
const GREY = '#667085';

/** The ad as a buyer would see it in the feed, then each text to copy on its own. */
const AdPreview = ({ ad, business, link, picture, onCopied }: { ad: AdParts; business: string; link: string; picture?: string; onCopied?: () => void }) => {
  const [copied, setCopied] = useState('');
  const site = link.trim().replace(/^https?:\/\/(www\.)?/i, '').split('/')[0];

  const copy = async (label: string, text: string) => {
    await copyText(text);
    setCopied(label);
    onCopied?.();
    setTimeout(() => setCopied(''), 1500);
  };

  const fields = ([['Primary text', ad.primary], ['Headline', ad.headline], ['Description', ad.description]] as const).filter(([, v]) => v);

  return (
    <View>
      {!!ad.title && <Text style={styles.title}>{ad.title}</Text>}

      <View style={styles.ad}>
        <View style={styles.top}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{(business || 'Y').charAt(0).toUpperCase()}</Text>
          </View>
          <View>
            <Text style={styles.name}>{business || 'Your business'}</Text>
            <Text style={styles.sponsored}>Sponsored</Text>
          </View>
        </View>
        <Text style={styles.primary}>{ad.primary}</Text>
        {picture ? (
          <Image source={{ uri: picture }} style={styles.picture} contentFit="cover" accessibilityLabel="Ad picture" />
        ) : (
          <View style={[styles.picture, styles.noPicture]}>
            <Feather name="image" size={26} color={GREY} />
            <Text style={styles.idea}>{ad.picture ? `Picture idea: ${ad.picture}` : 'Add your picture here'}</Text>
          </View>
        )}
        <View style={styles.bar}>
          <View style={styles.barText}>
            {!!site && <Text style={styles.site}>{site.toUpperCase()}</Text>}
            <Text style={styles.headline}>{ad.headline}</Text>
            {!!ad.description && <Text style={styles.description}>{ad.description}</Text>}
          </View>
          {!!ad.button && (
            <View style={styles.button}>
              <Text style={styles.buttonText}>{ad.button}</Text>
            </View>
          )}
        </View>
      </View>

      {fields.map(([label, text]) => (
        <TouchableOpacity key={label} style={styles.field} onPress={() => copy(label, text)} accessibilityLabel={`Copy ${label}`}>
          <View style={styles.fieldText}>
            <Text style={styles.fieldLabel}>{`${label} · ${text.length} characters`}</Text>
            <Text style={styles.fieldValue} numberOfLines={2}>{text}</Text>
          </View>
          <Feather name={copied === label ? 'check' : 'copy'} size={18} color={copied === label ? Colors.success : Colors.accentLight} />
        </TouchableOpacity>
      ))}
      {!!ad.rest && <Text style={styles.rest}>{ad.rest}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { color: Colors.accentLight, fontSize: 13, fontWeight: '600', marginBottom: 10 },
  ad: { backgroundColor: '#FFFFFF', borderRadius: 14, overflow: 'hidden', marginBottom: Spacing.md },
  top: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.secondary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: Colors.white, fontSize: 16, fontWeight: '700' },
  name: { color: INK, fontSize: 14, fontWeight: '700' },
  sponsored: { color: GREY, fontSize: 12 },
  primary: { color: INK, fontSize: 15, lineHeight: 21, paddingHorizontal: 12, paddingBottom: 12 },
  picture: { width: '100%', aspectRatio: 1.2 },
  noPicture: { backgroundColor: '#EEF0F5', alignItems: 'center', justifyContent: 'center', padding: 24, gap: 8 },
  idea: { color: GREY, fontSize: 13, lineHeight: 18, textAlign: 'center', maxWidth: 320 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, backgroundColor: '#F7F8FA' },
  barText: { flex: 1 },
  site: { color: GREY, fontSize: 11 },
  headline: { color: INK, fontSize: 15, fontWeight: '700' },
  description: { color: GREY, fontSize: 13, marginTop: 1 },
  button: { backgroundColor: '#E1E4EB', borderRadius: 8, paddingHorizontal: 14, paddingVertical: 9 },
  buttonText: { color: INK, fontSize: 14, fontWeight: '600' },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.surfaceLight,
    borderRadius: BorderRadius.sm,
    padding: 12,
    marginBottom: 8,
  },
  fieldText: { flex: 1 },
  fieldLabel: { color: Colors.textTertiary, fontSize: 12, marginBottom: 2 },
  fieldValue: { color: Colors.text, fontSize: 14, lineHeight: 20 },
  rest: { color: Colors.textSecondary, fontSize: 13, lineHeight: 19, marginTop: 4 },
});

export default AdPreview;
