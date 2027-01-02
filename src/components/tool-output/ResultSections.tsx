import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { previewOf, readingFacts, sectionsOf, tasksOf, withOpeningTitle, type ResultLayout, type Section } from '../../utils/resultLayout';
import { BorderRadius, Colors, Spacing } from '../../constants/theme';
import MarkdownText from '../MarkdownText';
import { storyboardIn } from '../../utils/storyboard';
import { copyText } from './exportOutput';
import Storyboard from './Storyboard';

interface Props {
  text: string;
  layout: ResultLayout;
  /** Short view: about this many characters. */
  maxChars?: number;
  onCopied?: () => void;
}

/**
 * Reports, documents and shop texts: one block per part of the answer, each with
 * its own copy button. A report opens with its result and has boxes to tick; a
 * document says how long it is; a shop text counts the characters per field.
 */
const ResultSections = ({ text, layout, maxChars, onCopied }: Props) => {
  const [copied, setCopied] = useState(-1);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const parts = sectionsOf(text);
  const all = layout === 'report' ? parts : withOpeningTitle(parts);
  const shown = maxChars ? previewOf(all, maxChars) : all;
  const facts = readingFacts(text);

  // Copies the whole part, also while the short view shows only its start.
  const copy = async (index: number, section: Section) => {
    await copyText(section.body || section.title);
    setCopied(index);
    onCopied?.();
    setTimeout(() => setCopied(-1), 1500);
  };

  return (
    <View>
      {layout === 'document' && facts.words > 120 && !storyboardIn(text) && (
        <Text style={styles.facts}>{`${facts.words} words · ${facts.minutes} min read`}</Text>
      )}
      {shown.map((s, i) => {
        // The line a report opens with is its answer: show it first and bigger.
        const verdict = layout === 'report' && i === 0 && all.length > 1 && !!s.body && s.body.length < 320 && !/^\s*\|/m.test(s.body);
        const board = storyboardIn(s.body);
        const tasks = layout === 'report' ? tasksOf(s) : null;
        return (
          <View key={i} style={[all.length > 1 && styles.section, verdict && styles.verdict]}>
            {all.length > 1 && (!!s.title || verdict) && (
              <View style={styles.head}>
                <Text style={styles.title} accessibilityRole="header">{s.title || 'In short'}</Text>
                {!!s.body && (
                  <TouchableOpacity style={styles.copy} onPress={() => copy(i, all[i])} accessibilityRole="button" accessibilityLabel={`Copy ${s.title || 'this part'}`}>
                    <Feather name={copied === i ? 'check' : 'copy'} size={17} color={copied === i ? Colors.success : Colors.accentLight} />
                  </TouchableOpacity>
                )}
              </View>
            )}
            {all.length === 1 && !!s.title && <Text style={[styles.title, styles.onlyTitle]}>{s.title}</Text>}
            {tasks ? (
              tasks.map((task, t) => {
                const key = `${i}-${t}`;
                return (
                  <TouchableOpacity
                    key={key}
                    style={styles.task}
                    onPress={() => setDone((d) => ({ ...d, [key]: !d[key] }))}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: !!done[key] }}
                  >
                    <Feather name={done[key] ? 'check-square' : 'square'} size={20} color={done[key] ? Colors.success : Colors.accentLight} />
                    <View style={[styles.taskText, done[key] && styles.taskDone]}>
                      <MarkdownText content={task} />
                    </View>
                  </TouchableOpacity>
                );
              })
            ) : board ? (
              <>
                {!!board.before && <MarkdownText content={board.before} />}
                <Storyboard board={board} onCopied={onCopied} />
                {!!board.after && <MarkdownText content={board.after} />}
              </>
            ) : s.body ? (
              <MarkdownText content={s.body} textStyle={verdict ? styles.verdictText : undefined} />
            ) : null}
            {layout === 'shop' && all.length > 1 && !!s.title && !!s.body && !/^\s*[|\-*\d]/m.test(s.body) && (
              <Text style={styles.count}>{`${all[i].body.length} characters`}</Text>
            )}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  facts: { color: Colors.textSecondary, fontSize: 13, marginBottom: 10 },
  section: { backgroundColor: Colors.surfaceLight, borderRadius: BorderRadius.md, padding: 14, marginBottom: 10 },
  verdict: { backgroundColor: Colors.secondary + '26' },
  verdictText: { fontSize: 17, lineHeight: 25, color: Colors.white },
  head: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 2 },
  title: { flex: 1, color: Colors.white, fontSize: 16, lineHeight: 22, fontWeight: '700' },
  onlyTitle: { flex: 0, marginBottom: Spacing.sm },
  copy: { width: 44, height: 44, marginRight: -8, alignItems: 'center', justifyContent: 'center' },
  task: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, minHeight: 44, paddingVertical: 8 },
  taskText: { flex: 1 },
  taskDone: { opacity: 0.5 },
  count: { color: Colors.textTertiary, fontSize: 12, marginTop: 6 },
});

export default ResultSections;
