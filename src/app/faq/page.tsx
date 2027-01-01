import type { Metadata } from 'next';
import Link from 'next/link';
import { CA_FAQ, COMPANY_FAQ, GENERAL_FAQ } from '@/constants/content';
import { FaqList } from '@/components/site/FaqList';
import { container, h1, lead } from '@/components/site/styles';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers for CAs and companies about joining The Consortium and sharing opportunities.',
};

const GROUPS = [
  { title: 'About the network', items: GENERAL_FAQ },
  { title: 'For CAs', items: CA_FAQ },
  { title: 'For companies', items: COMPANY_FAQ },
];

export default function FAQPage() {
  return (
    <div className={`${container} py-14 lg:py-20`}>
      <h1 className={h1}>Questions and answers</h1>
      <p className={`${lead} mt-6`}>
        Can&apos;t find what you&apos;re looking for?{' '}
        <Link href="/contact" className="font-semibold text-brand underline underline-offset-4">
          Contact our support team
        </Link>
        .
      </p>
      {GROUPS.map((g) => (
        <section key={g.title} className="mt-14 grid gap-5 lg:grid-cols-[16rem_1fr] lg:gap-12">
          <h2 className="text-2xl font-bold text-heading lg:pt-4">{g.title}</h2>
          <FaqList items={g.items} />
        </section>
      ))}
    </div>
  );
}
