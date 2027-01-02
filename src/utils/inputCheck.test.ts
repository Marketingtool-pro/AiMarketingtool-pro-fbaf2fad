import { expect, test } from 'bun:test';
import { createRequire } from 'node:module';
import { missingData } from './inputCheck';

const tools = createRequire(import.meta.url)('../data/tools.js') as { slug: string; formFields: { placeholder?: string }[] }[];
const hint = (slug: string) => tools.find((t) => t.slug === slug)?.formFields[0].placeholder;

test('a request without data is stopped for every tool that reads pasted data', () => {
  for (const t of tools) {
    const h = t.formFields[0]?.placeholder ?? '';
    if (/^(paste|list|describe)/i.test(h) && !/keyword(s)? (per|list|\()/i.test(h) && !/^paste (one|your) keyword/i.test(h)) {
      expect([t.slug, missingData(h, 'check my ads')]).toEqual([t.slug, h.trim()]);
    }
  }
});
test('results without one number are stopped', () => {
  expect(missingData(hint('placement-audit'), 'my placements are not working well at all')).not.toBeNull();
});
test('real data goes through', () => {
  expect(missingData(hint('placement-audit'), 'Mobile app Puzzle Fun, $140, 600 clicks, 0 conversions')).toBeNull();
  expect(missingData(hint('ad-audit-tool'), 'Shoes on sale. Buy now. Free returns.')).toBeNull();
  expect(missingData(hint('keyword-cluster-generator'), 'shoes')).toBeNull();
});
test('tools that write from an idea are never stopped', () => {
  expect(missingData(hint('ai-ads-generator'), 'candles')).toBeNull();
});
