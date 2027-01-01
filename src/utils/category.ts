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

export function investmentLabel(listing: { investmentRange?: string; investmentMin?: number }): string {
  const range: string = listing.investmentRange ?? '';
  // Earlier Excel imports saved prices they could not read as NaN.
  if (!range || range.includes('NaN') || Number.isNaN(listing.investmentMin)) return 'Price not listed';

  const known = INVESTMENT_RANGES.find((r) => r.value === range);
  if (known) return known.label;
  if (range === 'upto50l') return 'Up to ₹50 Lakhs';
  if (range === '100cr+') return '₹100 Crores or more';
  const crores = range.match(/^([\d.]+)cr$/);
  if (crores) return `₹${crores[1]} ${crores[1] === '1' ? 'Crore' : 'Crores'}`;
  return range;
}
