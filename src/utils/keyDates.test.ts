import { expect, test } from 'bun:test';
import { keyDates } from './keyDates';

test('the moving holidays fall on the real dates', () => {
  const d = keyDates(new Date('2027-01-02T12:00:00Z')).join('\n');
  expect(keyDates(new Date('2027-01-02T12:00:00Z'), true)).toContain("Mother's Day: 2027-03-07");
  for (const x of ['Easter Sunday: 2027-03-28', "Mother's Day: 2027-05-09", 'Black Friday: 2027-11-26', 'Cyber Monday: 2027-11-29']) expect(d).toContain(x);
});
test('starts from today', () => {
  expect(keyDates(new Date('2027-12-01T12:00:00Z'))[0]).toBe('Christmas Day: 2027-12-25');
});
