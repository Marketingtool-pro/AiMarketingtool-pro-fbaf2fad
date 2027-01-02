import { expect, test } from 'bun:test';
import { brokenDecisions } from './decisionCheck';

const ads = 'Ad 1: "Running shoes that last" - spend $320, 410 clicks, 14 sales\nAd 2: "Shoes on sale" - spend $280, 190 clicks, 3 sales\nAd 3: "Wide-fit trainers, $79" - spend $150, 205 clicks, 11 sales';

test('a table that rests the best ad is found, from a real answer', () => {
  expect(brokenDecisions('| Ad | Decision |\n|--|--|\n| Ad 1: "Running shoes that last" | keep |\n| Ad 2: "Shoes on sale" | replace |\n| Ad 3: "Wide-fit trainers, $79" | rest |', ads)).toEqual(['Ad 3 has the best result: keep it and give it more budget']);
  expect(brokenDecisions('| Ad 3 | **Keep** |\n| Ad 2 | Replace |', ads)).toEqual([]);
  expect(brokenDecisions('| Ad 2 | Keep |', ads)).toEqual(['Ad 2 has the worst result: stop or rewrite it first']);
});
test('a rotation plan, other names and plain text are left alone', () => {
  expect(brokenDecisions('| Ad 30 | rest |\nWeek 1: rest Ad 3', ads)).toEqual([]);
  expect(brokenDecisions('| Ad 3 | rest |', 'Yoga class, $20')).toEqual([]);
});
test('works on ROAS lists too', () => {
  const sets = 'Set 1: $210, ROAS 3.1. Set 2: $190, ROAS 0.9. Set 3: $60, ROAS 4.';
  expect(brokenDecisions('| Set 3 | $60 | Reduce budget |', sets)).toHaveLength(1);
  expect(brokenDecisions('| Set 2 | $190 | Move budget away |\n| Set 3 | $60 | Increase budget |', sets)).toEqual([]);
});
