import { describe, expect, test } from 'bun:test';
import { adParts } from './adParts';

// The first answer is a real one from the live server, 2 Jan 2027.
const real =
  '**Ad 2: Perfect Gift**  \nPrimary Text: Searching for the ideal gift? Our handmade soy candles are the answer!  \nHeadline: Gift Happiness  \nDescription: 30-day returns  \nButton: Buy Now  \nImage/Video: Wrapped candles with gift tags.';

describe('ad parts', () => {
  test('reads a real answer', () => {
    expect(adParts(real)).toEqual({
      title: 'Perfect Gift',
      primary: 'Searching for the ideal gift? Our handmade soy candles are the answer!',
      headline: 'Gift Happiness',
      description: '30-day returns',
      button: 'Buy Now',
      picture: 'Wrapped candles with gift tags.',
      rest: '',
    });
  });
  test('reads headings, bold labels and text on the next lines', () => {
    const ad = adParts('### Angle: Slow evenings\n\n**Primary text:**\nLine one.\n\nLine two.\n\n**Headline:** Six scents, $24\n**Call to action:** Shop now\n\nAssumed: ships to the US.');
    expect(ad).toMatchObject({ title: 'Slow evenings', primary: 'Line one.\n\nLine two.', headline: 'Six scents, $24', button: 'Shop now', rest: 'Assumed: ships to the US.' });
  });
  test('reads a real answer without the "Primary text" label', () => {
    const ad = adParts('**Angle 1: The Perfect Gift**  \nSix scents, $24 each.  \n**Headline:** Sweet Scents  \n**Button:** Shop Now');
    expect(ad).toMatchObject({ primary: 'Six scents, $24 each.', headline: 'Sweet Scents', button: 'Shop Now' });
    expect(ad?.title).toBe('The Perfect Gift');
  });
  test('leaves tables, several ads and plain posts alone', () => {
    expect(adParts('| Ad | Fix |\n|---|---|\n| A | B |')).toBeNull();
    expect(adParts(`${real}\n\n${real}`)).toBeNull();
    expect(adParts('**Caption 1**\nRise and shine!\n\n#croissant')).toBeNull();
    expect(adParts('Headline: Only this')).toBeNull();
  });
});
