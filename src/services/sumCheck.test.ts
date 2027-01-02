import { expect, test } from 'bun:test';
import { corrections, wrongSums } from './sumCheck';

test('finds wrong sums from real answers', () => {
  expect(corrections(wrongSums('= $80 * 0.0667 = $12.00'))).toEqual(['$80 * 0.0667 comes to 5.34']);
  expect(wrongSums('- CPA: $100 / 1.5 = $26.67')[0].correct).toBeCloseTo(66.67, 1);
  expect(wrongSums('Total: $180 + ($30 * 8) = $180')[0].correct).toBe(420);
});
test('reads the sum after the result', () => {
  expect(wrongSums('Required Price = $11.67 ($8 / (1 - 0.60))')[0].correct).toBeCloseTo(20, 1);
  expect(wrongSums('Required Price = $20.00 ($8 / (1 - 0.60))')).toEqual([]);
  expect(wrongSums('ROAS 4.50 ($5,400 / $1,200), women 45 (25-60)').length).toBeLessThan(2);
});
test('accepts right sums, rounding, units and percentages', () => {
  for (const line of [
    'CPA = $1,200 / 20 sales = **$60**',
    'ROAS: $1,160 / $1,200 = 0.97',
    'Rate: (300 / 10,000) * 100 = 3%',
    'Rate: 60 / 300 = 20%',
    'Current budget = 30 leads * $55 = $1,650',
    '(35 orders / 20 orders) * 100 = 175%',
    '120 + 95 + 300 + 80 + 150 = 745',
    '$4,000 − $3,900 = $100',
    '$2,800 x 1.1 = $3,080',
  ]) expect([line, wrongSums(line)]).toEqual([line, []]);
});
test('ignores dates, ranges and plain text', () => {
  expect(wrongSums('2027-01-03 = 91 days. Open 9-6. Women 25-40. Week 1 = 3 posts. 24/7 support = yes. A/B test')).toEqual([]);
});

test('a percent added to an amount is a share of that amount', () => {
  expect(wrongSums('$30 + 20% = $36')).toEqual([]);
  expect(wrongSums('$50 - 10% = $45')).toEqual([]);
  expect(wrongSums('5% + 10% = 15%')).toEqual([]);
  expect(corrections(wrongSums('$30 + 20% = $40'))).toEqual(['$30 + 20% comes to 36']);
});
