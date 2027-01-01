import { CATEGORIES, INVESTMENT_RANGES } from '@/constants';

function findCategory(id: string) {
  return CATEGORIES.find((c) => (c.ids as readonly string[]).includes(id));
}

export function inCategory(listingCategory: string, filterId: string): boolean {
  return listingCategory === filterId || findCategory(listingCategory)?.id === filterId;
}

/** Display name for a stored category id. Ids outside the list (e.g. from Excel imports) are tidied up. */
export function categoryLabel(id?: string): string {
  if (!id) return 'Business';
  const match = findCategory(id);
  if (match) return match.name;
  const text = id.replace(/-/g, ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function investmentLabel(range?: string): string {
  return INVESTMENT_RANGES.find((r) => r.value === range)?.label ?? range ?? '';
}
