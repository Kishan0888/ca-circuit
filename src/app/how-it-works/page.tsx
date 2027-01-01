import type { Metadata } from 'next';
import Link from 'next/link';
import { CA_GETTING_STARTED, CA_STEPS, COMPANY_STEPS } from '@/constants/content';
import { Steps } from '@/components/site/Steps';
import { btnBrand, btnInk, container, h1, h2, lead } from '@/components/site/styles';

export const metadata: Metadata = {
  title: 'How It Works',
  description: 'How CAs and companies join The Consortium, post opportunities, connect and close.',
};

export default function HowItWorksPage() {
  return (
    <>
      <section className={`${container} py-14 lg:py-20`}>
        <h1 className={h1}>How it works</h1>
        <p className={`${lead} mt-6`}>
          CAs and companies join by their own path and meet on the same network. Every opportunity a member posts is
          reviewed before it goes live.
        </p>
      </section>
      <section className="border-t border-border">
        <div className={`${container} grid gap-16 py-14 lg:grid-cols-2 lg:gap-20 lg:py-20`}>
          <div>
            <h2 className={`${h2} mb-8`}>For CAs</h2>
            <Steps steps={CA_GETTING_STARTED} />
            <h3 className="mb-6 mt-12 text-2xl font-bold text-heading">How CAs earn</h3>
            <Steps steps={CA_STEPS} />
            <Link href="/register?as=ca" className={`${btnBrand} mt-10`}>
              Join as a CA
            </Link>
          </div>
          <div>
            <h2 className={`${h2} mb-8`}>For companies</h2>
            <Steps steps={COMPANY_STEPS} tone="ink" />
            <Link href="/register?as=company" className={`${btnInk} mt-10`}>
              Register your Company
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
