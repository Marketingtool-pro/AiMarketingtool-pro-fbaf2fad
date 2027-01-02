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
  [/^(primary text|ad text|body text|body|text|ad copy|introductory text|intro text|caption)$/i, 'primary'],
  [/^headline$/i, 'headline'],
  [/^(description|link description)$/i, 'description'],
  [/^(button|cta|cta button|call to action|call to action button)$/i, 'button'],
  [/^(image|video|image\/video|image or video|image idea|visual|image or video to show|image\/video idea|visual idea|picture|picture idea|scene|scene\/frames)$/i, 'picture'],
  [/^(angle|angle name|ad name)$/i, 'title'],
];

const plain = (s: string) => s.replace(/\*\*|__|`/g, '').replace(/^#+\s*/, '').trim();

/** A title is short and is not a sentence; "Ad Version 2:" alone says nothing. */
const asTitle = (s: string) =>
  s.replace(/^(ad |angle |concept )?(ad|angle|version|option|variation|concept)\s*\d+\s*[:.-]?\s*/i, '').replace(/^angle( name)?:\s*/i, '');

export function adParts(text: string): AdParts | null {
  const ad: AdParts = { title: '', primary: '', headline: '', description: '', button: '', picture: '', rest: '' };
  const before: string[] = []; // lines without a label, above the first label
  const rest: string[] = [];
  let open: keyof AdParts | null = null;
  let labelled = false;

  for (const raw of text.split('\n')) {
    const line = plain(raw.replace(/^\s*[-*•]\s+/, ''));
    if (/^\|/.test(line)) return null; // a table: not one ad
    const m = /^([A-Za-z/ ]{3,28}):\s*(.*)$/.exec(line);
    const part = m && LABELS.find(([re]) => re.test(m[1].trim()))?.[1];
    if (part && m) {
      if (ad[part]) return null; // the same label twice: several ads in one answer
      ad[part] = m[2].trim();
      open = part;
      labelled = true;
    } else if (!line) {
      if (open === 'primary' && ad.primary) ad.primary += '\n';
    } else if (m?.[2] || /^assumed:/i.test(line)) {
      rest.push(line); // a label the ad itself has no place for, such as "Audience: ..."
      open = null;
    } else if (open === 'primary') {
      ad.primary += `${ad.primary ? '\n' : ''}${line}`;
    } else if (labelled) {
      rest.push(line);
    } else {
      before.push(line);
    }
  }

  if (ad.primary.trim()) {
    // The title stands right above the ad; anything before it is an introduction.
    if (!ad.title) ad.title = before.pop() ?? '';
    rest.unshift(...before);
  } else {
    // The AI often leaves out the "Primary text" label.
    if (!ad.title && before.length > 1 && before[0].length <= 60) ad.title = before.shift() ?? '';
    ad.primary = before.join('\n');
  }
  if (!ad.primary.trim() || !ad.headline) return null;
  ad.primary = ad.primary.replace(/\n{3,}/g, '\n\n').trim();
  for (const k of ['primary', 'headline', 'button'] as const) ad[k] = ad[k].replace(/^["“]([^"“”]*)["”]$/, '$1');
  ad.title = asTitle(ad.title);
  ad.rest = rest.join('\n');
  return ad;
}
