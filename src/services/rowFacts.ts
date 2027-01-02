// Works out cost per click, cost per sale and conversion rate from pasted ad
// results. A language model often skips these sums or gets them wrong, and the
// advice is then wrong too. No React Native imports: runs under `bun test`.

const NUM = String.raw`(\d[\d,]*(?:\.\d+)?)`;
const MONEY = new RegExp(String.raw`([$€£₹])\s?${NUM}(k\b)?`, 'gi');
const SPEND = new RegExp(String.raw`\b(?:spend|spent|cost)\b[^\d$€£₹]{0,6}([$€£₹])\s?${NUM}(k\b)?|([$€£₹])\s?${NUM}(k\b)?\s(?:spend|spent)\b`, 'i');
const CLICKS = new RegExp(String.raw`\b${NUM}\s?(?:link )?clicks?\b`, 'i');
const RESULTS = new RegExp(String.raw`\b${NUM}\s?(conversions?|sales?|purchases?|orders?|leads?|sign-?ups?|bookings?)\b`, 'i');
const ABOUT_ADS = /\b(leads?|search|pmax|shopping|seo|conversions?|display|google|facebook|meta|instagram|tiktok|campaign|ad ?sets?|ads?|keywords?|spend|spent|ctr|cpa|cpc|roas|frequency|clicks?)\b/i;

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

/** "Remarketing: 90 clicks, 9 leads": no money, still a rate to compare. */
function rates(text: string): string[] {
  if (/[$€£₹]/.test(text)) return [];
  const rows = text.split(/\n|;|(?<=[a-z0-9%])\.\s+(?=[A-Z])/).flatMap((line) => {
    const c = CLICKS.exec(line);
    const r = RESULTS.exec(line);
    return c && r && value(c[1]) > 0 ? [{ name: nameOf(line), clicks: value(c[1]), results: value(r[1]), unit: r[2].toLowerCase().replace(/s$/, '') }] : [];
  });
  if (rows.length < 2) return [];
  const sorted = [...rows].sort((a, b) => b.results / b.clicks - a.results / a.clicks);
  const [hi, lo] = [sorted[0], sorted[sorted.length - 1]];
  const p = (hi.results + lo.results) / (hi.clicks + lo.clicks);
  // Two-sided test at 95%: below 1.96 the gap may be luck.
  const sure = (hi.results / hi.clicks - lo.results / lo.clicks) / Math.sqrt(p * (1 - p) * (1 / hi.clicks + 1 / lo.clicks)) >= 1.96;
  return [
    ...rows.map((r) => `${r.name}: ${r.results} / ${r.clicks} = ${((r.results / r.clicks) * 100).toFixed(1)}% of clicks became a ${r.unit}`),
    sure
      ? `DECISION: ${hi.name} converts best and gets more. ${lo.name} converts worst and gets less.`
      : `DECISION: no winner yet. The gap between ${hi.name} and ${lo.name} may be luck, so collect more clicks first.`,
  ];
}

