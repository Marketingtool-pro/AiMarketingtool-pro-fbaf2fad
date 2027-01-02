import { expect, test } from 'bun:test';
import { adTalk, buyerText, costAsPrice, falseDeals, falseHurry, inventedFacts, unbackedClaims, unreadPraise, wrongFrame } from './claimCheck';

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
  expect(unbackedClaims('Your feet stay dry. Shop now.', 'Shoes')).toEqual([]);
});

test('finds invented proof and contact details, from real answers', () => {
  const f = (t: string) => inventedFacts(t, 'Home bakery in Leeds, 20 orders a month');
  expect(f("'The best brownies!' ⭐️⭐️⭐️⭐️⭐️").length).toBe(1);
  expect(f('Call us at (123) 456-7890!')).toEqual(['(123) 456-7890']);
  expect(f('Research shows that over 60% of consumers decide on value.')).toEqual(['Research shows']);
  expect(f('"I never thought I could take such photos!" - A Satisfied Student').length).toBe(1);
  expect(f('Join thousands of satisfied customers!')).toEqual(['thousands of satisfied customers']);
});
test('keeps proof the user gave, blanks and plain text', () => {
  expect(inventedFacts('Call (020) 555-1234. Rated 4.6 stars.', 'Phone (020) 555-1234, 4.6 stars')).toEqual([]);
  expect(inventedFacts('"[add customer quote here, one or two sentences]" - [name]. Studies to look for: remote work.', 'x')).toEqual([]);
});

test('finds a changed size range and made-up terms, from real answers', () => {
  const given = 'Wide-fit trainers, $79, sizes 5 to 13, free returns for 60 days';
  expect(unbackedClaims('Sizes 5 to 12. Free returns for 60 days.', given)).toEqual(['Sizes 5 to 12']);
  expect(unbackedClaims('Sizes 5 to 13. Size 5-13.', given)).toEqual([]);
  expect(unbackedClaims('Just send it back, no questions asked.', given, true)).toEqual(['no questions asked']);
});
test('finds reviews and crowds nobody mentioned, but not the advice to add one', () => {
  expect(inventedFacts('60-day free returns and real customer reviews praising comfort.', 'Running shoes')).toEqual(['real customer reviews']);
  expect(inventedFacts('Countless users are smashing their goals.', 'Fitness app')).toEqual(['Countless users']);
  expect(inventedFacts('Proof: 1. Add a customer review or a test result.', 'Running shoes')).toEqual([]);
});

test('an ad cost must not turn into a price, from a real answer', () => {
  const given = '"Shoes on sale. Buy now." CTR 0.9%, CPA $93.';
  expect(costAsPrice('Stylish shoes, starting at just $93!', given)).toHaveLength(1);
  expect(costAsPrice('Bring the CPA down from $93 to $75.', 'Shoes, $93. CPA $93.')).toEqual([]);
  expect(costAsPrice('Lower it from $93 to $75.', 'CPA $93')).toEqual([]);
  expect(costAsPrice('Shoes from just $79.', 'Shoes $79, CPA $20')).toEqual([]);
});

test('another budget and a past year are found, from real answers', () => {
  const now = new Date('2027-01-02');
  expect(wrongFrame('To allocate your $20,000 marketing budget in 2027', '$5,000 a month', now)).toEqual(['"your $20,000 marketing budget", the user gave another amount']);
  expect(wrongFrame('digital marketing trends 2023', 'digital marketing', now)).toEqual(['the year 2023, it is 2027 now']);
  expect(wrongFrame('Your $5,000 budget. Since 2022.', 'since 2022, $5,000', now)).toEqual([]);
});

test('an ad must not show the shopper campaign figures', () => {
  expect(adTalk('**Primary text:** Increase your profits with the best ROAS at 4.\n**Headline:** Warm socks', 'Set 1: ROAS 4')).toHaveLength(1);
  expect(adTalk('| Campaign | ROAS |\nRaise the campaign budget.', 'Set 1: ROAS 4')).toEqual([]);
  expect(adTalk('**Headline:** Lower your CPA', 'We are a PPC agency')).toEqual([]);
});

test('a comparison of two costs is not a price', () => {
  for (const t of ['lower your CPA from $70 towards your target', 'a 20% increase from $70']) expect(costAsPrice(t, 'CPA $70, target $45')).toEqual([]);
  expect(costAsPrice('Shoes from just $70', 'CPA $70, target $45')).toHaveLength(1);
});
test('made-up hurry counts only in text for buyers, and only when nothing supports it', () => {
  const report = '## Plan\nStock is limited stock in theory.\n### Ad Copy\nLimited stock, buy now!';
  expect(buyerText(report, false)).toBe('### Ad Copy\nLimited stock, buy now!');
  expect(falseHurry('Limited stock!', 'Shoes, $69')).toHaveLength(1);
  expect(buyerText('**Fixes:**\nShow costs.\n**Ad:**\nGrab it today!\n**Next step:**\nWait.', false)).toBe('Ad:\nGrab it today!');
  expect(falseHurry('Limited stock!', 'Shoes, 3 left')).toEqual([]);
});
test('no praise for a page the app never read', () => {
  expect(unreadPraise('It is a fantastic resource.', 'https://a.example/page')).toHaveLength(1);
  expect(unreadPraise('It is a fantastic resource.', 'my own guide')).toEqual([]);
});
test('a deal nobody gave is found, a real sale is not', () => {
  expect(falseDeals('Huge Discounts This Week!', 'Shoes ad, CTR 0.9 of 100')).toHaveLength(1);
  expect(falseDeals('Great deals on shoes', 'Shoe sale this week')).toEqual([]);
});
test('an ad that sells the advertiser\'s own return is found', () => {
  for (const l of ['**Headline:** Achieve a 4x return on your investment!', '**Headline:** Get 4x your investment back!', '**Primary text:** Maximize your returns with our product.']) expect(adTalk(l, 'Set 1: $210, ROAS 3.1')).toHaveLength(1);
  expect(adTalk('**Headline:** Free returns for 60 days', 'Shoes, ROAS 3')).toEqual([]);
});
