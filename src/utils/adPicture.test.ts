import { expect, test } from 'bun:test';
import { adParts } from './adParts';
import { priceIn, shortLine, wordsFor } from './adPicture';
import { postParts } from './resultLayout';

test('the price is the one in the text, or nothing', () => {
  expect(priceIn('Handmade candles for $24 each, was $30')).toBe('$24');
  expect(priceIn('Only ₹1,299 today')).toBe('₹1,299');
  expect(priceIn('From 49.50 EUR')).toBe('49.50 EUR');
  expect(priceIn('60-day free returns')).toBe('');
});

test('a headline is whole words and fits on a picture', () => {
  expect(shortLine('**Wide shoes.** More text')).toBe('Wide shoes');
  const long = shortLine('Freshly kneaded dough at five in the morning brings the magic of croissants to life');
  expect(long.length).toBeLessThanOrEqual(60);
  expect('Freshly kneaded dough at five in the morning brings the magic of croissants to life'.startsWith(`${long} `)).toBe(true);
});

test('words come from the ad or the caption', () => {
  const ad = '**Primary text:** Soy candles, $24 each.\n**Headline:** Handmade Soy Candles\n**Button:** Shop Now';
  expect(wordsFor(ad, adParts(ad), null)).toEqual({ headline: 'Handmade Soy Candles', price: '$24', button: 'Shop Now' });
  const post = '5 am in our bakery.\nCome in.\n\n#Bread #Local';
  expect(wordsFor(post, null, postParts(post)).headline).toBe('5 am in our bakery');
});

test('an offer goes on the picture when there is no price', () => {
  expect(wordsFor('Get 20% off your first facial', null, null).price).toBe('20% OFF');
  expect(wordsFor('Get 20% off, now $39', null, null).price).toBe('$39');
  expect(wordsFor('Comfortable shoes', null, null).price).toBe('');
});
