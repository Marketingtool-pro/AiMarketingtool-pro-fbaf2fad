import { expect, test } from 'bun:test';
import { createRequire } from 'node:module';
import { businessFrom } from './businessProfile';
import { AD_TOOL, adToolFor } from './firstAd';

const tools = createRequire(import.meta.url)('../data/tools.js') as { slug: string; formFields: { name: string; required?: boolean }[] }[];

test('no details yet: the person is asked for them first', () => {
  expect(adToolFor(businessFrom({}))).toBeNull();
});

test('My Business fills every required box of the ad tool', () => {
  const go = adToolFor(businessFrom({ business: { name: 'Willow', sells: 'Soy candles, $24', offer: 'Free delivery over $50' } }));
  expect(go?.prefillInputs.mainInput).toBe('Soy candles, $24\nFree delivery over $50');
  const tool = tools.find((t) => t.slug === AD_TOOL);
  expect(tool?.formFields.filter((f) => f.required).map((f) => f.name)).toEqual(['mainInput']);
});

test('a name alone is enough', () => {
  expect(adToolFor(businessFrom({ business: { name: 'Willow' } }))?.prefillInputs.mainInput).toBe('Willow');
});
