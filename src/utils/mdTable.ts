export interface MdTable {
  head: string[];
  rows: string[][];
  /** Index of the first line after the table. */
  end: number;
  /** Too wide for a phone: show each row as its own card. */
  wide: boolean;
}

const ROW = /^\s*\|.*\|?\s*$/;
const RULE = /^\s*\|?[\s:|-]*-{2,}[\s:|-]*\|?\s*$/;

const cells = (line: string) =>
  line.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((c) => c.replace(/\\\|/g, '|').replace(/<br\s*\/?>/gi, '\n').trim());

const shown = (c: string) => c.replace(/[*`]/g, '').length;

/** What a lone | line says: '' for a stray |--|--| or an empty row, null when it is no | line. */
export function looseRow(line: string): string | null {
  if (!/^\s*\|/.test(line)) return null;
  return RULE.test(line) ? '' : cells(line).filter(Boolean).join(' · ');
}

/**
 * Reads the table that starts at `start`, or null when there is none. The AI
 * often puts the |--|--| line in the wrong place or leaves it out, so any block
 * of two or more | lines is a table, and the |--|--| lines are dropped.
 */
export function readTable(lines: string[], start: number): MdTable | null {
  let end = start;
  while (end < lines.length && ROW.test(lines[end])) end++;
  const block = lines.slice(start, end);
  const [first, ...rest] = block.filter((l) => !RULE.test(l) && cells(l).some(Boolean));
  if (!first || block.length < 2) return null;
  const head = cells(first);
  const rows = rest.map((l) => head.map((_, i) => cells(l)[i] ?? ''));
  const width = head.reduce((sum, h, i) => sum + Math.max(shown(h), ...rows.map((r) => shown(r[i]))), 0);
  return { head, rows, end, wide: head.length > 2 && width > 36 };
}
