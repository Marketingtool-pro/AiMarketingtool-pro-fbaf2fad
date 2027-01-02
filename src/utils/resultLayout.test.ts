import { describe, expect, test } from 'bun:test';
import { layoutFor, postParts, previewOf, sectionsOf, tasksOf, withOpeningTitle } from './resultLayout';

const REPORT = '**Verdict:** Worn out\n\n| Metric | Week 4 |\n|---|---|\n| CTR | 0.9% |\n\n**What to do today:**\n1. Pause ad A.\n2. Add a new picture.\n\n### Negatives to Add\n- repair';
const POST = '5 am in our bakery.\nWhat is your favourite?\n\n#LocalBakery #FreshBaked\n#Croissant';

describe('resultLayout', () => {
  test('the same category gives an ad or a report, by what the answer is', () => {
    expect(layoutFor('google-ads', '**Primary text:** Shoes that fit.\n**Headline:** Wide fit\n**Button:** Shop now')).toBe('ad');
    expect(layoutFor('google-ads', REPORT)).toBe('report');
    expect(layoutFor('shopify-products', REPORT)).toBe('report');
    expect(layoutFor('shopify-products', '**Title**\nWide shoes')).toBe('shop');
    expect(layoutFor('content-creation', 'A letter.')).toBe('document');
    expect(layoutFor(undefined, POST)).toBe('post');
  });

  test('a caption is split from its hashtags', () => {
    expect(postParts(POST)).toEqual({ caption: '5 am in our bakery.\nWhat is your favourite?', tags: ['#LocalBakery', '#FreshBaked', '#Croissant'], rest: '' });
    expect(postParts('**Hashtags:** #A #B\n\nPopularity was not checked.')).toEqual({ caption: '', tags: ['#A', '#B'], rest: 'Popularity was not checked.' });
  });

  test('two posts in one answer, or a plan with a heading, is not one post', () => {
    expect(postParts(`${POST}\n\nSecond post\n#One #Two`)).toBeNull();
    expect(postParts(`## Monday\n${POST}`)).toBeNull();
    expect(postParts('Call us about #1 service')).toBeNull();
  });

  test('sections keep every word', () => {
    const s = sectionsOf(REPORT);
    expect(s.map((x) => x.title)).toEqual(['Verdict', '', 'What to do today', 'Negatives to Add']);
    const flat = (t: string) => t.replace(/[#*:\s]/g, '');
    expect(flat(s.map((x) => x.title + x.body).join(''))).toBe(flat(REPORT));
  });

  test('a heading inside code is not a heading', () => {
    expect(sectionsOf('```\n# not a title\n```')).toHaveLength(1);
  });

  test('only a clean list under a to-do title becomes boxes', () => {
    const s = sectionsOf(REPORT);
    expect(tasksOf(s[2])).toEqual(['Pause ad A.', 'Add a new picture.']);
    expect(tasksOf(s[3])).toBeNull();
    expect(tasksOf({ title: 'Steps', body: 'Read this first.\n1. One\n2. Two' })).toBeNull();
  });

  test('the short view fills its space and never cuts a word', () => {
    const s = [{ title: 'a', body: 'word '.repeat(40).trim() }, { title: 'b', body: 'word '.repeat(400).trim() }, { title: 'c', body: 'end' }];
    const short = previewOf(s, 1200);
    expect(short).toHaveLength(2);
    expect(short[0]).toEqual(s[0]);
    expect(short[1].body.endsWith('word…')).toBe(true);
    expect(previewOf(s, 9000)).toEqual(s);
  });

  test('a product name on its own line becomes the title', () => {
    expect(withOpeningTitle([{ title: '', body: 'Linen Apron for Home Cooks\n\nTwo pockets.' }])).toEqual([{ title: 'Linen Apron for Home Cooks', body: 'Two pockets.' }]);
    const plain = [{ title: '', body: 'A short sentence.\nMore.' }];
    expect(withOpeningTitle(plain)).toEqual(plain);
    const mail = [{ title: '', body: 'Hi Anna\n\nYour candles are on the way.' }];
    expect(withOpeningTitle(mail)).toEqual(mail);
  });
});
