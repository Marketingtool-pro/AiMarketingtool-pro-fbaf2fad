import { expect, test } from 'bun:test';
import { BRAND_ANSWER, chatMessage, hideVendor, recipeFor, withCheckNote } from './chatPrompt';

test('the question is last and the business is only there when known', () => {
  const m = chatMessage('Write an ad', 'Business: Willow Candles');
  expect(m.endsWith("[The user's question]\nWrite an ad")).toBe(true);
  expect(m).toContain('Willow Candles');
  expect(chatMessage('Hi')).not.toContain("[The user's business");
});

test('an answer about Meta or Google ads is not thrown away', () => {
  const ok = [
    'Meta shows your ads based on interests. I am happy to write three versions.',
    "Use Google's Keyword Planner. Reports are created by Google every day.",
    'Headline: I am ready for summer. Run it on Meta, based on your best audience.',
  ];
  for (const t of ok) expect(hideVendor(t)).toBe(t);
});

test('the company behind the chat stays hidden', () => {
  for (const t of ["I'm Claude, an AI assistant made by Anthropic.", 'Sure. I am a large language model trained by Google.', 'I was created by OpenAI.']) {
    expect(hideVendor(t)).toBe(BRAND_ANSWER);
  }
});

test('each kind of question gets its own recipe, and small talk gets none', () => {
  expect(recipeFor('Generate 5 email subject lines for a product launch')).toStartWith('Subject lines');
  expect(recipeFor('Write a Facebook ad for my gym')).toStartWith('Ads');
  expect(recipeFor('Create an Instagram caption')).toStartWith('Captions');
  expect(recipeFor('Give me 10 blog post ideas')).toStartWith('Ideas');
  expect(recipeFor('Thanks, that is great')).toBe('');
  expect(chatMessage('Hi', '', new Date('2027-01-02'))).toContain('Today is 2027-01-02');
});

test('made-up proof in a chat answer is named, the rest stays as it is', () => {
  expect(withCheckNote('Countless users love it.', 'an ad for a fitness app')).toContain('check before you use it:** Countless users');
  expect(withCheckNote('Short workouts for busy days.', 'an ad for a fitness app')).toBe('Short workouts for busy days.');
});
