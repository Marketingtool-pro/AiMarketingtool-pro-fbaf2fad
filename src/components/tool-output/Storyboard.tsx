import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { spokenText, type Storyboard as Board } from '../../utils/storyboard';
import { BorderRadius, Colors } from '../../constants/theme';
import { copyText } from './exportOutput';

/** Scenes as phone screens to swipe through: what to film, show and say. */
const Storyboard = ({ board, onCopied }: { board: Board; onCopied?: () => void }) => {
  const [copied, setCopied] = useState(false);
  const voice = spokenText(board);
  const video = board.kind === 'video';

  const copy = async () => {
    await copyText(voice);
    setCopied(true);
    onCopied?.();
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <View style={styles.box}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {board.scenes.map((s, i) => (
          <View key={i} style={styles.scene}>
            <View style={[styles.frame, !video && styles.square]}>
              <View style={styles.label}>
                <Text style={styles.labelText}>{video ? `${s.label.replace(/\s*(seconds?|secs?|s)$/i, '')} sec` : `Slide ${s.label.replace(/^slide\s*/i, '')}`}</Text>
              </View>
              <View style={styles.film}>
                <Feather name={video ? 'video' : 'image'} size={18} color={Colors.accentLight} />
                <Text style={styles.picture}>{s.picture}</Text>
              </View>
              {s.words.split('\n').filter(Boolean).map((w, n) => (
                <Text key={n} style={n ? styles.small : styles.words}>{w}</Text>
              ))}
            </View>
            {!!s.voice && (
              <View style={styles.voice}>
                <Feather name="mic" size={14} color={Colors.textSecondary} />
                <Text style={styles.voiceText}>{s.voice}</Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
      {!!voice && (
        <TouchableOpacity style={styles.button} onPress={copy} accessibilityRole="button" accessibilityLabel="Copy the words to say">
          <Feather name={copied ? 'check' : 'copy'} size={16} color={copied ? Colors.success : Colors.accentLight} />
          <Text style={styles.buttonText}>{copied ? 'Copied' : 'Copy the words to say'}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  box: { marginVertical: 10 },
  row: { gap: 12, paddingRight: 12 },
  scene: { width: 190 },
  frame: { width: 190, minHeight: 320, borderRadius: 18, borderWidth: 2, borderColor: Colors.border, backgroundColor: '#1B1D2E', padding: 12, justifyContent: 'space-between', gap: 12 },
  square: { minHeight: 240 },
  label: { alignSelf: 'flex-start', backgroundColor: Colors.secondary, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  labelText: { color: Colors.white, fontSize: 12, fontWeight: '700' },
  film: { gap: 6 },
  picture: { color: Colors.textSecondary, fontSize: 13, lineHeight: 18 },
  words: { color: Colors.white, fontSize: 17, lineHeight: 22, fontWeight: '800', textAlign: 'center' },
  small: { color: Colors.text, fontSize: 14, lineHeight: 19, textAlign: 'center' },
  voice: { flexDirection: 'row', gap: 6, marginTop: 8 },
  voiceText: { flex: 1, color: Colors.text, fontSize: 13, lineHeight: 18 },
  button: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: Colors.surface, borderRadius: BorderRadius.sm, marginTop: 12 },
  buttonText: { color: Colors.text, fontSize: 14, fontWeight: '600' },
});

export default Storyboard;
