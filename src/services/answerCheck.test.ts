import { expect, test } from 'bun:test';
import { checkedRun, endsInCutTable, unusedFigures } from './answerCheck';

const ok = (text: string) => ({ success: true, outputs: [text] });
const given = { text: 'Gym wear flash sale', isCopy: true };

test('a clean answer runs once', async () => {
  let runs = 0;
  const a = await checkedRun(async () => { runs++; return ok('Gym wear sale, today only.'); }, given);
  expect([runs, a.outputs]).toEqual([1, ['Gym wear sale, today only.']]);
});
test('a made-up offer runs once more, naming the offer', async () => {
  const asked: string[] = [];
  const a = await checkedRun(async (add) => { asked.push(add); return ok(add ? 'Gym wear sale.' : 'Up to 50% off gym wear.'); }, given);
  expect(asked[1]).toContain('Up to 50% off');
  expect(a.outputs).toEqual(['Gym wear sale.']);
});
test('what stays wrong is shown to the user', async () => {
  const a = await checkedRun(async () => ok('Free shipping. 2 x 3 = 9'), given);
  expect(a.outputs[0]).toContain('**Not in your details, check before you use it:** Free shipping');
  expect(a.outputs[0]).toContain('2 x 3 comes to 6');
});
test('a failed second run keeps the first answer', async () => {
  let n = 0;
  const a = await checkedRun(async () => (n++ ? { success: false, outputs: [] } : ok('Up to 50% off.')), given);
  expect(a.success).toBe(true);
});
test('reports may talk about percentages', async () => {
  let runs = 0;
  await checkedRun(async () => { runs++; return ok('Aim for a 20% lift.'); }, { ...given, isCopy: false });
  expect(runs).toBe(1);
});

test('sees tables the server cut, from real answers', () => {
  expect(endsInCutTable('| Date | Channel |\n|')).toBe(true);
  expect(endsInCutTable('| A | B | C |\n|--|--|--|\n| ')).toBe(true);
  expect(endsInCutTable('| A | B | C |\n|--|--|--|\n| 2027-01-09 |')).toBe(true);
  expect(endsInCutTable('| A | B |\n|--|--|\n| 1 | 2 |')).toBe(false);
  expect(endsInCutTable('| A | B |\n|--|--|\n| 1 | 2 |\n\nDone.')).toBe(false);
  expect(endsInCutTable('| A | B | C |\n| 1 | 2 | 3 |\n|--|--|')).toBe(false);
});
test('an answer that stays cut is an error, not a result', async () => {
  const a = await checkedRun(async () => ok('| Date | Channel |\n|'), given);
  expect(a).toMatchObject({ success: false, outputs: [] });
});

test('an offer in a plan gets a note without a second run', async () => {
  let runs = 0;
  const a = await checkedRun(async () => { runs++; return ok('Week 1: 20% off for new buyers.'); }, { ...given, isCopy: false });
  expect(runs).toBe(1);
  expect(a.outputs[0]).toContain('check before you use it:** 20% off');
});

test('an answer that uses none of the figures runs again with them', async () => {
  const asked: string[] = [];
  const g = { text: 'Site converts 1%, ads CPA $50, email opens 18%.', isCopy: false };
  const a = await checkedRun(async (add) => { asked.push(add); return ok(add ? 'CPA $50 is the weak spot.' : 'Improve your landing page.'); }, g);
  expect(asked[1]).toContain('1%, $50, 18%');
  expect(a.outputs).toEqual(['CPA $50 is the weak spot.']);
  expect(unusedFigures('Explain it simply.', 'for a 14-year-old')).toEqual([]);
});
test('worn words in an ad are written again, never shown as a warning', async () => {
  let runs = 0;
  const a = await checkedRun(async () => { runs++; return ok('Unlock a seamless workout.'); }, given);
  expect([runs, a.outputs]).toEqual([2, ['Unlock a seamless workout.']]);
});

test('a made-up offer in an ad inside a report runs again', async () => {
  let runs = 0;
  const a = await checkedRun(async () => ok(runs++ ? '**Headline:** Shoes on sale' : '**Headline:** 30% off shoes'), { text: 'Shoes on sale', isCopy: false });
  expect([runs, a.outputs]).toEqual([2, ['**Headline:** Shoes on sale']]);
});

test('asking for data that is already there runs again', async () => {
  let runs = 0;
  const a = await checkedRun(async () => ok(runs++ ? 'Cut the $95 keyword.' : 'To do this I need:\n- clicks'), { text: 'free plan, $95, 120 clicks, 0 conversions\nshoes, $210, 180 clicks, 6 conversions', isCopy: false });
  expect([runs, a.outputs]).toEqual([2, ['Cut the $95 keyword.']]);
});

test('an empty server answer is tried once more, other errors are not', async () => {
  const fail = (error: string) => async () => { runs++; return runs === 1 ? { success: false, outputs: [] as string[], error } : ok('**DECISION:** Keep Ad 1.'); };
  let runs = 0;
  expect((await checkedRun(fail('The server returned an empty response.'), given)).outputs).toEqual(['Keep Ad 1.']);
  runs = 0;
  expect((await checkedRun(fail('Quota used up.'), given)).success).toBe(false);
  expect(runs).toBe(1);
});

test('a discount that stays made up becomes a blank in an ad, and stays an idea in a plan', async () => {
  const run = (t: string, isCopy: boolean) => checkedRun(async () => ok(t), { text: 'Shoes', isCopy }).then((a) => a.outputs[0]);
  expect(await run('**Headline:** Get 20% off shoes', false)).toBe('**Headline:** Get [your offer] shoes');
  expect(await run('Week 2: try 15% off for members.', false)).toContain('try 15% off');
});

test('quote marks around a whole ad line are dropped', async () => {
  const a = await checkedRun(async () => ok('**Headline:** "Order two, keep one"\n**Button:** "Shop now"\nShe said "yes" twice.'), given);
  expect(a.outputs[0]).toBe('**Headline:** Order two, keep one\n**Button:** Shop now\nShe said "yes" twice.');
});

test('the best ad stays on even when the AI keeps saying rest', async () => {
  const g = { text: 'Ad 1 - spend $320, 410 clicks, 14 sales\nAd 3 - spend $150, 205 clicks, 11 sales', isCopy: false };
  const asked: string[] = [];
  const a = await checkedRun(async (add) => { asked.push(add); return ok('| Ad | Decision | Cost |\n|--|--|--|\n| Ad 1 | Keep | $22.86 |\n| Ad 3 | Rest | $13.64 |\n\n**Headline:** Save 20% this week'); }, g);
  expect(asked[1]).toContain('Ad 3 has the best result');
  expect(a.outputs[0]).toMatch(/Corrected by the app:[^]*Ad 3 has the best result: keep it and give it more budget/);
  expect(a.outputs[0]).toContain('**Headline:** [your offer] this week');
});

test('a made-up price in an ad inside a report becomes a blank, the same amount in the plan stays', async () => {
  const a = await checkedRun(async () => ok('Move $39 to Ad 3.\n**Headline:** Shoes as low as $39 today.'), { text: 'Shoes ad, CTR 0.9%', isCopy: false });
  expect(a.outputs[0]).toBe('Move $39 to Ad 3.\n**Headline:** Shoes as low as [your price] today.');
});
