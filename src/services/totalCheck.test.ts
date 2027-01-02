import { expect, test } from 'bun:test';
import { wrongTotals } from './totalCheck';

test('adds up the columns again, from real answers', () => {
  expect(wrongTotals('| Campaign | Now | Tomorrow |\n|--|--|--|\n| A | 40 | 52 |\n| B | 40 | 12 |\n| C | 20 | 20 |\n| Total | 100 | 100 |')).toEqual(['the column "Tomorrow" adds up to 84, not 100']);
  expect(wrongTotals('| Date | Channel | Budget |\n|--|--|--|\n| May 1 | Email | $500 |\n| May 2 | Ad | $350 |\n| **Total** | | **$600** |')).toEqual(['the column "Budget" adds up to 850, not 600']);
});
test('right totals, rates and text are left alone', () => {
  expect(wrongTotals('| Channel | Spend | CPA | Sales |\n|--|--|--|--|\n| Meta | $1,000 | $50 | 20 |\n| Google | $500 | $25 | 20 |\n| Total | $1,500 | $37.50 | 40 |')).toEqual([]);
  expect(wrongTotals('| A | New |\n|--|--|\n| x | TBD |\n| y | 5 |\n| Total | 9 |')).toEqual([]);
});
