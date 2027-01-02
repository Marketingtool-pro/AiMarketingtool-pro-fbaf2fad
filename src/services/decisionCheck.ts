// The app works out which ad or campaign is best (rowFacts.ts). The AI does not
// always follow it, so the table in the answer is read and compared.

import { rowFacts } from './rowFacts';

const LESS = /^\W*(?:rest|replace|stop|pause|cut|reduce|decrease|lower|turn off|kill|rewrite)\b/i;
const MORE = /^\W*(?:keep|scale|increase|raise|grow|more budget)\b/i;

const clean = (s: string) => s.toLowerCase().replace(/[*"“”`]/g, '').replace(/\s+/g, ' ').trim();

/** Lines for the user and for a second run, such as "Ad 3 has the best result: keep it, not rest". */
export function brokenDecisions(answer: string, given: string): string[] {
  const facts = rowFacts(given);
  const kept = facts.map((f) => /^DECISION: keep (.+?) and give it more budget\.(?: Stop or rewrite (.+?) first\.)?$/.exec(f)).find(Boolean);
  const order = facts.map((f) => /^DECISION: from best to worst: .* Money moves from (.+?) to (.+?)\. /.exec(f)).find(Boolean);
  const best = kept?.[1] ?? order?.[2];
  const worst = kept ? (kept[2]?.split(' and ') ?? []) : order ? [order[1]] : [];
  if (!best) return [];

  const out: string[] = [];
  for (const line of answer.split(/\n|\u0000/)) {
    if (!/^\s*\|/.test(line)) continue;
    const [name, ...cells] = line.split('|').slice(1).map(clean);
    const is = (n: string) => name === clean(n) || (name.startsWith(clean(n)) && /^[\s:(,-]/.test(name.slice(clean(n).length)));
    if (is(best) && cells.some((c) => LESS.test(c))) out.push(`${best} has the best result: keep it and give it more budget`);
    for (const w of worst) if (is(w) && cells.some((c) => MORE.test(c))) out.push(`${w} has the worst result: stop or rewrite it first`);
  }
  return [...new Set(out)];
}
