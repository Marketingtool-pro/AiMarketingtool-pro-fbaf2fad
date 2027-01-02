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
  /\bno questions asked\b/gi,
];

/** "Sizes 5 to 13" must not come back as "Sizes 5 to 12": every number counts. */
const SIZES = /\bsizes? \d+(?:\.\d+)?\s?(?:to|-|–)\s?\d+(?:\.\d+)?/gi;

/** Invented proof and contact details. Wrong in every tool, plans and reports too. */
const FAKES: RegExp[] = [
  /(?:\+?\d{1,3}[ .-]?)?\(\d{3}\) ?\d{3}[ .-]\d{4}\b|\b\d{3}[.-]\d{3}[.-]\d{4}\b/g,
  /\b[\w.+-]+@[\w-]+\.[a-z]{2,}\b/gi,
  /\b\d{1,4} [A-Z][a-z]+ (?:St|Street|Ave|Avenue|Road|Rd|Lane|Ln)\b/g,
  /(?:⭐️?\s?){3,}|\b[1-5](?:\.\d)? (?:out of 5|stars?)\b/g,
  /\b(?:recent |several |many )?(?:studies|surveys|research(?:ers)?|experts)(?: \w+){0,4} (?:shows?|indicates?|suggests?|finds?|found|says?|reports?|reveals?)\b/gi,
  /\baccording to (?:recent |several )?(?:studies|surveys|research|experts)\b/gi,
  /\b(?:hundreds|thousands|millions) of (?:\w+ )?(?:customers|clients|people|users|students|readers|families|buyers)\b|\b(?:trusted|loved) by (?:hundreds|thousands|millions)\b/gi,
  /\bover \d[\d,]* (?:\w+ )?(?:customers|clients|users|students|yogis|families|members)\b/gi,
  /\blifetime access\b/gi,
  /\bcountless (?:\w+ )?(?:customers|clients|users|people|families|buyers|members)\b/gi,
  /\b(?:real|verified|glowing|rave) (?:customer |buyer |user )?reviews\b/gi,
  /["“][^"”\n]{25,}["”][ \t]*(?:-|–|—)[ \t]*(?!\[)(?:A |An )?[A-Z][a-z]+(?: [A-Z][a-z]+)?/g,
];

/** "CPA $93" is what a sale cost in ads. "Shoes from just $93" turns it into a price. */
export function costAsPrice(answer: string, given: string): string[] {
  const amounts = (re: RegExp, s: string) => [...s.matchAll(re)].map((m) => m[1].replace(/,/g, ''));
  const costs = amounts(/\b(?:cpa|cpc|cpm|spend|spent|budget)\b[^\d\n]{0,8}[$€£₹]\s?(\d[\d,]*(?:\.\d+)?)/gi, given)
    .concat(amounts(/[$€£₹]\s?(\d[\d,]*(?:\.\d+)?)\s?(?:a|per|\/)\s?day\b/gi, given));
  const all = amounts(/[$€£₹]\s?(\d[\d,]*(?:\.\d+)?)/g, given);
  return [...new Set(
    [...answer.replace(/\*\*/g, '').matchAll(/\b(?:starting (?:at|from)|from|just|only|priced at|now)(?: just| only)? ([$€£₹]\s?\d[\d,]*(?:\.\d+)?)(?![\d,.]*\d|\s?(?:a|per|\/)\s?(?:day|sale|click|lead)|\s(?:\w+ ){0,2}(?:to|towards?|down|up)\b)/gi)]
      // "A 20% increase from $30" compares two figures.
      .filter((m) => !/\b(?:increased?|decreased?|drop(?:s|ped)?|r[io]se[sn]?|fell|falls?|up|down|went|moved?|lower(?:ed)?|reduced?|cpa|cpc|cpm|cost)\b[^.\n]{0,20}$/i.test((m.input ?? '').slice(0, m.index)))
      .filter(([, m]) => {
        const n = m.replace(/[^\d.]/g, '').replace(/\.$/, '');
        return costs.includes(n) && all.filter((x) => x === n).length === costs.filter((x) => x === n).length;
      })
      .map(([t]) => `"${t}" (${given.match(/\bcpa\b/i) ? 'an ad cost' : 'ad money'}, not a price)`),
  )];
}

/** An ad for shoppers that talks about the advertiser's own figures. */
export function adTalk(answer: string, given: string): string[] {
  if (/\b(?:agency|marketing|advertising|ppc|seo) (?:service|agency|course|tool|software)s?\b|\bagency\b/i.test(given)) return [];
  const lines = answer.replace(/\*\*/g, '').split('\n').filter((l) => /^\W*(?:primary text|headline|description)\b[^:]{0,12}:/i.test(l));
  return lines.filter((l) => /\b(?:roas|cpa|cpc|ctr|ad spend|campaigns?|conversion rate|return on (?:your )?(?:ad )?(?:investment|spend)|\d+(?:\.\d+)?x (?:returns?|roi|your (?:money|investment))|(?:maximi[sz]e|boost|grow|increase) your (?:returns|roi))\b/i.test(l)).map((l) => `"${l.trim().slice(0, 90)}" talks about ad results. Write to the shopper about [your product]`);
}

/** The lines a buyer reads: all of an ad or mail, or the ad and mail parts of a report. */
export function buyerText(answer: string, isCopy: boolean): string {
  if (isCopy) return answer;
  let inside = false;
  return answer.replace(/\*\*/g, '').split('\n').filter((l) => {
    if (/^\s*#/.test(l) || /^\s*-{3,}\s*$/.test(l) || /^[^|]{2,40}:\s*$/.test(l)) inside = /\b(?:ads?(?: copy| text)?|e-?mail(?: \d+)?|sms)\W*$/i.test(l);
    return inside || /^\W*(?:primary text|headline|description|subject(?: line)?|body|caption|button)\b[^:]{0,12}:/i.test(l);
  }).join('\n');
}

/** Hurry that is not true: nobody said that stock or time is short. */
const SCARCE = /\b(?:limited (?:stock|supply|spots|availability|quantit(?:y|ies)|time)|limited-time|before (?:they(?:'|’)re|it(?:'|’)s) gone|only a few left|(?:selling(?: out)?|going) fast|while (?:supplies|stocks?) lasts?|(?:this week|today) only|only (?:for )?(?:this week|today)|almost gone)\b/gi;
export function falseHurry(buyers: string, given: string): string[] {
  if (/\b(?:limited|left|stock|until|ends?|ending|expires?|deadline|last day|spots|seats|places|launch price|flash)\b/i.test(given)) return [];
  return [...new Set((buyers.match(SCARCE) ?? []).map((m) => `"${m}", nobody said stock or time is short`))];
}

/** "Huge discounts this week" when the user never spoke of a lower price. */
const LOWER_PRICE = /\b(?:huge|big|great|exclusive|special|amazing|best|unbeatable) (?:discounts?|deals?|savings|offers?|sale)\b/gi;
export function falseDeals(buyers: string, given: string): string[] {
  if (/%|\b(?:sale|discounts?|deals?|offers?|off|save|savings|free|coupon|promo\w*|code|bundle|was|half price|cheap\w*)\b/i.test(given)) return [];
  return [...new Set((buyers.match(LOWER_PRICE) ?? []).map((m) => `"${m}", the user gave no lower price`))];
}

/** Praise for a page that was only named by its address: the app never read it. */
const PRAISE = /\b(?:great|fantastic|excellent|valuable|insightful|wonderful|impressive|amazing) (?:\w+ ){0,2}(?:insights?|resource|page|guide|tips|article|post|content)\b/gi;
export function unreadPraise(answer: string, given: string): string[] {
  if (!/https?:\/\//i.test(given)) return [];
  return [...new Set((answer.match(PRAISE) ?? []).map((m) => `"${m}": the page was not read, so do not praise it`))];
}

/** Another budget than the user's, and years gone by written as if they were now. */
export function wrongFrame(answer: string, given: string, now = new Date()): string[] {
  const plain = answer.replace(/\*\*/g, '');
  const known = new Set((given.match(/\d[\d,]*(?:\.\d+)?/g) ?? []).map((n) => n.replace(/,/g, '')));
  const budgets = known.size === 0 ? [] : [...plain.matchAll(/\byour (?:total )?[$€£₹]\s?(\d[\d,]*)(?:\.\d+)? (?:\w+ ){0,2}budget\b/gi)]
    .filter(([, n]) => !known.has(n.replace(/,/g, '')))
    .map(([t]) => `"${t}", the user gave another amount`);
  const year = now.getFullYear();
  const years = [...plain.matchAll(/\b(20[12]\d)\b/g)]
    .filter(([, y]) => Number(y) < year - 1 && Number(y) >= year - 6 && !given.includes(y))
    .map(([, y]) => `the year ${y}, it is ${year} now`);
  return [...new Set([...budgets, ...years])];
}

/** What the answer states as fact about the world or the user and nobody gave. */
export function inventedFacts(answer: string, given: string): string[] {
  const source = given.toLowerCase().replace(/\s+/g, ' ');
  const text = answer.replace(/\*\*/g, '');
  const found = FAKES.flatMap((re) => [...text.matchAll(re)].map((m) => m[0].trim()));
  return [...new Set(found)].filter((f) => !source.includes(f.toLowerCase().replace(/\s+/g, ' ')) && !source.includes(f.toLowerCase().replace(/^["“]|["”].*$/g, '')));
}

/** Only what a buyer could hold the user to: offers, guarantees, proof. */
const OFFERS = [CLAIMS[0], CLAIMS[4], CLAIMS[5], CLAIMS[8], CLAIMS[10]];

const norm = (s: string) => s.toLowerCase().replace(/[,\s-]+/g, '').replace(/ly$|ed$|s$/, '');
const digits = (s: string) => /\d[\d,.]*/.exec(s)?.[0].replace(/[,.]+$/, '').replace(/,/g, '');

export function unbackedClaims(answer: string, given: string, offersOnly = false): string[] {
  const source = norm(given);
  const numbers = new Set((given.match(/\d[\d,.]*/g) ?? []).map((n) => n.replace(/[,.]+$/, '').replace(/,/g, '')));
  for (const [, n] of given.matchAll(/(\d+(?:\.\d+)?)k\b/gi)) numbers.add(String(Number(n) * 1000)); // "40k" is 40,000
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
  for (const [raw] of answer.replace(/\*\*/g, '').matchAll(SIZES)) {
    if ((raw.match(/\d+(?:\.\d+)?/g) ?? []).some((n) => !numbers.has(n))) out.set(norm(raw), raw);
  }
  return [...out.values()];
}
