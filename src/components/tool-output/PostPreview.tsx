import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import type { PostParts } from '../../utils/resultLayout';
import { BorderRadius, Colors, Spacing } from '../../constants/theme';
import { wordsFor } from '../../utils/adPicture';
import AdDesign from './AdDesign';
import { copyText } from './exportOutput';

const INK = '#14161F';
const LINK = '#1D4ED8';

/** A caption and its hashtags, shown as the post followers will see. */
const PostPreview = ({ post, business, picture, onCopied }: { post: PostParts; business: string; picture?: string; onCopied?: () => void }) => {
  const [copied, setCopied] = useState('');
  const tags = post.tags.join(' ');

  const copy = async (label: string, text: string) => {
    await copyText(text);
    setCopied(label);
    onCopied?.();
    setTimeout(() => setCopied(''), 1500);
  };

  const buttons = ([['Copy caption', post.caption], ['Copy hashtags', tags]] as const).filter(([, v]) => v);

  return (
    <View>
      <View style={styles.post}>
        <View style={styles.top}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{(business || 'Y').charAt(0).toUpperCase()}</Text>
          </View>
          <Text style={styles.name}>{business || 'Your business'}</Text>
        </View>
        {picture ? (
          <Image source={{ uri: picture }} style={styles.picture} contentFit="cover" accessibilityLabel="Post picture" />
        ) : (
          <View style={styles.picture}>
            <AdDesign words={wordsFor(post.caption, null, post)} business={business} />
          </View>
        )}
        {!!post.caption && <Text style={styles.caption}>{post.caption.replace(/\*\*/g, '')}</Text>}
        <Text style={styles.tags}>{tags}</Text>
      </View>
      <View style={styles.row}>
        {buttons.map(([label, text]) => (
          <TouchableOpacity key={label} style={styles.button} onPress={() => copy(label, text)} accessibilityRole="button" accessibilityLabel={label}>
            <Feather name={copied === label ? 'check' : 'copy'} size={16} color={copied === label ? Colors.success : Colors.accentLight} />
            <Text style={styles.buttonText}>{copied === label ? 'Copied' : label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.note}>{`${post.caption.length} characters · ${post.tags.length} hashtags`}</Text>
      {!!post.rest && <Text style={styles.note}>{post.rest}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  post: { backgroundColor: '#FFFFFF', borderRadius: 14, overflow: 'hidden', paddingBottom: 14, marginBottom: Spacing.md },
  top: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.secondary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: Colors.white, fontSize: 16, fontWeight: '700' },
  name: { color: INK, fontSize: 14, fontWeight: '700' },
  picture: { width: '100%', aspectRatio: 1, marginBottom: 12 },
  caption: { color: INK, fontSize: 15, lineHeight: 22, paddingHorizontal: 12 },
  tags: { color: LINK, fontSize: 15, lineHeight: 22, paddingHorizontal: 12, marginTop: 10 },
  row: { flexDirection: 'row', gap: 10 },
  button: {
    flex: 1,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.surfaceLight,
    borderRadius: BorderRadius.sm,
  },
  buttonText: { color: Colors.text, fontSize: 14, fontWeight: '600' },
  note: { color: Colors.textSecondary, fontSize: 13, lineHeight: 19, marginTop: 10 },
});

export default PostPreview;
