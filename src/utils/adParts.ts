// Turns an ad written as "Headline: ..." lines into its parts, so the phone can
// show it as an ad. Anything that is not clearly one ad returns null and is
// shown as normal text.
export interface AdParts {
  title: string;
  primary: string;
  headline: string;
  description: string;
  button: string;
  picture: string;
  /** Other lines, such as "Assumed: ...". Never dropped. */
  rest: string;
}

const LABELS: [RegExp, keyof AdParts][] = [
  [/^(primary text|ad text|body text|ad copy)$/i, 'primary'],
  [/^headline$/i, 'headline'],
  [/^(description|link description)$/i, 'description'],
  [/^(button|cta|cta button|call to action|call to action button)$/i, 'button'],
  [/^(image|video|image\/video|image or video|image idea|visual|image or video to show|image\/video idea)$/i, 'picture'],
  [/^(angle|angle name|ad name)$/i, 'title'],
];

const plain = (s: string) => s.replace(/\*\*|__|`/g, '').replace(/^#+\s*/, '').trim();

export function adParts(text: string): AdParts | null {
  const ad: AdParts = { title: '', primary: '', headline: '', description: '', button: '', picture: '', rest: '' };
  const rest: string[] = [];
  let open: keyof AdParts | null = null;

  for (const raw of text.split('\n')) {
    const line = plain(raw.replace(/^\s*[-*•]\s+/, ''));
    if (/^\|/.test(line)) return null; // a table: not one ad
    const m = /^([A-Za-z/ ]{3,28}):\s*(.*)$/.exec(line);
    const part = m && LABELS.find(([re]) => re.test(m[1].trim()))?.[1];
    if (part && m) {
      if (ad[part]) return null; // the same label twice: several ads in one answer
      ad[part] = m[2].trim();
      open = part;
    } else if (!line) {
      if (open === 'primary' && ad.primary) ad.primary += '\n';
    } else if (/^assumed:/i.test(line)) {
      rest.push(line);
      open = null;
    } else if (open === 'primary') {
      ad.primary += `${ad.primary ? '\n' : ''}${line}`;
    } else if (!ad.title && !ad.primary && !ad.headline) {
      ad.title = line;
    } else if (!ad.headline && !ad.primary) {
      // The AI often leaves out the "Primary text" label under the title.
      ad.primary = line;
      open = 'primary';
    } else {
      rest.push(line);
    }
  }
  if (!ad.primary.trim() || !ad.headline) return null;
  ad.primary = ad.primary.replace(/\n{3,}/g, '\n\n').trim();
  ad.title = ad.title.replace(/^(ad|angle|version|option|variation)\s*\d+\s*[:.-]?\s*/i, '').replace(/^angle( name)?:\s*/i, '');
  ad.rest = rest.join('\n');
  return ad;
}