/** A period is not something to stop: months are compared, not cut. */
const isTime = (name: string) => /^(?:this|last|previous)\b|^(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b|^(?:week|month|q[1-4]|20\d\d)\b|^total$/i.test(name);

/** "CPA $70, target $45" and "mobile CPA $60, desktop CPA $30". */
function costTargets(text: string): string[] {
  const plain = text.replace(/["“][^"”]*["”]/g, ' ');
  const cpas = [...plain.matchAll(new RegExp(String.raw`(?:([a-z]+) )?\bcpa\b(?: is| of)? ([$€£₹])\s?${NUM}(?!\s?[-–]\s?\d)`, 'gi'))].filter((m) => !/^(?:target|goal|max|usual|want)$/i.test(m[1] ?? ''));
  const target = new RegExp(String.raw`\b(?:target(?: cpa)?|want|goal)(?: is| of)? ([$€£₹])\s?${NUM}(?![\d,.]*\d|\s?(?:a|per|\/)\s?(?:day|week|month|year))`, 'i').exec(plain);
  const out: string[] = [];
  if (cpas.length === 1 && target) {
    const now = value(cpas[0][3]);
    const goal = value(target[2]);
    const cur = target[1];
    out.push(now > goal
      ? `Cost per result is ${money(cur, now)}, the target is ${money(cur, goal)}: it must fall by ${money(cur, now - goal)}, which is ${Math.round(((now - goal) / now) * 100)}%.`
      : `Cost per result is ${money(cur, now)}, already at or under the target of ${money(cur, goal)}: raise the budget step by step.`);
  }
  // "A: $50 a day, ROAS 4. B: $50 a day, ROAS 1.2."
  const marks = text.split(/\n|;|(?<=[a-z0-9%])[.,]\s+(?=[A-Z])(?!ROAS|CPA|CPC|CTR)/).flatMap((line) => {
    const roas = /\broas (?:of |is )?(\d+(?:\.\d+)?)(?!\s?%)/i.exec(line);
    const cpa = new RegExp(String.raw`\bcpa (?:of |is )?([$€£₹])\s?${NUM}`, 'i').exec(line);
    const name = nameOf(line).replace(/\b(?:cpa|roas)\b.*/i, '').trim();
    if (!name || name === 'Total' || /^(?:want|target|goal)/i.test(name)) return [];
    if (roas) return [{ name, good: Number(roas[1]), say: `ROAS ${roas[1]}`, kind: 'roas' }];
    return cpa ? [{ name, good: -value(cpa[2]), say: `${money(cpa[1], value(cpa[2]))} per result`, kind: 'cpa' }] : [];
  });
  if (marks.length > 1 && !marks.some((m) => isTime(m.name)) && marks.every((m) => m.kind === marks[0].kind) && new Set(marks.map((m) => m.good)).size > 1) {
    const order = [...marks].sort((a, b) => b.good - a.good);
    out.push(`DECISION: from best to worst: ${order.map((m) => `${m.name} (${m.say})`).join(', ')}. Money moves from ${order[order.length - 1].name} to ${order[0].name}. The total stays the same, and nothing else loses money.`);
  } else if (cpas.length === 2 && cpas.every((m) => m[1])) {
    const [a, b] = [...cpas].sort((x, y) => value(x[3]) - value(y[3]));
    if (value(a[3]) < value(b[3])) out.push(`DECISION: ${a[1]} costs ${money(a[2], value(a[3]))} per result and gets more. ${b[1]} costs ${money(b[2], value(b[3]))}, ${(value(b[3]) / value(a[3])).toFixed(1)} times as much, and gets a lower bid.`);
  }
  return out;
}

const one = (re: string, s: string) => {
  const m = new RegExp(re, 'i').exec(s);
  return m ? value(m[1]) : undefined;
};
const M = String.raw`[$€£₹]\s?${NUM}`;

/** Is the month's budget on track, and what a daily budget can bring. */
function planSums(text: string): string[] {
  const cur = /[$€£₹]/.exec(text)?.[0];
  if (!cur) return [];
  const out: string[] = [];
  const month = one(String.raw`${M}\s?(?:a|per|\/)\s?month`, text);
  const day = one(String.raw`\bday (\d{1,2})\b`, text);
  const spent = one(String.raw`\bspent ${M}`, text);
  if (month && day && day < 30 && spent) {
    const left = 30 - day;
    out.push(
      `Budget ${money(cur, month)} a month. By day ${day} the plan is ${money(cur, month)} x ${day} / 30 = ${money(cur, (month * day) / 30)}, spent ${money(cur, spent)}. At this speed the month ends at ${money(cur, (spent / day) * 30)}.`,
      spent < month ? `Left: ${money(cur, month - spent)} for ${left} days = ${money(cur, (month - spent) / left)} a day.` : 'The budget of the month is used up.',
    );
  }
  const daily = one(String.raw`${M}\s?(?:a|per|\/)\s?day`, text);
  const cpc = one(String.raw`\bcpc\b[^\d$€£₹]{0,10}${M}`, text);
  const rate = one(String.raw`convert\w*[^\d]{0,12}(\d+(?:\.\d+)?)\s?%`, text) ?? one(String.raw`(\d+(?:\.\d+)?)\s?%\s?conver`, text);
  if (daily && cpc && rate) {
    const clicks = (daily / cpc) * 30;
    const sales = (clicks * rate) / 100;
    const worth = one(String.raw`\b(?:sale|order|customer)s? (?:is |are )?worth ${M}`, text);
    out.push(`In 30 days: ${money(cur, daily)} x 30 = ${money(cur, daily * 30)} spend; / ${money(cur, cpc)} per click = ${Math.round(clicks)} clicks; x ${rate}% = ${Math.round(sales)} sales; cost per sale ${money(cur, cpc)} / ${rate}% = ${money(cur, (cpc * 100) / rate)}.`);
    if (worth) {
      const profit = worth - (cpc * 100) / rate;
      out.push(`A sale is worth ${money(cur, worth)}, so each sale leaves ${profit < 0 ? '-' : ''}${money(cur, Math.abs(profit))} after ad costs.`);
    }
  }
  const total = one(String.raw`^\D{0,20}${M}(?!\s?(?:a|per|\/)\s?day)`, text);
  const order = one(String.raw`${M} (?:average )?(?:order|sale)\b`, text) ?? one(String.raw`average order (?:value )?${M}`, text);
  if (!daily && total && cpc && rate && order) {
    const clicks = total / cpc;
    const line = (name: string, r: number) => {
      const n = (clicks * r) / 100;
      return `${name} at ${Number(r.toFixed(2))}%: ${n.toFixed(1)} orders, revenue ${money(cur, n * order)}, ROAS ${((n * order) / total).toFixed(2)}`;
    };
    out.push(`${money(cur, total)} / ${money(cur, cpc)} = ${Math.round(clicks)} clicks. ${line('Low', rate * 0.75)}. ${line('Expected', rate)}. ${line('High', rate * 1.25)}.`);
  }
  return out;
}

/** "Last week: CTR 4%, CPA $30. This week: CTR 2.5%, CPA $48." */
function periods(text: string): string[] {
  const part = (when: string) => new RegExp(String.raw`\b${when} (week|month|quarter|year)\b([\s\S]*?)(?=\b(?:this|last|previous) (?:week|month|quarter|year)\b|$)`, 'i').exec(text);
  const before = part('(?:last|previous)');
  const now = part('this');
  if (!before || !now || before[1].toLowerCase() !== now[1].toLowerCase()) return [];
  const read = (s: string) => new Map([...s.matchAll(/\b(ctr|cpa|cpc|cpm|roas|frequency|impression share|conversion rate|open rate|click rate)(?: is| was| of|:)? ([$€£₹]?)\s?(\d[\d,]*(?:\.\d+)?)(\s?%)?/gi)]
    .map(([, name, cur, n, pct]) => [name.toLowerCase(), { cur, n: value(n), pct: Boolean(pct) }] as const));
  const [old, fresh] = [read(before[2]), read(now[2])];
  if (![...fresh.keys()].some((k) => old.has(k))) return [];
  const show = (v: { cur: string; n: number; pct: boolean }) => (v.cur ? money(v.cur, v.n) : `${v.n}${v.pct ? '%' : ''}`);
  const label = (k: string) => (k.length < 5 ? k.toUpperCase() : k.charAt(0).toUpperCase() + k.slice(1));
  const unit = now[1].toLowerCase();
  return [...new Set([...old.keys(), ...fresh.keys()])].map((k) => {
    const [a, b] = [old.get(k), fresh.get(k)];
    if (!b) return `${label(k)}: last ${unit} ${a ? show(a) : ''}, this ${unit} not given`;
    if (!a) return `${label(k)}: last ${unit} not given, this ${unit} ${show(b)}`;
    const gap = a.n ? ((b.n - a.n) / a.n) * 100 : 0;
    const change = Math.sign(gap) * Math.round(Math.abs(gap));
    return `${label(k)}: last ${unit} ${show(a)}, this ${unit} ${show(b)}, ${change ? `${change > 0 ? 'up' : 'down'} ${Math.abs(change)}%` : 'no change'}`;
  });
}

/** One line for each ad, campaign or keyword, then the best and the worst. Empty when unsure. */
export function rowFacts(text: string): string[] {
  const rows = rowsOf(text);
  if (!rows.length) return [...periods(text), ...rates(text), ...costTargets(text), ...planSums(text)];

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
  if (rows.length > 1 && paid.length && !rows.some((r) => isTime(r.name))) {
    const cost = (r: Row) => r.spend / (r.results as number);
    const worst = wasted.length ? wasted.map((r) => r.name).join(' and ') : paid.length > 1 && cost(paid[paid.length - 1]) >= 1.5 * cost(paid[0]) ? paid[paid.length - 1].name : '';
    lines.push(`DECISION: keep ${paid[0].name} and give it more budget.${worst ? ` Stop or rewrite ${worst} first.` : ''}`);
  }
  return [...lines, ...costTargets(text), ...planSums(text)];
}
