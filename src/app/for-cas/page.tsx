import type { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { CA_CAN_DO, CA_FAQ, CA_FEATURES, CA_GETTING_STARTED, CA_STEPS, INVESTOR_CAN_DO } from '@/constants/content';
import { Steps } from '@/components/site/Steps';
import { FaqList } from '@/components/site/FaqList';
import { btnBrand, btnLight, btnOutline, container, h1, h2, lead } from '@/components/site/styles';

export const metadata: Metadata = {
  title: 'For CAs',
  description:
    'Chartered Accountants use The Consortium to share business opportunities, collaborate on referrals and grow their practice.',
};

const VALUES = [
  { title: 'Trust and integrity', text: 'We check CA credentials and review what members post, so you know who you are dealing with.' },
  { title: 'Community first', text: 'A strong, supportive community where CAs help each other grow and succeed.' },
  { title: 'Quality opportunities', text: 'Business opportunities that match the high standards of the CA profession.' },
  { title: 'Professional excellence', text: 'The highest standards of professionalism in every interaction on the network.' },
];

function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-lg leading-relaxed">
          <Check aria-hidden className="mt-1 size-5 shrink-0 text-accent" strokeWidth={3} />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ForCAsPage() {
  return (
    <>
      <section className={`${container} py-14 lg:py-20`}>
        <h1 className={`${h1} max-w-[18ch]`}>Every connection can become your next client</h1>
        <p className={`${lead} mt-6`}>
          Turn the opportunities you come across into structured, trackable business. Share them with Chartered
          Accountants and companies across India, collaborate on referrals and grow your practice.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/register?as=ca" className={btnBrand}>
            Join as a CA
          </Link>
          <Link href="/opportunities" className={btnOutline}>
            Browse opportunities
          </Link>
        </div>
      </section>

      <section className="bg-primary text-white">
        <div className={`${container} py-14 lg:py-20`}>
          <h2 className="text-3xl font-bold sm:text-4xl">Connect, collaborate, create value</h2>
          <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-[#DDD7E6]">
            The professional networking platform for Chartered Accountants to share business opportunities and grow
            together.
          </p>
          <video
            controls
            playsInline
            preload="none"
            poster="/videos/for-cas-intro.jpg"
            aria-label="Introduction to the network for Chartered Accountants"
            className="mt-8 aspect-video w-full rounded-md bg-black"
          >
            <source src="/videos/for-cas-intro.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      <section className="bg-muted">
        <div className={`${container} py-16 lg:py-24`}>
          <h2 className={h2}>What the network offers CAs</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {CA_FEATURES.map((f) => (
              <div key={f.title}>
                <dt className="text-xl font-semibold text-heading">{f.title}</dt>
                <dd className="mt-2 leading-relaxed">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`${container} grid gap-12 py-16 lg:grid-cols-[1fr_1.4fr] lg:py-24`}>
        <h2 className={h2}>Getting started</h2>
        <Steps steps={CA_GETTING_STARTED} />
      </section>

      <section className="bg-primary text-white">
        <div className={`${container} grid gap-12 py-16 md:grid-cols-2 lg:gap-20 lg:py-20`}>
          <div>
            <h2 className="text-3xl font-bold">For Chartered Accountants</h2>
            <CheckList items={CA_CAN_DO} />
          </div>
          <div>
            <h2 className="text-3xl font-bold">For professionals and investors</h2>
            <CheckList items={INVESTOR_CAN_DO} />
          </div>
        </div>
      </section>

      <section className={`${container} grid gap-12 py-16 lg:grid-cols-[1fr_1.4fr] lg:py-24`}>
        <div>
          <h2 className={h2}>How you earn</h2>
          <p className="mt-4 max-w-[42ch] text-lg leading-relaxed">
            Turn professional connections into real business: collaborate, close deals and grow your practice through
            trusted partnerships.
          </p>
        </div>
        <Steps steps={CA_STEPS} />
      </section>

      <section className="bg-brand text-white">
        <div className={`${container} py-16 lg:py-20`}>
          <h2 className="text-3xl font-bold sm:text-4xl">Our mission</h2>
          <p className="mt-5 max-w-[62ch] text-xl leading-relaxed sm:text-2xl">
            To give Chartered Accountants across India a trusted place to discover business opportunities, form strategic
            partnerships, share knowledge and grow their professional network. We believe in the power of collaboration and
            the strength of a united CA community.
          </p>
        </div>
      </section>

      <section className={`${container} grid gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24`}>
        <div>
          <h2 className={h2}>Our story</h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed">
            <p>
              The Consortium began as The CA Connect, from a simple observation: Chartered Accountants are among the most
              respected professionals in India, yet had no dedicated place to connect and explore business opportunities
              together.
            </p>
            <p>
              Founded by a team of CAs and tech enthusiasts, we understood the challenges CAs face in finding the right
              partners, investors or opportunities. Traditional networking platforms were too generic, and
              industry-specific options were limited.
            </p>
            <p>
              We built a platform that understands the CA profession, speaks its language and gives CAs the tools to grow
              their practices, explore new ventures and build lasting professional relationships. Now it is open to
              companies as well.
            </p>
          </div>
        </div>
        <div>
          <h2 className={h2}>What we value</h2>
          <dl className="mt-5 border-t border-border">
            {VALUES.map((v) => (
              <div key={v.title} className="border-b border-border py-4">
                <dt className="text-lg font-semibold text-heading">{v.title}</dt>
                <dd className="mt-1 leading-relaxed">{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-muted">
        <div className={`${container} grid gap-8 py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-12`}>
          <h2 className={h2}>Questions from CAs</h2>
          <FaqList items={CA_FAQ} />
        </div>
      </section>

      <section className="bg-primary text-white">
        <div className={`${container} flex flex-wrap items-center justify-between gap-6 py-12`}>
          <h2 className="text-3xl font-bold">Your place at the table is open</h2>
          <Link href="/register?as=ca" className={btnLight}>
            Join as a CA
          </Link>
        </div>
      </section>
    </>
  );
}
