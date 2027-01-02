// Ads and posts must not promise what the user never said. This finds offers,
// prices and proof in the answer that are nowhere in the user's own words.
const CLAIMS: RegExp[] = [
  /\b(?:up to |save |get )?\d{1,3}\s?% (?:off|discount|savings?)\b/gi,
  /\bsave (?:up to )?(?:[$€£₹]\s?\d[\d,.]*|\d{1,3}\s?%)/gi,
  /[$€£₹]\s?\d[\d,]*(?:\.\d+)?/g,
  /\b\d{1,3}(?:\.\d+)?\s?%/g,
  /\bfree (?:shipping|delivery|trial|returns?|consultation|quote|gift|sample|class|week|month|estimate)s?\b/gi,
  /\b(?:money-back|satisfaction|no[- ]risk|risk-free|100%)\s?guaranteed?\b|\bguarantee[ds]?\b/gi,
  /\b(?:award[- ]winning|best[- ]?sell(?:ing|er)|top[- ]rated|number one|#1\b|clinically proven|doctor recommended|dermatologist)/gi,
  /\b(?:eco-friendly|sustainabl[ey]|organic|vegan|cruelty-free|non-toxic|all-natural|certified|locally sourced|hypoallergenic)\b/gi,
  /\b\d[\d,]*\+? (?:happy |satisfied )?(?:customers|clients|families|reviews|users)\b/gi,
  /\b(?:\d+|two|three|four|five|six|eight|ten|twelve)[- ]?(?:days?|weeks?|months?|years?)(?= (?:course|program|return|warranty|trial|of experience|guarantee))/gi,
];

/** Only what a buyer could hold the user to: offers, guarantees, proof. */
const OFFERS = [CLAIMS[0], CLAIMS[4], CLAIMS[5], CLAIMS[8]];

const norm = (s: string) => s.toLowerCase().replace(/[,\s-]+/g, '').replace(/ly$|ed$|s$/, '');
const digits = (s: string) => /\d[\d,.]*/.exec(s)?.[0].replace(/[,.]+$/, '').replace(/,/g, '');

export function unbackedClaims(answer: string, given: string, offersOnly = false): string[] {
  const source = norm(given);
  const numbers = new Set((given.match(/\d[\d,.]*/g) ?? []).map((n) => n.replace(/[,.]+$/, '').replace(/,/g, '')));
  const out = new Map<string, string>();
  for (const re of offersOnly ? OFFERS : CLAIMS) {
    for (const [raw] of answer.replace(/\*\*/g, '').matchAll(re)) {
      const claim = raw.trim();
      const n = digits(claim);
      if (n ? numbers.has(n) : source.includes(norm(claim))) continue;
      // "Free 30-day returns" covers "free returns".
      if (!n && /^free /i.test(claim) && source.includes('free') && source.includes(norm(claim.slice(5)))) continue;
      // "50% off" and "50%" are the same claim: keep the longer one.
      const key = n ?? norm(claim);
      if (!out.has(key) || (out.get(key) as string).length < claim.length) out.set(key, claim);
    }
  }
  return [...out.values()];
}
