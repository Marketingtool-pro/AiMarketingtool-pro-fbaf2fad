// Works out cost per click, cost per sale and conversion rate from pasted ad
// results. A language model often skips these sums or gets them wrong, and the
// advice is then wrong too. No React Native imports: runs under `bun test`.

const NUM = String.raw`(\d[\d,]*(?:\.\d+)?)`;
const MONEY = new RegExp(String.raw`([$€£₹])\s?${NUM}(k\b)?`, 'gi');
const SPEND = new RegExp(String.raw`\b(?:spend|spent|cost)\b[^\d$€£₹]{0,6}([$€£₹])\s?${NUM}(k\b)?|([$€£₹])\s?${NUM}(k\b)?\s(?:spend|spent)\b`, 'i');
const CLICKS = new RegExp(String.raw`\b${NUM}\s?(?:link )?clicks?\b`, 'i');
const RESULTS = new RegExp(String.raw`\b${NUM}\s?(conversions?|sales?|purchases?|orders?|leads?|sign-?ups?|bookings?)\b`, 'i');
const ABOUT_ADS = /\b(campaign|ad ?sets?|ads?|keywords?|spend|spent|ctr|cpa|cpc|roas|frequency|clicks?)\b/i;

interface Row {
  name: string;
  cur: string;
  spend: number;
  clicks?: number;
  results?: number;
  unit: string;
}

const value = (n: string, k?: string) => Number(n.replace(/,/g, '')) * (k ? 1000 : 1);
const money = (cur: string, n: number) => `${cur}${n.toFixed(2).replace(/\.00$/, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;

/** "April $850" is April, and a line that starts with "Spend $120" has no name. */
function nameOf(line: string): string {
  for (const part of line.replace(/["“][^"”]*["”]/g, ' ').split(/[:,]|\s[-–]\s/)) {
    const name = part.replace(/\b(?:spend|spent|cost)\b.*|[$€£₹].*/i, '').replace(/^[\s.*]+|[\s.*]+$/g, '');
    if (name && !/^(?:for|our|my)\b|^\d|\b(?:cpa|cpc|ctr|cpm|roas|photo|clicks|sales|orders|leads)\b/i.test(name)) return name.slice(0, 50);
  }
  return 'Total';
}

function readRow(line: string): Row | null {
  // A price inside a quoted ad text is not what the ad cost.
  const plain = line.replace(/["“][^"”]*["”]/g, ' ');
  const s = SPEND.exec(plain);
  const all = [...plain.matchAll(MONEY)];
  const spend = s ? { cur: s[1] ?? s[4], n: value(s[2] ?? s[5], s[3] ?? s[6]) } : null;
  if (!spend && (all.length !== 1 || /\b(?:cpa|cpc|cpm|aov|price|budget)\b[^\d]{0,8}[$€£₹]|[$€£₹]\s?[\d,.]+k?\s?(?:a|per|\/)\s?(?:day|week|month|year)/i.test(plain))) return null;
  const clicks = CLICKS.exec(plain);
  const results = RESULTS.exec(plain);
  if (!clicks && !results) return null;
  const cur = spend?.cur ?? all[0][1];
  const amount = spend?.n ?? value(all[0][2], all[0][3]);
  if (!(amount > 0)) return null;
  return {
    name: nameOf(line),
    cur,
    spend: amount,
    clicks: clicks ? value(clicks[1]) : undefined,
    results: results ? value(results[1]) : undefined,
    unit: results ? results[2].toLowerCase().replace(/s$/, '') : 'result',
  };
}

function rowsOf(text: string): Row[] {
  if (!ABOUT_ADS.test(text)) return [];
  const rows = text.split(/\n|;|(?<=[a-z0-9%])\.\s+(?=[A-Z])/).map(readRow).filter((r): r is Row => r !== null);
  // One lone row may be a product and its price: only count it when it says "spend".
  if (rows.length === 0 || (rows.length === 1 && !SPEND.test(text))) return [];
  return rows;
}

/** The same results as a table for the user, made by the app and not by the AI. */
export function resultsTable(text: string): string {
  const rows = rowsOf(text);
  if (!rows.length) return '';
  const clicks = rows.some((r) => r.clicks);
  const unit = rows.find((r) => r.results !== undefined)?.unit;
  const per = (r: Row, n?: number) => (n ? money(r.cur, r.spend / n) : n === 0 ? 'none' : '-');
  const row = (c: string[]) => `| ${c.join(' | ')} |`;
  const head = ['Name', 'Spent', ...(clicks ? ['Per click'] : []), ...(unit ? [`Per ${unit}`] : [])];
  return [
    '**Your numbers, worked out by the app**',
    '',
    row(head),
    `|${head.map(() => '--').join('|')}|`,
    ...rows.map((r) => row([r.name, money(r.cur, r.spend), ...(clicks ? [per(r, r.clicks)] : []), ...(unit ? [per(r, r.results)] : [])])),
  ].join('\n');
}

/** One line for each ad, campaign or keyword, then the best and the worst. Empty when unsure. */
export function rowFacts(text: string): string[] {
  const rows = rowsOf(text);
  if (!rows.length) return [];

  const lines = rows.map((r) => {
    const parts: string[] = [];
    const spent = money(r.cur, r.spend);
    if (r.clicks) parts.push(`${spent} / ${r.clicks} clicks = ${money(r.cur, r.spend / r.clicks)} per click`);
    if (r.results) parts.push(`${spent} / ${r.results} = ${money(r.cur, r.spend / r.results)} per ${r.unit}`);
    if (r.results === 0) parts.push(`${spent} spent with no ${r.unit} at all`);
    if (r.clicks && r.results) parts.push(`${r.results} / ${r.clicks} = ${((r.results / r.clicks) * 100).toFixed(1)}% of clicks became a ${r.unit}`);
    return `${r.name}: ${parts.join('; ')}`;
  });

  const paid = rows.filter((r) => r.results).sort((a, b) => a.spend / (a.results as number) - b.spend / (b.results as number));
  if (paid.length > 1) {
    const say = (r: Row) => `${r.name} (${money(r.cur, r.spend / (r.results as number))})`;
    lines.push(`Lowest cost per ${paid[0].unit}: ${say(paid[0])}. Highest: ${say(paid[paid.length - 1])}.`);
  }
  const wasted = rows.filter((r) => r.results === 0);
  if (wasted.length) lines.push(`Spent without any ${wasted[0].unit}: ${money(wasted[0].cur, wasted.reduce((n, r) => n + r.spend, 0))} (${wasted.map((r) => r.name).join(', ')}).`);
  return lines;
}
