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

describe('shapes the AI really wrote', () => {
  const ad = (t: string) => adParts(t);
  it('takes the text above the headline as the ad text when it has no label', () => {
    expect(ad('You left a $120 backpack in your cart. Our free 30-day returns mean you can exchange it.\n\n**Headline:** Size worries?\n**Button:** Shop Now')).toMatchObject({
      title: '', primary: 'You left a $120 backpack in your cart. Our free 30-day returns mean you can exchange it.', headline: 'Size worries?', button: 'Shop Now',
    });
  });
  it('keeps an introduction out of the ad, but does not drop it', () => {
    expect(ad('Soy candles, $24 each.\n\n### Variation 1: Gifting Made Simple\n**Primary Text:** Looking for a gift?\n**Headline:** A candle they will use')).toMatchObject({
      title: 'Gifting Made Simple', primary: 'Looking for a gift?', rest: 'Soy candles, $24 each.',
    });
  });
  it('keeps labels the ad has no place for', () => {
    expect(ad('### Ad Variation 2\n**What to keep:** Free returns\n**Hook:** No hassle\n**Primary text:** Shoes that fit.\n**Headline:** Fit or free return\n**Visual idea:** A runner')).toMatchObject({
      title: '', primary: 'Shoes that fit.', picture: 'A runner', rest: 'What to keep: Free returns\nHook: No hassle',
    });
  });
});
