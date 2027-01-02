import { expect, test } from 'bun:test';
import { resultsTable, rowFacts } from './rowFacts';

test('keywords with and without conversions', () => {
  expect(rowFacts('running shoes, $210, 180 clicks, 6 conversions\nfree running plan, $95, 120 clicks, 0 conversions\nwide fit trainers, $64, 88 clicks, 7 conversions')).toEqual([
    'running shoes: $210 / 180 clicks = $1.17 per click; $210 / 6 = $35 per conversion; 6 / 180 = 3.3% of clicks became a conversion',
    'free running plan: $95 / 120 clicks = $0.79 per click; $95 spent with no conversion at all',
    'wide fit trainers: $64 / 88 clicks = $0.73 per click; $64 / 7 = $9.14 per conversion; 7 / 88 = 8.0% of clicks became a conversion',
    'Lowest cost per conversion: wide fit trainers ($9.14). Highest: running shoes ($35).',
    'Spent without any conversion: $95 (free running plan).',
  ]);
});
test('a price inside the ad text is not the spend', () => {
  expect(rowFacts('Ad 2: "Shoes on sale" - spend $280, 190 clicks, CTR 0.9%, 3 sales\nAd 3: "Wide-fit trainers, $79" - spend $150, 205 clicks, 11 sales').at(-1)).toBe('Lowest cost per sale: Ad 3 ($13.64). Highest: Ad 2 ($93.33).');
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
