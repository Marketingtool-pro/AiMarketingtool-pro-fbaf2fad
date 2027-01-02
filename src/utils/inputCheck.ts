// Some tools judge what the user pastes: ads, keywords, results. With nothing
// to read, the AI makes up ads and numbers, so those runs are stopped here.
const PASTE = /^(paste|list|describe|one keyword|q:)/i;
const NUMBERS = /\b(spend|cost|ctr|cpa|clicks|conversions|scores?|prices?|numbers)\b/i;
const OPTIONAL_NUMBERS = /if you have (it|them|one)/i;

/** What is missing from the main box, or null when the tool can run. */
export function missingData(placeholder: string | undefined, text: string): string | null {
  const hint = (placeholder ?? '').trim();
  if (!PASTE.test(hint)) return null;
  const given = text.trim();
  const keywords = /^(one keyword|paste (one|your) keyword)/i.test(hint);
  if (given.length < (keywords ? 3 : 20)) return hint;
  if (NUMBERS.test(hint) && !OPTIONAL_NUMBERS.test(hint) && !/\d/.test(given)) return hint;
  return null;
}
