import { expect, test } from 'bun:test';
import { unbackedClaims } from './claimCheck';

test('finds offers and proof the user never gave, from real answers', () => {
  expect(unbackedClaims('Up to 50% OFF on all gym wear!', 'Flash sale on gym wear, 24 hours')).toEqual(['Up to 50% OFF']);
  expect(unbackedClaims('**100% satisfaction guaranteed!** Eco-friendly candles.', 'Soy candles, $24')).toEqual(['100%', 'satisfaction guaranteed', 'Eco-friendly']);
  expect(unbackedClaims('Get your first week free. Free trial inside.', 'Yoga class')).toEqual(['Free trial']);
});
test('accepts what the user said, in their own or similar words', () => {
  const given = 'Handmade soy candles, $24, free shipping over $50, 20% off until Friday, organic cotton wick, 1,200 customers';
  expect(unbackedClaims('Free returns on every bag.', 'Backpack, free 30-day returns')).toEqual([]);
  expect(unbackedClaims('Save 20% today. $24 each. Free shipping over $50. Organic wick. Loved by 1200 customers.', given)).toEqual([]);
});
test('plain writing has no claims', () => {
  expect(unbackedClaims('Your feet stay dry. Sizes 5 to 13. Shop now.', 'Shoes')).toEqual([]);
});
