import { readTable } from './mdTable';

export interface Scene {
  /** "0-2" for a video, "1" for a carousel slide. */
  label: string;
  picture: string;
  words: string;
  voice: string;
}

export interface Storyboard {
  kind: 'video' | 'slides';
  scenes: Scene[];
  /** Text around the table. Never dropped. */
  before: string;
  after: string;
}

const plain = (s: string) => s.replace(/\*\*|`/g, '').trim();

/** A table of seconds (or slides) with a picture column is a storyboard. */
export function storyboardIn(text: string): Storyboard | null {
  const lines = text.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const table = lines[i].includes('|') ? readTable(lines, i) : null;
    if (!table) continue;
    const head = table.head.map(plain);
    const find = (re: RegExp, skip: number[] = []) => head.findIndex((h, n) => re.test(h) && !skip.includes(n));
    const slide = find(/^slide\b/i);
    const label = slide >= 0 ? slide : find(/\b(seconds?|secs?|time|timing)\b/i);
    const picture = find(/^(picture|visual|shot|image|what we see|scene)\b/i, [label]);
    if (label < 0 || picture < 0 || table.rows.length < 2) {
      i = Math.max(i, table.end - 1);
      continue;
    }
    const voice = find(/\b(voice|voiceover|audio|narration|say)\b/i, [label, picture]);
    const words = head.map((_, n) => n).filter((n) => ![label, picture, voice].includes(n));
    return {
      kind: slide >= 0 ? 'slides' : 'video',
      scenes: table.rows.map((r) => ({
        label: plain(r[label]),
        picture: plain(r[picture]).replace(/^\[(.*)\]$/, '$1'),
        words: words.map((n) => plain(r[n])).filter(Boolean).join('\n'),
        voice: voice < 0 ? '' : plain(r[voice]),
      })),
      before: lines.slice(0, i).join('\n').trim(),
      after: lines.slice(table.end).join('\n').trim(),
    };
  }
  return null;
}

/** Only what is spoken, ready for a teleprompter. */
export const spokenText = (s: Storyboard): string =>
  s.scenes.map((x) => x.voice.replace(/^["“]|["”]$/g, '')).filter((v) => v && !/^(-|–|none|n\/a)$/i.test(v)).join('\n');
