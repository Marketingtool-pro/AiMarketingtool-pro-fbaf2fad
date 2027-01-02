import { expect, test } from 'bun:test';
import { spokenText, storyboardIn } from './storyboard';

const REEL = 'Start with the box.\n\n| **Seconds** | **Picture** | **Words on Screen** | **Voice** |\n|---|---|---|---|\n| 0-2 | Hands open a box | Packing Order | "Here is how we pack." |\n| 2-5 | Close-up | Quality | - |\n\n**Hooks:**\n1. One';

test('a reel answer becomes scenes, and the text around it stays', () => {
  const s = storyboardIn(REEL);
  expect(s?.kind).toBe('video');
  expect(s?.scenes[0]).toEqual({ label: '0-2', picture: 'Hands open a box', words: 'Packing Order', voice: '"Here is how we pack."' });
  expect(s?.before).toBe('Start with the box.');
  expect(s?.after).toBe('**Hooks:**\n1. One');
  expect(spokenText(s!)).toBe('Here is how we pack.');
});

test('carousel slides keep headline and text together', () => {
  const s = storyboardIn('| Slide | Headline | Text | Picture |\n|--|--|--|--|\n| 1 | Wide feet? | Sizes 5-13 | Shoe |\n| 2 | $79 | Free returns | Box |');
  expect(s?.kind).toBe('slides');
  expect(s?.scenes[0].words).toBe('Wide feet?\nSizes 5-13');
});

test('a posting plan or a bid table is not a storyboard', () => {
  expect(storyboardIn('| Day | Time | Account |\n|--|--|--|\n| Mon | 9:00 | Shop |\n| Tue | 9:00 | Shop |')).toBeNull();
  expect(storyboardIn('No table here')).toBeNull();
});
