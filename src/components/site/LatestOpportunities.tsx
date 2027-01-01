'use client';

import Link from 'next/link';
import { useOpportunities } from '@/hooks/useOpportunities';
import { categoryLabel, investmentLabel } from '@/utils/category';
import { btnOutline } from './styles';

export function LatestOpportunities() {
  const { opportunities, loading } = useOpportunities();

  if (loading) {
    return (
      <div className="space-y-3" role="status" aria-label="Loading opportunities">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-16 animate-pulse rounded bg-secondary" />
        ))}
      </div>
    );
  }

  if (opportunities.length === 0) {
    return (
      <div className="border-y border-border py-12">
        <p className="mb-5 text-lg">New opportunities appear here once they are approved. Be the first to share one.</p>
        <Link href="/dashboard/create-opportunity" className={btnOutline}>
          Share an opportunity
        </Link>
      </div>
    );
  }

  return (
    <ul className="border-t-2 border-primary">
      {opportunities.slice(0, 6).map((o) => (
        <li key={o.id} className="border-b border-border">
          <Link
            href={`/opportunities/${o.id}`}
            className="group grid gap-x-6 gap-y-1 py-5 md:grid-cols-[minmax(0,1fr)_200px_150px_190px] md:items-baseline"
          >
            <span className="text-lg font-semibold leading-snug text-heading group-hover:text-brand group-hover:underline">
              {o.title}
            </span>
            <span>{categoryLabel(o.category)}</span>
            <span>{o.city}</span>
            <span className="font-semibold text-heading md:text-right">{investmentLabel(o.investmentRange)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
