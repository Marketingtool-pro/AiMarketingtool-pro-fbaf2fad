// The AI gets moving holidays wrong ("Mother's Day: May 14, 2027"), so the
// dates are worked out here and given to it.
const iso = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d)).toISOString().slice(0, 10);

/** The nth weekday (0 = Sunday) of a month. */
function nth(y: number, m: number, weekday: number, n: number): string {
  const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  return iso(y, m, 1 + ((weekday - first + 7) % 7) + (n - 1) * 7);
}

function easter(y: number): [number, number] {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return [Math.floor(n / 31), (n % 31) + 1];
}

/** The shopping dates of the next twelve months, soonest first. */
export function keyDates(today: Date, ukOrIreland = false): string[] {
  const now = today.toISOString().slice(0, 10);
  const all = [today.getUTCFullYear(), today.getUTCFullYear() + 1].flatMap((y): [string, string][] => {
    const [em, ed] = easter(y);
    const friday = new Date(`${nth(y, 11, 4, 4)}T00:00:00Z`).getUTCDate() + 1;
    return [
      ["Valentine's Day", iso(y, 2, 14)],
      ['Easter Sunday', iso(y, em, ed)],
      ["Mother's Day", ukOrIreland ? iso(y, em, ed - 21) : nth(y, 5, 0, 2)],
      ["Father's Day", nth(y, 6, 0, 3)],
      ['Halloween', iso(y, 10, 31)],
      ['Black Friday', iso(y, 11, friday)],
      ['Cyber Monday', iso(y, 11, friday + 3)],
      ['Christmas Day', iso(y, 12, 25)],
    ];
  });
  return all.filter(([, d]) => d >= now).sort((a, b) => a[1].localeCompare(b[1])).slice(0, 9).map(([name, d]) => `${name}: ${d}`);
}
