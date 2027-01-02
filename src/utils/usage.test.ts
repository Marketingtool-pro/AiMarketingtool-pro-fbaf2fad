import { describe, expect, test } from 'bun:test';
import { limitMessage, usageNow } from './usage';

const at = (s: string) => new Date(s);
const free = (used: number, credits = 0) => ({ subscription: 'free', generationsUsed: used, credits });

describe('free week', () => {
  test('3 a day, and a new day gives 3 more', () => {
    const first = usageNow(free(0), {}, null, at('2027-01-02T10:00:00Z'));
    expect(first.left).toBe(3);
    const prefs = { usage: first.record };
    expect(usageNow(free(3), prefs, null, at('2027-01-02T20:00:00Z')).left).toBe(0);
    expect(usageNow(free(3), prefs, null, at('2027-01-03T10:00:01Z')).left).toBe(3);
  });
  test('ends after 7 days', () => {
    const prefs = { usage: usageNow(free(0), {}, null, at('2027-01-02T10:00:00Z')).record };
    expect(usageNow(free(0), prefs, null, at('2027-01-09T09:59:00Z')).left).toBe(3);
    const over = usageNow(free(2), prefs, null, at('2027-01-09T10:00:00Z'));
    expect(over.left).toBe(0);
    expect(limitMessage(over, 'free')).toContain('free week is over');
  });
  test('an account blocked by the old lifetime limit of 3 can work again', () => {
    expect(usageNow(free(3), {}, null, at('2027-01-02T10:00:00Z')).left).toBe(3);
  });
});

describe('paid month', () => {
  const pro = (used: number, credits = 0) => ({ subscription: 'pro', generationsUsed: used, credits });
  test('renews on the 1st', () => {
    const prefs = { usage: { period: '2027-01', limit: 500, creditsUsed: 0 } };
    expect(usageNow(pro(500), prefs, null, at('2027-01-31T23:59:00Z')).left).toBe(0);
    expect(usageNow(pro(500), prefs, null, at('2027-02-01T00:00:00Z')).left).toBe(500);
  });
  test('buying a plan starts with its full allowance', () => {
    const prefs = { usage: { period: 'free-2', limit: 3, creditsUsed: 0, trialStart: '2027-01-01T00:00:00Z' } };
    expect(usageNow(free(3), prefs, 'starter', at('2027-01-02T10:00:00Z')).left).toBe(200);
  });
  test('bought credits are spent once, not given back every month', () => {
    const prefs = { usage: { period: '2027-01', limit: 500, creditsUsed: 0 } };
    expect(usageNow(pro(560, 100), prefs, null, at('2027-01-20T00:00:00Z')).left).toBe(40);
    const feb = usageNow(pro(560, 100), prefs, null, at('2027-02-02T00:00:00Z'));
    expect(feb.left).toBe(540);
    const mar = usageNow(pro(540, 100), { usage: feb.record }, null, at('2027-03-02T00:00:00Z'));
    expect(mar.left).toBe(500);
  });
});

test('credits still work after the free week', () => {
  const prefs = { usage: { period: 'free-over', limit: 0, creditsUsed: 0, trialStart: '2026-01-01T00:00:00Z' } };
  expect(usageNow(free(30, 100), prefs, null, at('2027-01-02T00:00:00Z')).left).toBe(70);
});

test('the top plan has no limit', () => {
  expect(usageNow({ subscription: 'enterprise', generationsUsed: 9 }, {}).unlimited).toBe(true);
});
