import { BusinessProfile, hasBusiness } from './businessProfile';

export const AD_TOOL = 'ai-ads-generator';

/** The ad tool with its one box filled in from My Business, ready to run. */
export function adToolFor(b: BusinessProfile): { toolSlug: string; prefillInputs: { mainInput: string } } | null {
  if (!hasBusiness(b)) return null;
  const mainInput = [b.sells.trim() || b.name.trim(), b.offer.trim()].filter(Boolean).join('\n');
  return { toolSlug: AD_TOOL, prefillInputs: { mainInput } };
}
