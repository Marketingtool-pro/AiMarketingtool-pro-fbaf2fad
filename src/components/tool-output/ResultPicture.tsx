import React, { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { GeneratedImage, imageService } from '../../services/imageService';
import { picturePrompt } from '../../services/toolPrompt';
import { useAuthStore } from '../../store/authStore';
import { useUsage } from '../../store/useUsage';
import { businessText } from '../../utils/businessText';
import { businessFrom } from '../../utils/businessProfile';
import { BorderRadius, Colors, Spacing } from '../../constants/theme';

/** Makes a picture to go with an ad or post. One picture uses one generation. */
const ResultPicture = ({ toolSlug, text, onPicture }: { toolSlug: string; text: string; onPicture?: (image: string) => void }) => {
  const { user, incrementGenerationsUsed } = useAuthStore();
  const usage = useUsage();
  const [picture, setPicture] = useState<GeneratedImage | null>(null);
  const [busy, setBusy] = useState(false);

  const create = async () => {
    if (!usage.unlimited && usage.left === 0) {
      Alert.alert('No generations left', 'Open My Plan to see when you get more, or to add some now.');
      return;
    }
    setBusy(true);
    try {
      const made = await imageService.generateImage({
        prompt: picturePrompt(text, businessText(businessFrom(user?.prefs))),
        toolSlug,
        platform: /story/.test(toolSlug) ? 'instagram-story' : 'instagram-post',
      });
      setPicture(made);
      onPicture?.(made.image);
      await incrementGenerationsUsed();
    } catch (e: any) {
      Alert.alert('No picture was made', e?.message || 'Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const share = () =>
    picture && imageService.share(picture.image).catch((e) => Alert.alert('Could not share', e?.message || 'Please try again.'));

  return (
    <View style={styles.box}>
      {picture && !onPicture && <Image source={{ uri: picture.image }} style={styles.picture} contentFit="contain" accessibilityLabel="Created picture" />}
      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={create} disabled={busy}>
          {busy ? <ActivityIndicator color={Colors.white} /> : <Feather name="image" size={16} color={Colors.white} />}
          <Text style={styles.buttonText}>{busy ? 'Creating picture...' : picture ? 'Create another' : 'Create picture'}</Text>
        </TouchableOpacity>
        {picture && (
          <TouchableOpacity style={[styles.button, styles.outline]} onPress={share}>
            <Feather name="share-2" size={16} color={Colors.white} />
            <Text style={styles.buttonText}>Share</Text>
          </TouchableOpacity>
        )}
      </View>
      <Text style={styles.note}>Uses 1 generation. Check that it matches your real product.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  box: { marginTop: Spacing.md },
  picture: { width: '100%', aspectRatio: 1, borderRadius: BorderRadius.sm, marginBottom: Spacing.sm },
  row: { flexDirection: 'row', gap: 10 },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.secondary,
    borderRadius: BorderRadius.sm,
    paddingVertical: 12,
  },
  outline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: Colors.secondary },
  buttonText: { color: Colors.white, fontSize: 14, fontWeight: '600' },
  note: { color: Colors.textTertiary, fontSize: 12, marginTop: 6 },
});

export default ResultPicture;
