import type { BusinessProfile } from './businessProfile';

/** The lines sent with a tool run, or '' when empty or switched off. */
export function businessText(b: BusinessProfile): string {
  if (!b.enabled) return '';
  return (
    [
      ['Business', b.name],
      ['Sells', b.sells],
      ['Customers', b.customers],
      ['Offer and facts', b.offer],
      ['Website', b.link],
    ] as const
  )
    .filter(([, v]) => v.trim())
    .map(([k, v]) => `${k}: ${v.trim()}`)
    .join('\n');
}
