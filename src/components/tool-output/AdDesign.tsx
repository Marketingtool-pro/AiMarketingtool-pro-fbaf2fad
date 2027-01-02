import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { PictureWords } from '../../utils/adPicture';

/** Background, big shape, small shape, price tag. White text reads on each background. */
const PALETTES = [
  ['#4C1D95', '#6D28D9', '#A78BFA', '#FFD84D'],
  ['#0B4F4A', '#0F766E', '#5EEAD4', '#FDE68A'],
  ['#8A1C3B', '#BE123C', '#FDA4AF', '#FEF08A'],
  ['#1E3A8A', '#1D4ED8', '#93C5FD', '#FDE047'],
] as const;

/** The same ad always gets the same colours. */
const paletteFor = (s: string) => PALETTES[[...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 997, 7) % PALETTES.length];

/**
 * A finished ad picture without a photo: the user's own words on a coloured
 * design. Plain views only, because gradients do not always save with ViewShot.
 */
const AdDesign = ({ words, business }: { words: PictureWords; business: string }) => {
  const [back, big, small, tag] = paletteFor(words.headline);
  const long = words.headline.length > 34;
  return (
    <View style={[StyleSheet.absoluteFill, styles.box, { backgroundColor: back }]}>
      <View style={[styles.big, { backgroundColor: big }]} />
      <View style={[styles.small, { borderColor: small }]} />
      {!!business && <Text style={styles.name} numberOfLines={1}>{business}</Text>}
      <Text style={[styles.headline, long && styles.longer]} numberOfLines={5} adjustsFontSizeToFit>{words.headline}</Text>
      <View style={styles.row}>
        {!!words.price && <View style={[styles.price, { backgroundColor: tag }]}><Text style={styles.priceText}>{words.price}</Text></View>}
        {!!words.button && <View style={styles.cta}><Text style={styles.ctaText} numberOfLines={1}>{words.button}</Text></View>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  box: { padding: 22, justifyContent: 'center', gap: 16, overflow: 'hidden' },
  big: { position: 'absolute', width: '90%', aspectRatio: 1, borderRadius: 999, right: '-35%', top: '-30%' },
  small: { position: 'absolute', width: '38%', aspectRatio: 1, borderRadius: 999, borderWidth: 14, left: '-14%', bottom: '-16%', opacity: 0.5 },
  name: { color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: '700' },
  headline: { color: '#FFFFFF', fontSize: 36, lineHeight: 41, fontWeight: '900', letterSpacing: -0.5 },
  longer: { fontSize: 29, lineHeight: 34 },
  row: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10 },
  price: { borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  priceText: { color: '#14161F', fontSize: 20, fontWeight: '800' },
  cta: { backgroundColor: '#FFFFFF', borderRadius: 999, paddingHorizontal: 18, paddingVertical: 9 },
  ctaText: { color: '#14161F', fontSize: 15, fontWeight: '800' },
});

export default AdDesign;
