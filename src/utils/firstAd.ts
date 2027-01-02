import { BusinessProfile, hasBusiness } from './businessProfile';

export const AD_TOOL = 'ai-ads-generator';

/** A tool whose main box asks for product facts, filled in from My Business. */
export function factsToolFor(toolSlug: string, b: BusinessProfile): { toolSlug: string; prefillInputs: { mainInput: string } } | null {
  if (!hasBusiness(b)) return null;
  const mainInput = [b.sells.trim() || b.name.trim(), b.offer.trim()].filter(Boolean).join('\n');
  return { toolSlug, prefillInputs: { mainInput } };
}
