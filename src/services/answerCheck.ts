import { adTalk, buyerText, costAsPrice, falseDeals, falseHurry, inventedFacts, unbackedClaims, unreadPraise, wrongFrame } from './claimCheck';
import { brokenDecisions } from './decisionCheck';
import { rowFacts } from './rowFacts';
import { missingParts, tidyAnswer } from './answerParts';
import { corrections, wrongSums } from './sumCheck';
import { wrongTotals } from './totalCheck';
import { looseRow, readTable } from '../utils/mdTable';

interface Answer {
  success: boolean;
  outputs: string[];
  error?: string;
}

interface Given {
  /** Everything the user typed, My Business included. */
  text: string;
  /** Ads, posts and mails: a made-up offer there is a promise to a buyer. */
  isCopy: boolean;
  /** What the tool was asked to return. */
  deliverable?: string;
}

/** Worn sales words and office words. A buyer reads plain words faster. */
const WORN = /\b(?:unlock|unleash|elevate|game-?changer|seamless(?:ly)?|(?:to the )?next level|cutting-edge|look no further|dive into|hassle-free|worry-free|risk-free|just (?:checking in|following up)|following up on my previous|(?:enhance|optimi[sz]e|streamline) your|utili[sz]e|facilitate|commence|endeavou?r|prior to|in order to|revolutioni[sz]e)\b/gi;

function wornWords(text: string, given: string): string[] {
  const own = given.toLowerCase();
  return [...new Set((text.match(WORN) ?? []).map((w) => w.toLowerCase()))].filter((w) => !own.includes(w));
}

/** The user's own figures, when the answer uses not one of them. */
export function unusedFigures(text: string, given: string): string[] {
  const figures = [...new Set(given.match(/[$€£₹]?\d+(?:,\d{3})*(?:\.\d+)?%?/g) ?? [])].filter((f) => f.replace(/\D/g, '').length > 1 || /[$€£₹%]/.test(f));
  const bare = (s: string) => s.replace(/[$€£₹,%]/g, '');
  const used = new Set((text.match(/\d[\d,]*(?:\.\d+)?/g) ?? []).map(bare));
  return figures.length < 2 || figures.some((f) => used.has(bare(f))) ? [] : figures.slice(0, 6);
}

interface Problems {
  cut: boolean;
  /** Holds text for buyers, so a made-up offer must go. */
  ad: boolean;
  /** Asks for results the user already pasted. */
  asksAgain: boolean;
  worn: string[];
  unused: string[];
  sums: string[];
  claims: string[];
  facts: string[];
  missing: string[];
}

function tableStart(lines: string[]): number {
  let start = lines.length - 1;
  while (start > 0 && /^\s*\|/.test(lines[start - 1])) start--;
  return start;
}

/**
 * The server can cut an answer at "---", which is part of every table: what
 * arrives ends in a table without rows, or in the middle of one.
 */
export function endsInCutTable(text: string): boolean {
  // A stray |--|--| after the rows is not a cut.
  const lines = text.trimEnd().split('\n');
  while (lines.length > 2 && looseRow(lines[lines.length - 1]) === '' && (readTable(lines, tableStart(lines))?.rows.length ?? 0) > 0) lines.pop();
  if (!/^\s*\|/.test(lines[lines.length - 1])) return false;
  const start = tableStart(lines);
  const table = readTable(lines, start);
  if (!table) return true;
  if (table.rows.length === 0) return looseRow(lines[lines.length - 1]) === '';
  const columns = (l: string) => l.trim().replace(/^\||\|$/g, '').split('|').length;
  return columns(lines[lines.length - 1]) < columns(lines[start]);
}

const HAS_AD = /\b(?:primary text|headlines?)\b|\bad:/i;

/** A price in an ad inside a report. Amounts in the report itself are budgets and sums. */
const adPrices = (buyers: string, given: Given) => (given.isCopy ? [] : unbackedClaims(buyers, given.text).filter((c) => /^[$€£₹]|^save /i.test(c)));

function problems(text: string, given: Given): Problems {
  const buyers = buyerText(text, given.isCopy);
  return {
    cut: text.split('\u0000').some(endsInCutTable),
    ad: given.isCopy || HAS_AD.test(text),
    worn: wornWords(buyers, given.text),
    unused: given.isCopy ? [] : unusedFigures(text, given.text),
    sums: [...corrections(wrongSums(text)), ...text.split('\u0000').flatMap(wrongTotals), ...brokenDecisions(text, given.text)],
    claims: [...new Set([...unbackedClaims(text, given.text, !given.isCopy), ...adPrices(buyers, given)])],
    facts: [...inventedFacts(text, given.text), ...(given.isCopy || HAS_AD.test(text) ? costAsPrice(text, given.text) : []), ...wrongFrame(text, given.text), ...adTalk(text, given.text), ...falseHurry(buyers, given.text), ...falseDeals(buyers, given.text), ...(given.isCopy ? unreadPraise(text, given.text) : [])],
    asksAgain: /\bto do this i need\b/i.test(text) && rowFacts(given.text).length > 0,
    missing: [...new Set(text.split('\u0000').flatMap((o) => missingParts(o, given.deliverable ?? '')))],
  };
}

