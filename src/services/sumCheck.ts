// The AI gets sums wrong ("$80 x 0.0667 = $12.00"). Every sum written out in an
// answer is worked out again here, so a customer never sets a bid from a bad one.

export interface WrongSum {
  /** The sum as written. */
  written: string;
  /** What it comes to. */
  correct: number;
}

const NUM = String.raw`[$€£₹]?\s?\d[\d,]*(?:\.\d+)?\s?%?`;
const UNIT = String.raw`(?:\s+(?!x\b)[a-z]{2,12}){0,2}`; // "30 leads", "20 sales"
const OPERAND = String.raw`\(?\s*${NUM}${UNIT}\s*\)?`;
const SUM = new RegExp(String.raw`(\(*${OPERAND}(?:\s*[+\-−–*/×÷x]\s*\(*${OPERAND}\)*){1,8})\s*[=≈]\s*(?:approximately |about |~)?(${NUM})`, 'gi');

// The other way round: "$11.67 ($8 / (1 - 0.60))".
const SUM_AFTER = new RegExp(String.raw`(${NUM})\s*\((\(*${OPERAND}(?:\s*[+\-−–*/×÷x]\s*\(*${OPERAND}\)*){1,8})\)`, 'gi');

/** A number written with a % sign, as a part of one: 20% is 0.2. */
interface Pct {
  pct: number;
}
type Tok = number | string | Pct;
const isPct = (t: Tok | undefined): t is Pct => typeof t === 'object';

function tokens(s: string): Tok[] | null {
  const out: Tok[] = [];
  const clean = s.replace(/[$€£₹,]/g, '').replace(/[−–]/g, '-').replace(/[×]|(?<=[\d)%\s])x(?=[\s\d(])/gi, '*').replace(/÷/g, '/').replace(/[a-z]+/gi, ' ');
  const re = /\s*(?:(\d+(?:\.\d+)?)\s*(%?)|([+\-*/()]))/y;
  let at = 0;
  while (at < clean.trimEnd().length) {
    re.lastIndex = at;
    const m = re.exec(clean);
    if (!m) return null;
    out.push(m[3] ?? (m[2] ? { pct: Number(m[1]) / 100 } : Number(m[1])));
    at = re.lastIndex;
  }
  return out;
}

function work(t: Tok[]): number | null {
  let i = 0;
  const factor = (): number => {
    const v = t[i++];
    if (v === '(') {
      const r = expr();
      if (t[i] === ')') i++;
      return r;
    }
    if (isPct(v)) return v.pct;
    return typeof v === 'number' ? v : NaN;
  };
  const term = (): number => {
    let v = factor();
    while (t[i] === '*' || t[i] === '/') v = t[i++] === '*' ? v * factor() : v / factor();
    return v;
  };
  const expr = (): number => {
    let plain = !isPct(t[i]);
    let v = term();
    while (t[i] === '+' || t[i] === '-') {
      const sign = t[i++] === '+' ? 1 : -1;
      // "$30 + 20%" is 20% on top of $30. "5% + 10%" and "20% x 30" are not.
      const share = plain && isPct(t[i]) && t[i + 1] !== '*' && t[i + 1] !== '/';
      if (!isPct(t[i])) plain = true;
      v += sign * (share ? v * term() : term());
    }
    return v;
  };
  const r = expr();
  while (t[i] === ')') i++;
  return i === t.length && Number.isFinite(r) ? r : null;
}

export function wrongSums(text: string): WrongSum[] {
  const found: WrongSum[] = [];
  for (const line of text.replace(/\*\*/g, '').replace(/\b20\d\d-\d\d(-\d\d)?\b/g, 'date').split('\n')) {
    const sums = [...line.matchAll(SUM)].map((m) => ({ sum: m[1], said: m[2] }));
    if (sums.length === 0) sums.push(...[...line.matchAll(SUM_AFTER)].map((m) => ({ sum: m[2], said: m[1] })));
    for (const m of sums) {
      const t = tokens(m.sum);
      const value = t && work(t);
      if (value === null || value === undefined) continue;
      const percent = m.said.includes('%');
      const said = Number(m.said.replace(/[^\d.]/g, ''));
      const decimals = (/\.(\d+)/.exec(m.said)?.[1] ?? '').length;
      // Rounding is fine, and so are "0.2" for 20% and a dropped minus sign.
      const slack = Math.max(Math.abs(said) * 0.02, 0.6 / 10 ** decimals);
      const ok = [value, value * 100, value / 100].some((v) => Math.abs(Math.abs(v) - said) <= slack);
      if (!ok) found.push({ written: `${m.sum.trim()} = ${m.said.trim()}`, correct: percent && Math.abs(value) <= 1.5 ? value * 100 : value });
    }
  }
  return found;
}

const show = (n: number) => (Math.abs(n) >= 100 ? Math.round(n).toLocaleString('en-US') : String(Number(n.toFixed(2))));

/** Lines such as "$80 x 0.0667 comes to 5.34". */
export const corrections = (sums: WrongSum[]): string[] =>
  [...new Set(sums.map((s) => `${s.written.split(/[=≈]/)[0].trim()} comes to ${show(s.correct)}`))];
