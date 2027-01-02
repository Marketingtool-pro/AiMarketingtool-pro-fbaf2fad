import type { AdParts } from './adParts';
import type { PostParts } from './resultLayout';

/** The few words that go on an ad picture. The user can change each of them. */
export interface PictureWords {
  headline: string;
  price: string;
  button: string;
}

const MAX_HEADLINE = 60;

/** The first price the text names, exactly as written. Never made up. */
export const priceIn = (text: string): string => /(?:[$€£₹]\s?\d[\d,]*(?:\.\d{1,2})?|\b\d[\d,]*(?:\.\d{1,2})?\s?(?:USD|EUR|GBP|INR|AED)\b)/.exec(text)?.[0].replace(/,$/, '') ?? '';

/** "20% off" as the text says it, for an ad that names no price. */
export const offerIn = (text: string): string => /\b\d{1,2}\s?% off\b/i.exec(text)?.[0].toUpperCase() ?? '';

const clean = (s: string) => s.replace(/\*\*|[#*`"“”]/g, '').replace(/\s+/g, ' ').trim();

/** Short enough for a picture: whole words, no cut sentence mark left behind. */
export function shortLine(text: string): string {
  const first = clean(text.split('\n').find((l) => clean(l)) ?? '').split(/(?<=[.!?])\s/)[0].replace(/\.$/, '');
  if (first.length <= MAX_HEADLINE) return first;
  return first.slice(0, MAX_HEADLINE + 1).replace(/\s+\S*$/, '').replace(/[,;:\s]+$/, '');
}

export function wordsFor(text: string, ad: AdParts | null, post: PostParts | null): PictureWords {
  return {
    headline: shortLine(ad ? ad.headline || ad.primary : post ? post.caption : text),
    price: priceIn(text) || offerIn(text),
    button: ad ? clean(ad.button).slice(0, 24) : '',
  };
}
