import { adParts } from './adParts';
import { isTableLine } from './mdTable';

// The five result layouts of the tool-UI blueprint (docs/wiki/Home.md), chosen
// by what the tool is for AND by what the answer really is: a Google Ads tool
// can return an ad or an audit, and they must not look the same.
export type ResultLayout = 'ad' | 'post' | 'document' | 'report' | 'shop';

const BY_CATEGORY: [RegExp, ResultLayout][] = [
  [/^(shopify-products)$/, 'shop'],
  [/seo|analytics|automation|ai-agents|-ads$/, 'report'],
];

export interface Section {
  title: string;
  body: string;
}

export interface PostParts {
  caption: string;
  tags: string[];
  /** Lines after the hashtags, such as "Popularity was not checked." */
  rest: string;
}

/** "## Title", "**Title**" or "**Title:**" alone on its line. */
function headingOf(line: string): string | null {
  const s = line.trim();
  const m = /^#{1,6}\s+(.+?)\s*#*$/.exec(s) ?? /^\*\*([^*]{2,80})\*\*:?$/.exec(s);
  if (!m) return null;
  const title = m[1].replace(/\*\*|`/g, '').replace(/:\s*$/, '').trim();
  return title || null;
}

/** Cuts an answer at its headings. Text is only moved, never dropped. */
export function sectionsOf(text: string): Section[] {
  const out: Section[] = [];
  let title = '';
  let body: string[] = [];
  let code = false;
  const close = () => {
    const b = body.join('\n').trim();
    if (title || b) out.push({ title, body: b });
    body = [];
  };
  const lines = text.split('\n');
  lines.forEach((line, i) => {
    if (/^\s*```/.test(line)) code = !code;
    const heading = code ? null : headingOf(line);
    // "**Verdict:** Worn out" as a paragraph of its own is a part with a title.
    const label = code || lines[i - 1]?.trim() || lines[i + 1]?.trim() ? null : /^\*\*([^*]{2,40}):\*\*\s+(\S.*)$/.exec(line.trim());
    if (label) {
      close();
      title = label[1].trim();
      body = [label[2]];
      close();
      title = '';
    } else if (heading) {
      close();
      title = heading;
    } else if (code || !/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) {
      body.push(line);
    }
  });
  close();
  // A title with nothing under it (the answer's own title) joins the next part.
  return out.reduceRight<Section[]>((list, s) => {
    const next = list[0];
    if (!s.body && next && !next.title) return [{ title: s.title, body: next.body }, ...list.slice(1)];
    return [s, ...list];
  }, []);
}

/** One social post: its words, then a block of hashtags. Anything else is null. */
export function postParts(text: string): PostParts | null {
  if (text.length > 2600) return null;
  const lines = text.replace(/\*\*hashtags:?\*\*:?/gi, '').split('\n');
  if (lines.some((l) => isTableLine(l) || headingOf(l) || /^\s*\d+[.)]\s/.test(l))) return null;
  const tagLine = (l: string) => /^(\s*#[\p{L}\p{N}_]+[\s,]*)+$/u.test(l);
  const first = lines.findIndex(tagLine);
  if (first < 0) return null;
  let last = first;
  while (last + 1 < lines.length && (tagLine(lines[last + 1]) || !lines[last + 1].trim())) last++;
  if (lines.slice(last + 1).some(tagLine)) return null; // several posts in one answer
  const tags = lines.slice(first, last + 1).join(' ').match(/#[\p{L}\p{N}_]+/gu) ?? [];
  if (tags.length < 2) return null;
  return {
    caption: lines.slice(0, first).map((l) => l.trimEnd()).join('\n').trim(),
    tags,
    rest: lines.slice(last + 1).join('\n').trim(),
  };
}

export function layoutFor(category: string | undefined, text: string): ResultLayout {
  if (adParts(text)) return 'ad';
  if (postParts(text)) return 'post';
  const own = BY_CATEGORY.find(([re]) => re.test(category ?? ''))?.[1];
  // Numbers in a table are a report, in the shop too (a cart or sales analysis).
  if (own && text.split('\n').some(isTableLine)) return 'report';
  return own === 'shop' ? 'shop' : 'document';
}

const TO_DO = /\b(to do|do (today|first|now|next)|fix(es)?|steps?|actions?|next|today|checklist|check before|tests?|set(ting)? up|priorit(y|ies)|recommendations?|order to)\b/i;

/** The jobs in a "what to do" section, so the phone can show boxes to tick. */
export function tasksOf(section: Section): string[] | null {
  if (!TO_DO.test(section.title)) return null;
  const lines = section.body.split('\n').filter((l) => l.trim());
  const items = lines.map((l) => /^(?:\d+[.)]|[-*•])\s+(.+)$/.exec(l)?.[1].trim());
  // Every line must be a job: a list with notes between stays normal text.
  return items.length > 1 && items.every(Boolean) ? (items as string[]) : null;
}

export function readingFacts(text: string): { words: number; minutes: number } {
  const words = text.replace(/[#*|`_-]+/g, ' ').split(/\s+/).filter(Boolean).length;
  return { words, minutes: Math.max(1, Math.round(words / 220)) };
}

/** The short view: whole parts while they fit, then the start of the next one. */
export function previewOf(sections: Section[], maxChars: number): Section[] {
  const out: Section[] = [];
  let left = maxChars;
  for (const s of sections) {
    if (left < 120 && out.length) break;
    const body = s.body.length > left ? `${s.body.slice(0, Math.max(left, 120)).replace(/\s+\S*$/, '')}…` : s.body;
    out.push({ title: s.title, body });
    left -= s.title.length + s.body.length;
  }
  return out;
}

/** A text often opens with its name or title on a line of its own. A greeting is not one. */
export function withOpeningTitle(sections: Section[]): Section[] {
  const [first, ...rest] = sections;
  const m = first && !first.title ? /^(?!(?:hi|hello|hey|dear)\b)([^\n*#|:]{3,70}[^\n*#|.!?:,])\n+(\S[\s\S]*)$/i.exec(first.body) : null;
  return m ? [{ title: m[1].trim(), body: m[2] }, ...rest] : sections;
}
