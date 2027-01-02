// Small, exact repairs that need no second AI run.

/** Parts that are easy to recognise by their label, and that the AI tends to drop. */
const PARTS: [RegExp, string, RegExp][] = [
  [/\bsubject\b/i, 'Subject', /\bsubject\b/i],
  [/\bfollow-up (?:under|for)\b/i, 'Follow-up', /\bfollow[- ]?up\b/i],
  [/\bprimary text\b/i, 'Primary text', /\bprimary text\b/i],
  [/\bheadlines?\b/i, 'Headline', /\bheadlines?\b/i],
  [/(?:^|[,;:] |and )button\b/i, 'Button', /\b(?:button|cta|call to action)\b/i],
  [/\bcaption\b/i, 'Caption', /\bcaption\b|#\w+/i],
  [/\bhashtags\b/i, 'Hashtags', /#\w+/],
  [/\bcharacter count\b/i, 'Character count', /\bcharacters?\b/i],
  [/\b(?:image|visual|picture) idea\b/i, 'Image idea', /\b(?:image|visual|picture|video)\b/i],
];

export function missingParts(answer: string, deliverable: string): string[] {
  return PARTS.filter(([asked, , there]) => asked.test(deliverable) && !there.test(answer)).map(([, name]) => name);
}

/** "Assumed: all metrics are accurate." says nothing. Kept only when it names something chosen. */
const EMPTY_ASSUMPTION = /\b(accurate|correct|consistent|consistently|representative|remains?|maintain(?:s|ed)?|continues?|stable|similar|relevant|based on (?:the )?(?:provided|available|given|input|past)|comparable|unchanged|no (?:other|additional|further)|necessary|appropriately|effectively)\b/i;

const length = (s: string) => [...s.replace(/\*\*|__|`/g, '').replace(/^\s*(?:[-*•]|\d+[.)])\s+/, '').replace(/^["“]|["”]$/g, '').trim()].length;

/** The AI cannot count letters, so every count it wrote is counted again. */
function recount(text: string): string {
  const lines = text.split('\n');
  let column = -1;
  return lines
    .map((line, i) => {
      if (/^\s*\|/.test(line)) {
        const cells = line.split('|');
        const at = cells.findIndex((c) => /^\W*(?:character|char\.?)s?(?: count)?\W*$/i.test(c));
        if (at > 1) column = at;
        else if (column > 1 && /^\s*\d+\s*$/.test(cells[column] ?? '')) {
          cells[column] = ` ${length(cells[column - 1])} `;
          return cells.join('|');
        }
        return line;
      }
      column = -1;
      const own = /^(.*\S)(\s*\*{0,2}\()(\d+)( (?:characters?|chars?))(?=[),])/i.exec(line);
      if (own && length(own[1]) > 5) return line.replace(own[0], `${own[1]}${own[2]}${length(own[1])}${own[4]}`);
      const before = [...lines.slice(0, i)].reverse().find((l) => l.trim());
      if (before && /^\W*(?:character count\W*|\()\d+/i.test(line)) return line.replace(/\d+/, String(length(before.replace(/^\W*[A-Za-z ]{2,25}:\W*(?=\S)/, ''))));
      return line;
    })
    .join('\n');
}

/** **Headline:** "Fits you" becomes **Headline:** Fits you. The user copies the line, not the quotes. */
const unquote = (line: string) => line.replace(/^(\W*(?:primary text|headline|description|button|subject(?: line)?|caption|body|image idea)\b[^:\n]{0,12}:(?:\*\*)?\s*)["“]([^"“”]+)["”](\s*)$/i, '$1$2$3');

export function tidyAnswer(text: string): string {
  const kept = text.split('\n').filter((l) => {
    const m = /^\W*assumed\W+(.*)$/i.exec(l.trim());
    return !m || !(EMPTY_ASSUMPTION.test(m[1]) && !/[$€£]\s?\d|\d+\s?%/.test(m[1]));
  });
  // "DECISION:" is a label for the AI (rowFacts.ts), not for the user.
  return recount(kept.map(unquote).join('\n').replace(/(?:\*\*)?\bDECISION:(?:\*\*)?[ \t]*/g, '')).trim();
}
