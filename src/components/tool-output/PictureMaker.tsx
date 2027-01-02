import React, { useRef, useState } from 'react';
// RN's <Image>, not expo-image: a custom view does not snapshot under ViewShot.
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import * as MediaLibrary from 'expo-media-library/legacy';
import * as Sharing from 'expo-sharing';
import ViewShot from 'react-native-view-shot';
import type { PictureWords } from '../../utils/adPicture';
import { BorderRadius, Colors, Spacing } from '../../constants/theme';
import AdDesign from './AdDesign';

const INK = '#14161F';
const LOOKS = ['Photo', 'Card', 'Frame'] as const;
type Look = (typeof LOOKS)[number];
const SIZES = [
  { name: 'Post', ratio: 4 / 5, height: 1350 },
  { name: 'Square', ratio: 1, height: 1080 },
  { name: 'Story', ratio: 9 / 16, height: 1920 },
] as const;

interface Props {
  words: PictureWords;
  business: string;
  /** A picture made by AI for this result, used until the user picks a photo. */
  given?: string;
  /** Tells the preview above which photo was chosen. */
  onPhoto?: (uri: string) => void;
  onMade?: () => void;
}

/** The user's own product photo with the ad's words on it, ready to post. Made on the phone: no AI, no generation used. */
const PictureMaker = ({ words, business, given, onPhoto, onMade }: Props) => {
  const shot = useRef<React.ComponentRef<typeof ViewShot>>(null);
  const [own, setOwn] = useState('');
  const photo = own || given || '';
  const [design, setDesign] = useState(false);
  const [look, setLook] = useState<Look>('Photo');
  const [size, setSize] = useState<(typeof SIZES)[number]>(SIZES[0]);
  const [text, setText] = useState(words);
  const [busy, setBusy] = useState(false);

  const pick = async () => {
    try {
      const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.9 });
      const asset = res.canceled ? null : res.assets[0];
      if (!asset) return;
      setBusy(true);
      // A full phone photo is far bigger than the 1080 px picture that is saved.
      const wide = asset.width >= asset.height;
      let uri = asset.uri;
      if (Math.max(asset.width, asset.height) > 2048) {
        const image = await ImageManipulator.manipulate(uri).resize(wide ? { width: 2048 } : { height: 2048 }).renderAsync();
        uri = (await image.saveAsync({ format: SaveFormat.JPEG, compress: 0.9 })).uri;
      }
      setOwn(uri);
      onPhoto?.(uri);
    } catch {
      Alert.alert('Photo not added', 'Please try another photo.');
    } finally {
      setBusy(false);
    }
  };

  const finish = async (how: 'save' | 'share') => {
    setBusy(true);
    try {
      const uri = await shot.current?.capture?.();
      if (!uri) throw new Error('no picture');
      if (how === 'share') {
        await Sharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle: 'Share your ad' });
      } else {
        const { status } = await MediaLibrary.requestPermissionsAsync(true);
        if (status !== 'granted') {
          Alert.alert('Not saved', 'Allow saving photos in your phone settings, or use Share.');
          return;
        }
        await MediaLibrary.saveToLibraryAsync(uri);
        Alert.alert('Saved', 'Your picture is in your photos.');
      }
      onMade?.();
    } catch {
      Alert.alert('Picture not ready', 'Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (!photo && !design) {
    return (
      <View style={styles.pair}>
      <TouchableOpacity style={[styles.main, styles.start, styles.half]} onPress={pick} disabled={busy} accessibilityRole="button">
        {busy ? <ActivityIndicator color={Colors.white} /> : <Feather name="camera" size={18} color={Colors.white} />}
        <Text style={styles.mainText}>Use my photo</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.main, styles.start, styles.half, styles.plain]} onPress={() => setDesign(true)} accessibilityRole="button">
        <Feather name="download" size={18} color={Colors.white} />
        <Text style={styles.mainText}>Save design</Text>
      </TouchableOpacity>
      </View>
    );
  }

  const story = size.name === 'Story';
  const button = !!text.button && <View style={styles.cta}><Text style={styles.ctaText} numberOfLines={1}>{text.button}</Text></View>;
  const price = !!text.price && <View style={styles.price}><Text style={styles.priceText}>{text.price}</Text></View>;
  const name = !!business && <Text style={[styles.name, look !== 'Photo' && styles.nameDark]} numberOfLines={1}>{business}</Text>;

  return (
    <View style={styles.box}>
      <ViewShot ref={shot} options={{ format: 'png', quality: 1, width: 1080, height: size.height }} style={[styles.canvas, { aspectRatio: size.ratio }]}>
        {!photo ? (
          <AdDesign words={text} business={business} />
        ) : look === 'Photo' ? (
          <>
            <Image source={{ uri: photo }} style={StyleSheet.absoluteFill} resizeMode="cover" />
            {/* Above and below the words stay clear of a story's own buttons. */}
            <View style={[styles.over, story && styles.storyPad]}>
              {name}
              {!!text.headline && <Text style={styles.headline}>{text.headline}</Text>}
              <View style={styles.line}>{price}{button}</View>
            </View>
          </>
        ) : (
          <View style={[styles.paper, look === 'Frame' && styles.frame, story && styles.storyPaper]}>
            {look === 'Frame' && <Text style={[styles.headline, styles.dark, styles.top]}>{text.headline}</Text>}
            <Image source={{ uri: photo }} style={[styles.photo, look === 'Frame' && styles.rounded]} resizeMode="cover" />
            <View style={styles.under}>
              {name}
              {look === 'Card' && <Text style={[styles.headline, styles.dark]}>{text.headline}</Text>}
              <View style={styles.line}>{price}{button}</View>
            </View>
          </View>
        )}
      </ViewShot>

      {!!photo && (
        <View style={styles.chips}>
          {LOOKS.map((l) => <Chip key={l} label={l} on={l === look} onPress={() => setLook(l)} />)}
        </View>
      )}
      <View style={styles.chips}>
        {SIZES.map((s) => <Chip key={s.name} label={s.name} on={s.name === size.name} onPress={() => setSize(s)} />)}
      </View>

      <TextInput style={styles.input} value={text.headline} onChangeText={(headline) => setText((t) => ({ ...t, headline }))} placeholder="Headline" placeholderTextColor={Colors.textTertiary} accessibilityLabel="Headline" maxLength={80} multiline />
      <View style={styles.pair}>
        <TextInput style={[styles.input, styles.half]} value={text.price} onChangeText={(price) => setText((t) => ({ ...t, price }))} placeholder="Price" placeholderTextColor={Colors.textTertiary} accessibilityLabel="Price" maxLength={16} />
        <TextInput style={[styles.input, styles.half]} value={text.button} onChangeText={(b) => setText((t) => ({ ...t, button: b }))} placeholder="Button" placeholderTextColor={Colors.textTertiary} accessibilityLabel="Button text" maxLength={24} />
      </View>

      <View style={styles.pair}>
        <TouchableOpacity style={[styles.main, styles.half]} onPress={() => finish('share')} disabled={busy} accessibilityRole="button">
          <Feather name="share-2" size={18} color={Colors.white} />
          <Text style={styles.mainText}>Share</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.main, styles.half, styles.plain]} onPress={() => finish('save')} disabled={busy} accessibilityRole="button">
          <Feather name="download" size={18} color={Colors.white} />
          <Text style={styles.mainText}>Save</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.change} onPress={pick} disabled={busy} accessibilityRole="button">
        <Text style={styles.changeText}>{own ? 'Use another photo' : 'Use my own photo'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const Chip = ({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) => (
  <TouchableOpacity style={[styles.chip, on && styles.chipOn]} onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: on }}>
    <Text style={[styles.chipText, on && styles.chipTextOn]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  box: { marginTop: Spacing.md, gap: 10 },
  canvas: { width: '100%', backgroundColor: INK, overflow: 'hidden' },
  over: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 18, paddingTop: 22, gap: 8, backgroundColor: 'rgba(10,11,20,0.62)' },
  storyPad: { bottom: '14%' },
  paper: { flex: 1, backgroundColor: '#FFFFFF' },
  storyPaper: { paddingVertical: '20%' },
  frame: { backgroundColor: '#F3EEFF', paddingHorizontal: 16, paddingTop: 16 },
  photo: { flex: 1, width: '100%' },
  rounded: { borderRadius: 16 },
  top: { textAlign: 'center', marginBottom: 12 },
  under: { padding: 16, gap: 8 },
  name: { color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: '600' },
  nameDark: { color: '#5B5F73' },
  headline: { color: '#FFFFFF', fontSize: 25, lineHeight: 30, fontWeight: '800' },
  dark: { color: INK },
  line: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10 },
  price: { backgroundColor: '#FFD84D', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  priceText: { color: INK, fontSize: 19, fontWeight: '800' },
  cta: { backgroundColor: Colors.secondary, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 8 },
  ctaText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  chips: { flexDirection: 'row', gap: 8 },
  chip: { flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: BorderRadius.sm, backgroundColor: Colors.surfaceLight },
  chipOn: { backgroundColor: Colors.secondary },
  chipText: { color: Colors.textSecondary, fontSize: 14, fontWeight: '600' },
  chipTextOn: { color: Colors.white },
  input: { minHeight: 48, backgroundColor: Colors.surfaceLight, borderRadius: BorderRadius.sm, paddingHorizontal: 14, paddingVertical: 12, color: Colors.text, fontSize: 15 },
  pair: { flexDirection: 'row', gap: 10 },
  half: { flex: 1, minWidth: 0 },
  main: { minHeight: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: Colors.secondary, borderRadius: BorderRadius.sm },
  start: { marginTop: Spacing.md },
  plain: { backgroundColor: 'transparent', borderWidth: 1, borderColor: Colors.secondary },
  mainText: { color: Colors.white, fontSize: 15, fontWeight: '700' },
  change: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  changeText: { color: Colors.accentLight, fontSize: 14 },
});

export default PictureMaker;
