import { describe, expect, it } from 'bun:test';
import { splitOutputs } from './aiResponse';
import { buildToolPrompt, END_MARKER, labelAnswers, picturePrompt } from './toolPrompt';
import { businessText } from '../utils/businessText';

const TOOLS: {
  slug: string; name: string; description: string; output: string; variations: number; picture?: boolean;
  formFields: { name: string; label: string; placeholder?: string; required?: boolean }[];
}[] = require('../data/tools.js');

const cac = TOOLS.find((t) => t.slug === 'customer-acquisition-cost-optimizer')!;

describe('what the AI is asked', () => {
  it('sends answers under the label on screen, not the internal key', () => {
    const p = buildToolPrompt({ toolName: cac.name, deliverable: cac.output, fields: cac.formFields, inputs: { mainInput: 'Meta $900, 20 new', targetMarket: '45', productName: ' ' } });
    expect(p.user).toContain('Current CAC: 45');
    expect(p.user).not.toContain('targetMarket');
    expect(p.user).not.toContain('Store / Brand Name');
  });
  it('carries the sections, the business and the language', () => {
    const p = buildToolPrompt({ toolName: 'X', deliverable: 'Title; table', inputs: { mainInput: 'a' }, business: 'Business: Willow', language: 'Hindi' });
    expect(p.user).toContain('leave none out:\n1. Title\n2. Table');
    expect(p.user).toContain('Business: Willow');
    expect(p.user).toContain('Write everything in Hindi.');
  });
  it('always asks for the end marker, so the server never cuts a table in half', () => {
    for (const outputCount of [1, 3, undefined]) {
      expect(buildToolPrompt({ toolName: 'X', inputs: {}, outputCount }).user).toContain(END_MARKER);
    }
    const table = '## Verdict\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\n### Next\nDo this today.';
    expect(splitOutputs(`${table}\n${END_MARKER}`, 1)).toEqual([table]);
  });
  it('tells the AI the date, so plans are not made for a past year', () => {
    expect(buildToolPrompt({ toolName: 'X', deliverable: 'A calendar table', inputs: {}, today: new Date('2027-01-02T12:00:00Z') }).user).toMatch(/Today is 2027-01-02[^]*Mother's Day: 2027-05-09/);
    expect(buildToolPrompt({ toolName: 'X', deliverable: 'The short text', inputs: {} }).user).toContain('Do not mention today');
  });
  it('keeps both answers when two fields share a label', () => {
    expect(labelAnswers({ a: '1', b: '2' }, [{ name: 'a', label: 'Goal' }, { name: 'b', label: 'Goal' }])).toEqual({ Goal: '1', 'Goal (2)': '2' });
  });
  it('leaves the business out when it is switched off', () => {
    const b = { name: 'W', sells: '', customers: '', offer: '', link: '', enabled: true };
    expect(businessText(b)).toBe('Business: W');
    expect(businessText({ ...b, enabled: false })).toBe('');
  });
  it('asks for a picture without markdown signs', () => {
    expect(picturePrompt('## Ad\n| a | b |')).not.toMatch(/[#|]/);
  });
});

describe('every tool', () => {
  it.each(TOOLS.map((t) => [t.slug, t] as const))('%s is ready to use', (_slug, t) => {
    expect(t.description).not.toMatch(/AI-powered|real-time|24\/7|automatically|billions|hands-free|one click/i);
    expect(t.description.length).toBeLessThanOrEqual(95);
    expect(t.output.length).toBeGreaterThan(30);
    expect([1, 3]).toContain(t.variations);
    const text = JSON.stringify(t.formFields);
    expect(text).not.toMatch(/(Ad Account|Pixel|Campaign|Page|Ad Set) ID/i);
    expect(text).not.toMatch(/requirements\.\.\.|needs\.\.\.|goals\.\.\."/);
    expect(t.formFields.some((f) => f.required)).toBe(true);
  });
  it('no two tools share a description or a result', () => {
    expect(new Set(TOOLS.map((t) => t.description)).size).toBe(TOOLS.length);
    expect(new Set(TOOLS.map((t) => t.output)).size).toBe(TOOLS.length);
  });
});
