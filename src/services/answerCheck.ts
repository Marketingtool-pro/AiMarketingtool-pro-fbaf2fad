import { unbackedClaims } from './claimCheck';
import { corrections, wrongSums } from './sumCheck';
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
}

interface Problems {
  cut: boolean;
  sums: string[];
  claims: string[];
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

function problems(text: string, given: Given): Problems {
  return {
    cut: text.split('\u0000').some(endsInCutTable),
    sums: corrections(wrongSums(text)),
    claims: unbackedClaims(text, given.text, !given.isCopy),
  };
}

// An offer in a plan is only an idea: it gets a note, not a second run.
const count = (p: Problems, given: Given) => (p.cut ? 100 : 0) + p.sums.length + (given.isCopy ? p.claims.length : 0);
const list = (lines: string[]) => lines.map((l) => `- ${l}`).join('\n');

/**
 * Runs a tool and checks the answer. When a sum is wrong or an offer was made
 * up, it runs once more with the exact problems named. What is still wrong then
 * is written under the answer, so nobody posts it without knowing.
 */
export async function checkedRun<T extends Answer>(run: (addition: string) => Promise<T>, given: Given): Promise<T> {
  const first = await run('');
  const found = problems(first.outputs.join('\u0000'), given);
  if (!first.success || found.claims.length + count(found, given) === 0) return first;

  const again = count(found, given) === 0 ? first : await run(
    [
      found.cut ? 'Your last answer was cut off. Write every table in full, and keep cells short.' : '',
      found.sums.length ? `Use these results, worked out by a calculator, and everything that follows from them:\n${list(found.sums)}` : '',
      found.claims.length ? `The user never said these things, so do not write them or anything like them:\n${list(found.claims)}` : '',
    ]
      .filter(Boolean)
      .join('\n\n'),
  );
  const better = again.success && count(problems(again.outputs.join('\u0000'), given), given) < count(found, given) ? again : first;

  if (problems(better.outputs.join('\u0000'), given).cut) {
    return { ...better, success: false, outputs: [], error: 'The answer arrived incomplete. It was not counted. Please try again.' };
  }

  return {
    ...better,
    outputs: better.outputs.map((o) => {
      const left = problems(o, given);
      return [
        o,
        left.sums.length ? `**Corrected by the app:**\n${list(left.sums)}` : '',
        left.claims.length ? `**Not in your details, check before you use it:** ${left.claims.join(', ')}` : '',
      ]
        .filter(Boolean)
        .join('\n\n');
    }),
  };
}
