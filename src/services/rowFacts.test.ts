import { expect, test } from 'bun:test';
import { resultsTable, rowFacts } from './rowFacts';

test('keywords with and without conversions', () => {
  expect(rowFacts('running shoes, $210, 180 clicks, 6 conversions\nfree running plan, $95, 120 clicks, 0 conversions\nwide fit trainers, $64, 88 clicks, 7 conversions')).toEqual([
    'running shoes: $210 / 180 clicks = $1.17 per click; $210 / 6 = $35 per conversion; 6 / 180 = 3.3% of clicks became a conversion',
    'free running plan: $95 / 120 clicks = $0.79 per click; $95 spent with no conversion at all',
    'wide fit trainers: $64 / 88 clicks = $0.73 per click; $64 / 7 = $9.14 per conversion; 7 / 88 = 8.0% of clicks became a conversion',
    'Lowest cost per conversion: wide fit trainers ($9.14). Highest: running shoes ($35).',
    'Spent without any conversion: $95 (free running plan).',
    'DECISION: keep wide fit trainers and give it more budget. Stop or rewrite free running plan first.',
  ]);
});
test('a price inside the ad text is not the spend', () => {
  expect(rowFacts('Ad 2: "Shoes on sale" - spend $280, 190 clicks, CTR 0.9%, 3 sales\nAd 3: "Wide-fit trainers, $79" - spend $150, 205 clicks, 11 sales').at(-2)).toBe('Lowest cost per sale: Ad 3 ($13.64). Highest: Ad 2 ($93.33).');
});
test('campaigns in one sentence each', () => {
  expect(rowFacts('Campaign A: $300, 12 sales. Campaign B: $280, 2 sales, frequency 5.')[1]).toBe('Campaign B: $280 / 2 = $140 per sale');
});
test('says nothing when the money is a price, a budget or a target', () => {
  for (const t of [
    'Mug $30, 12 sales a week', 'Backpack $120\nBottle $20, 40 orders', 'Yoga class ad, CTR 1.1%, $20 a day. Want more sign-ups.',
    'Site converts 1%, ads CPA $50, email opens 18%.', 'Dentist, $1,200 a month, 2 campaigns, 30 leads', 'Baby clothes ads, ROAS target 4, $60 a day',
  ]) expect([t, rowFacts(t)]).toEqual([t, []]);
});

test('each line gets a name a person would use', () => {
  const names = (t: string) => rowFacts(t).map((l) => l.split(':')[0]);
  expect(names('For my boss: May spend $900, 30 leads. April $850, 24 leads.').slice(0, 2)).toEqual(['May', 'April']);
  expect(names('Spend $1,200, CTR 0.8%, CPC $1.90, 20 sales')).toEqual(['Total']);
  expect(names('10,000 visits, 60 orders, $4,000 spend')).toEqual(['Total']);
});

test('the same results as a table', () => {
  expect(resultsTable('Campaign A: $300, 12 sales. Campaign B: $280, 0 sales.').split('\n').slice(2)).toEqual(['| Name | Spent | Per sale |', '|--|--|--|', '| Campaign A | $300 | $25 |', '| Campaign B | $280 | none |']);
  expect(resultsTable('Explain compound interest')).toBe('');
});

test('the decision follows the numbers, and months are never stopped', () => {
  expect(rowFacts('Campaign A: $300, 12 sales. Campaign B: $280, 2 sales.').at(-1)).toBe('DECISION: keep Campaign A and give it more budget. Stop or rewrite Campaign B first.');
  expect(rowFacts('May: spend $400, 15 sales. June: $520, 14 sales.').join()).not.toContain('DECISION');
});
test('rates without money, and costs against a target', () => {
  expect(rowFacts('In-market "Home": 400 clicks, 6 leads. Remarketing: 90 clicks, 9 leads.').at(-1)).toBe('DECISION: Remarketing converts best and gets more. In-market converts worst and gets less.');
  expect(rowFacts('CTR 2%, CPA $70, target $45, three ads, no negatives.')).toEqual(['Cost per result is $70, the target is $45: it must fall by $25, which is 36%.']);
  expect(rowFacts('Mobile CPA $60, desktop CPA $30, manual CPC.')).toEqual(['DECISION: desktop costs $30 per result and gets more. Mobile costs $60, 2.0 times as much, and gets a lower bid.']);
});

test('a small gap is not a winner, and a monthly budget is not a cost target', () => {
  expect(rowFacts('A: 500 clicks, 20 sign-ups. B: 480 clicks, 17 sign-ups.').at(-1)).toContain('no winner yet');
  expect(rowFacts('CPA $25, spending $1,000, want $3,000 a month')).toEqual([]);
});

test('pace of a monthly budget and what a daily budget brings', () => {
  expect(rowFacts('$3,000 a month, day 12, spent $1,700.')).toEqual([
    'Budget $3,000 a month. By day 12 the plan is $3,000 x 12 / 30 = $1,200, spent $1,700. At this speed the month ends at $4,250.',
    'Left: $1,300 for 18 days = $72.22 a day.',
  ]);
  expect(rowFacts('$40 a day, CPC about $2, page converts at 3%, sale worth $90.')).toEqual([
    'In 30 days: $40 x 30 = $1,200 spend; / $2 per click = 600 clicks; x 3% = 18 sales; cost per sale $2 / 3% = $66.67.',
    'A sale is worth $90, so each sale leaves $23.33 after ad costs.',
  ]);
  expect(rowFacts('Brand: $300, 25 conversions. Display: $800, 2 conversions.').at(-1)).toBe('DECISION: keep Brand and give it more budget. Stop or rewrite Display first.');
});

test('a slightly dearer campaign is not stopped', () => {
  expect(rowFacts('Google: $400, 20 leads. Meta: $300, 18 leads.').at(-1)).toBe('DECISION: keep Meta and give it more budget.');
});
