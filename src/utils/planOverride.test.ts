import { describe, expect, test } from 'bun:test';
import { readPlanOverride, serializePlanOverride } from './planOverride';

describe('plan override', () => {
  test('is kept for the account that bought it', () => {
    expect(readPlanOverride(serializePlanOverride('a', 'pro'), 'a')).toEqual({ tier: 'pro', legacy: false });
  });
  test('is not given to another account on the same phone', () => {
    expect(readPlanOverride(serializePlanOverride('a', 'growth'), 'b').tier).toBe('free');
  });
  test('takes over the value older builds stored', () => {
    expect(readPlanOverride('starter', 'a')).toEqual({ tier: 'starter', legacy: true });
  });
  test('ignores missing and broken values', () => {
    for (const raw of [null, '', 'gold', '{', '{"userId":"a","tier":"gold"}', 'null']) {
      expect(readPlanOverride(raw, 'a').tier).toBe('free');
    }
  });
});
