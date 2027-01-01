import type { Metadata } from 'next';
import Link from 'next/link';
import { CATEGORIES } from '@/constants';
import { COMPANY_FAQ, COMPANY_STEPS } from '@/constants/content';
import { Steps } from '@/components/site/Steps';
import { FaqList } from '@/components/site/FaqList';
import { btnInk, btnLight, btnOutline, container, h1, h2, lead } from '@/components/site/styles';

export const metadata: Metadata = {
  title: 'For Companies',
  description:
    'Register your company on The Consortium to share business opportunities and discover new ones, on a network that includes Chartered Accountants across India.',
};

const REASONS = [
  { title: 'Reach', text: 'Put your requirement in front of CAs and businesses.' },
  { title: 'Discovery', text: 'Explore opportunities that fit your sector, location and size.' },
  { title: 'Trust', text: 'Company details are checked and every listing is reviewed before it goes live.' },
];

export default function ForCompaniesPage() {
  return (
    <>
      <section className={`${container} py-14 lg:py-20`}>
        <h1 className={`${h1} max-w-[18ch]`}>Your next investor, partner or project could start here</h1>
        <p className={`${lead} mt-6`}>
          Register your company on The Consortium to share business opportunities and discover new ones, on a network
          that includes Chartered Accountants across India.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/register?as=company" className={btnInk}>
            Register your Company
          </Link>
          <Link href="/opportunities" className={btnOutline}>
            Browse opportunities
          </Link>
        </div>
      </section>

      <section className="bg-primary text-white">
        <div className={`${container} py-14 lg:py-20`}>
          <h2 className="text-3xl font-bold sm:text-4xl">Why register</h2>
          <dl className="mt-10 grid gap-10 md:grid-cols-3">
            {REASONS.map((r) => (
              <div key={r.title} className="border-t-4 border-accent pt-5">
                <dt className="text-2xl font-semibold">{r.title}</dt>
                <dd className="mt-2 text-lg leading-relaxed text-[#DDD7E6]">{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`${container} py-16 lg:py-24`}>
        <h2 className={h2}>What you can share or explore</h2>
        <ul className="mt-8 border-t-2 border-primary">
          {CATEGORIES.map((c) => (
            <li key={c.id} className="border-b border-border">
              <Link
                href={`/opportunities?category=${c.id}`}
                className="group grid gap-1 py-4 md:grid-cols-[22rem_1fr] md:items-baseline md:gap-8"
              >
                <span className="text-xl font-semibold text-heading group-hover:text-brand group-hover:underline">{c.name}</span>
                <span className="text-lg">{c.examples}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-muted">
        <div className={`${container} grid gap-12 py-16 lg:grid-cols-[1fr_1.4fr] lg:py-24`}>
          <h2 className={h2}>How it works for companies</h2>
          <Steps steps={COMPANY_STEPS} tone="ink" />
        </div>
      </section>

      <section className={`${container} grid gap-8 py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-12 lg:py-24`}>
        <h2 className={h2}>Questions from companies</h2>
        <FaqList items={COMPANY_FAQ} />
      </section>

      <section className="bg-brand text-white">
        <div className={`${container} flex flex-wrap items-center justify-between gap-6 py-12`}>
          <h2 className="text-3xl font-bold">Bring your business to the table</h2>
          <Link href="/register?as=company" className={btnLight}>
            Register your Company
          </Link>
        </div>
      </section>
    </>
  );
}
