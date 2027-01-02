import { expect, test } from 'bun:test';
import { adsIn } from './adsIn';

const plan = `**Budget:** $15 a day

**Ad 1:**
**Primary text:** Get 20% off your first facial.
**Headline:** 20% Off Facials
**Button:** Learn More

**Ad 2:**

**Headline:** First Facial Discount

**Description:** Until Friday in Austin.

**Button:** Book Now

**Launch Checklist:**
1. Set the objective.`;

test('ads inside a plan are cut out in order, and the rest stays', () => {
  const c = adsIn(plan);
  expect(c.map((x) => x.kind)).toEqual(['text', 'ad', 'ad', 'text']);
  expect(c[1]).toMatchObject({ ad: { title: 'Ad 1', headline: '20% Off Facials', primary: 'Get 20% off your first facial.', button: 'Learn More' } });
  expect(c[2]).toMatchObject({ ad: { title: 'Ad 2', headline: 'First Facial Discount', primary: 'Until Friday in Austin.' } });
  expect(c[3]).toMatchObject({ text: '**Launch Checklist:**\n1. Set the objective.' });
});
test('a finding about a headline is not an ad', () => {
  const audit = '**Headline:** Too long, 42 characters.\n**Description:** Says nothing about price.\n\n| a | b |\n|--|--|\n| 1 | 2 |';
  expect(adsIn(audit)).toEqual([{ kind: 'text', text: audit }]);
});
test('plain text comes back as it is', () => {
  expect(adsIn('Hello\n\nWorld')).toEqual([{ kind: 'text', text: 'Hello\n\nWorld' }]);
});
