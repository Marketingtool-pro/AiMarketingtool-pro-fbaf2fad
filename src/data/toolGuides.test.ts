import { expect, test } from 'bun:test';
import { guideFor, ownGuides } from './toolGuides';

const tools: { slug: string }[] = require('./tools.js');

test('every tool has know-how of its own kind, and not too much of it', () => {
  for (const t of tools) {
    const g = guideFor(t.slug);
    expect([t.slug, g.length > 0, g.join(' ').length < 1500]).toEqual([t.slug, true, true]);
  }
});
test('no know-how for a tool that does not exist', () => {
  const slugs = new Set(tools.map((t) => t.slug));
  expect(ownGuides.filter((s) => !slugs.has(s))).toEqual([]);
});
