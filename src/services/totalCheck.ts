import { readTable } from '../utils/mdTable';

// A table can end in "Total $120" while its rows make $110. Budgets are set from
// these tables, so every column that can be added up is added up again here.
const ADDS_UP = /\b(now|new|current|suggested|tomorrow|spend|spent|budget|amount|cost|sales|orders|leads|clicks|visits|revenue|income|minutes|rest of month)\b/i;
const NEVER = /\b(per|cpa|cpc|cpm|ctr|roas|roi|rate|margin|average|value|price|change|share|target)\b|%|\//i;

const amount = (cell: string): number | null => {
  const m = /^[^\d-]{0,3}(\d[\d,]*(?:\.\d+)?)\s*(k)?[^\d]{0,10}$/i.exec(cell.replace(/[*`]/g, '').trim());
  return m ? Number(m[1].replace(/,/g, '')) * (m[2] ? 1000 : 1) : null;
};

/** Lines such as "the column New adds up to 110, not 120". */
export function wrongTotals(text: string): string[] {
  const lines = text.split('\n');
  const out: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    const table = /^\s*\|/.test(lines[i]) ? readTable(lines, i) : null;
    if (!table) continue;
    i = table.end - 1;
    const at = table.rows.findIndex((r) => /^\W*total\W*$/i.test(r[0]));
    if (at < 2) continue;
    table.head.forEach((h, c) => {
      const said = amount(table.rows[at][c]);
      if (c === 0 || said === null || !ADDS_UP.test(h) || NEVER.test(h)) return;
      const parts = table.rows.slice(0, at).map((r) => (/^\W*$/.test(r[c]) ? 0 : amount(r[c])));
      // A total that equals one row means the other rows are part of it (shop orders and email orders).
      if (parts.some((p) => p === null || p === said)) return;
      const sum = (parts as number[]).reduce((a, b) => a + b, 0);
      if (Math.abs(sum - said) > Math.max(1, said * 0.005)) out.push(`the column "${h.replace(/\*/g, '')}" adds up to ${Number(sum.toFixed(2)).toLocaleString('en-US')}, not ${said.toLocaleString('en-US')}`);
    });
  }
  return [...new Set(out)];
}
