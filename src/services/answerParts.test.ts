import { expect, test } from 'bun:test';
import { missingParts, tidyAnswer } from './answerParts';

test('names the parts that were asked for and left out, from real answers', () => {
  const ask = 'Subject up to 50 characters; email under 110 words; a follow-up for three days later.';
  expect(missingParts('Subject: Empty slots\nEmpty slots mean lost revenue.', ask)).toEqual(['Follow-up']);
  expect(missingParts('Gift the Glow\nShop Now\nVisual: candles', 'One ad: primary text, headline up to 40 characters, button and image idea.')).toEqual(['Primary text', 'Headline', 'Button']);
  expect(missingParts('The short text.', 'The short text only.')).toEqual([]);
});
test('counts letters itself', () => {
  expect(tidyAnswer('Wide-fit shoes for $79. (144 characters)')).toBe('Wide-fit shoes for $79. (23 characters)');
  expect(tidyAnswer('| Title | Character Count | Why |\n|--|--|--|\n| $5 a Day | 45 | Short |')).toContain('| $5 a Day | 8 | Short |');
  expect(tidyAnswer('**Bio:** Vegan cakes from Oslo\n**Character count:** 147')).toBe('**Bio:** Vegan cakes from Oslo\n**Character count:** 21');
  expect(tidyAnswer('Headlines (up to 30 characters)')).toBe('Headlines (up to 30 characters)');
});
test('drops assumptions that say nothing and keeps the real ones', () => {
  expect(tidyAnswer('Plan\n\n**Assumed:** All metrics are accurate.')).toBe('Plan');
  expect(tidyAnswer('Plan\nAssumed: a margin of 30%.')).toBe('Plan\nAssumed: a margin of 30%.');
});
