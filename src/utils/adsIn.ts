import { adParts, type AdParts } from './adParts';

export type Chunk = { kind: 'text'; text: string } | { kind: 'ad'; ad: AdParts };

const LABEL = /^\W*(primary text|headline|description|button|cta|call to action|image(?: idea)?|visual(?: idea)?|picture(?: idea)?|video(?: idea)?|body|ad text)\b[^:|\n]{0,12}:\s*(.*)$/i;
const bare = (l: string) => l.replace(/\*\*|__|`/g, '').replace(/^\s*(?:[-*•]|\d+[.)])\s+/, '').trim();
const kind = (l: string): string | null => {
  const m = LABEL.exec(bare(l));
  if (!m || !m[2].trim()) return null;
  const k = m[1].toLowerCase();
  if (/^(button|cta|call)/.test(k)) return 'button';
  if (/^(image|visual|picture|video)/.test(k)) return 'picture';
  return /^(primary|body|ad text)/.test(k) ? 'primary' : k;
};
/** "Ad 1:", "### Variant 2", "**New Ad A:**": the name of the ad below it. */
const isName = (l: string) => /^(?:#+\s*)?[^.|]{2,70}:?$/.test(bare(l)) && !kind(l) && (/^\s*#/.test(l) || /\*\*/.test(l) || /:\s*$/.test(bare(l)));

/**
 * Plans and reports often hold finished ads between their tables. This cuts them
 * out, in order, so each one can be shown as an ad. No line is ever dropped.
 */
export function adsIn(text: string): Chunk[] {
  const lines = text.split('\n');
  const out: Chunk[] = [];
  let plain: string[] = [];
  const flush = () => {
    const t = plain.join('\n').trim();
    if (t && !/^[-*_\s]+$/.test(t)) out.push({ kind: 'text', text: t });
    plain = [];
  };
  for (let i = 0; i < lines.length; i++) {
    if (!kind(lines[i])) {
      plain.push(lines[i]);
      continue;
    }
    // Labelled lines that belong together: blank lines may stand between them.
    const seen = new Set<string>();
    const block: string[] = [];
    let end = i;
    for (let j = i; j < lines.length; j++) {
      const k = kind(lines[j]);
      if (!lines[j].trim()) continue;
      if (!k || seen.has(k)) break;
      seen.add(k);
      block.push(bare(lines[j]).replace(/^(?:visual|picture|video)(?: idea)?/i, 'Image idea').replace(/^(headline|description)[^:]{1,12}:/i, '$1:'));
      end = j;
    }
    const whole = seen.has('headline') && (seen.has('primary') || seen.has('description')) && (seen.has('button') || seen.has('picture'));
    const at = block.findIndex((l) => /^description:/i.test(l));
    // A search ad has no primary text: its description is what people read.
    const source = seen.has('primary') ? block : block.map((l, n) => (n === at ? l.replace(/^description/i, 'Primary text') : l));
    const ad = whole ? adParts(source.join('\n')) : null;
    if (!ad) {
      plain.push(...lines.slice(i, end + 1));
      i = end;
      continue;
    }
    let last = plain.length - 1;
    while (last >= 0 && !plain[last].trim()) last--;
    if (last >= 0 && isName(plain[last])) {
      ad.title = bare(plain[last]).replace(/^#+\s*/, '').replace(/:\s*$/, '');
      plain = plain.slice(0, last);
    }
    flush();
    out.push({ kind: 'ad', ad });
    i = end;
  }
  flush();
  return out;
}