/** A discount nobody gave, in text for buyers, becomes a blank to fill in. */
function withoutMadeUpDiscounts(text: string, given: Given): string {
  const p = problems(text, given);
  if (!p.ad) return text;
  const ads = new Set(buyerText(text, given.isCopy).split('\n'));
  const prices = adPrices([...ads].join('\n'), given).filter((c) => !/^save /i.test(c));
  const priced = prices.length ? text.split('\n').map((l) => (ads.has(l.replace(/\*\*/g, '')) ? prices.reduce((t, c) => t.split(c).join('[your price]'), l) : l)).join('\n') : text;
  return p.claims
    .filter((c) => /%.*\b(?:off|discount|savings?)\b|^save /i.test(c))
    .reduce((t, c) => t.split(c).join(/^get /i.test(c) ? `${c.slice(0, 3)} [your offer]` : '[your offer]'), priced);
}

// An offer in a plan is only an idea: it gets a note, not a second run. An ad
// inside a report is an ad.
const count = (p: Problems) => (p.cut ? 100 : 0) + p.sums.length + p.facts.length + p.missing.length + (p.worn.length ? 0.5 : 0) + (p.unused.length ? 1 : 0) + (p.asksAgain ? 10 : 0) + (p.ad ? p.claims.length : 0);
const list = (lines: string[]) => lines.map((l) => `- ${l}`).join('\n');

/**
 * Runs a tool and checks the answer. When a sum is wrong or an offer was made
 * up, it runs once more with the exact problems named. What is still wrong then
 * is written under the answer, so nobody posts it without knowing.
 */
export async function checkedRun<T extends Answer>(run: (addition: string) => Promise<T>, given: Given): Promise<T> {
  const tidy = (a: T): T => ({ ...a, outputs: a.outputs.map(tidyAnswer) });
  let first = tidy(await run(''));
  // The server gives up after 30 seconds and then sends an empty or failed run.
  if (!first.success && /empty response|could not finish/i.test(first.error ?? '')) first = tidy(await run(''));
  const found = problems(first.outputs.join('\u0000'), given);
  if (!first.success || found.claims.length + count(found) === 0) return first;

  const again = count(found) === 0 ? first : tidy(await run(
    [
      found.cut ? 'Your last answer was cut off. Write every table in full, and keep cells short.' : '',
      found.sums.length ? `Use these results, worked out by a calculator, and everything that follows from them:\n${list(found.sums)}` : '',
      found.missing.length ? `These parts were missing. Write them too, each under its own label:\n${list(found.missing)}` : '',
      found.facts.length ? `You made these up. Leave them out or write a blank in [brackets]:\n${list(found.facts)}` : '',
      found.asksAgain ? 'The user already gave all the data, it is under USER INPUT. Do not ask for it. Write the full answer now.' : '',
      found.unused.length ? `You did not use the user's own figures. Build the answer on them: ${found.unused.join(', ')}` : '',
      found.worn.length ? `Say these worn words in plain words instead: ${found.worn.join(', ')}` : '',
      found.claims.length ? `The user never said these things, so do not write them or anything like them:\n${list(found.claims)}` : '',
    ]
      .filter(Boolean)
      .join('\n\n'),
  ));
  const better = again.success && count(problems(again.outputs.join('\u0000'), given)) < count(found) ? again : first;

  if (problems(better.outputs.join('\u0000'), given).cut) {
    return { ...better, success: false, outputs: [], error: 'The answer arrived incomplete. It was not counted. Please try again.' };
  }

  return {
    ...better,
    outputs: better.outputs.map((answer) => {
      const o = withoutMadeUpDiscounts(answer, given);
      const left = problems(o, given);
      return [
        o,
        left.sums.length ? `**Corrected by the app:**\n${list(left.sums)}` : '',
        left.claims.length + left.facts.length ? `**Not in your details, check before you use it:** ${[...left.facts, ...left.claims].join(', ')}` : '',
      ]
        .filter(Boolean)
        .join('\n\n');
    }),
  };
}
