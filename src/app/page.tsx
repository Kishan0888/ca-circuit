import Link from 'next/link';
import { RoundTable } from '@/components/site/RoundTable';
import { LatestOpportunities } from '@/components/site/LatestOpportunities';
import { btnBrand, btnInk, btnLight, container, h1, h2, lead } from '@/components/site/styles';

export default function Home() {
  return (
    <>
      <section className={`${container} grid items-center gap-12 py-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-16`}>
        <div>
          <h1 className={`${h1} xl:text-7xl`}>A World of Opportunities</h1>
          <p className={`${lead} mt-6`}>
            Connect, collaborate and grow on one network. Share what you have, find what you need and turn new
            connections into business.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/register?as=ca" className={btnBrand}>
              Join as a CA
            </Link>
            <Link href="/register?as=company" className={btnInk}>
              Register your Company
            </Link>
          </div>
        </div>
        <RoundTable />
      </section>

      <section className="grid text-white md:grid-cols-2" aria-label="Who the network is for">
        <div className="bg-brand py-14 md:flex md:justify-end md:py-20">
          <div className="w-full px-5 sm:px-8 md:max-w-[36rem]">
            <h2 className="text-3xl font-bold sm:text-4xl">For CAs</h2>
            <p className="mt-4 max-w-[40ch] text-lg leading-relaxed">
              Turn the opportunities you come across into structured, trackable business.
            </p>
            <Link href="/for-cas" className={`${btnLight} mt-8`}>
              See what CAs can do
            </Link>
          </div>
        </div>
        <div className="bg-primary py-14 md:py-20">
          <div className="w-full px-5 sm:px-8 md:max-w-[36rem] lg:pl-14">
            <h2 className="text-3xl font-bold sm:text-4xl">For Companies</h2>
            <p className="mt-4 max-w-[40ch] text-lg leading-relaxed">
              Share what your business needs and explore what others are offering.
            </p>
            <Link href="/for-companies" className={`${btnLight} mt-8`}>
              See what companies can do
            </Link>
          </div>
        </div>
      </section>

      <section className={`${container} py-16 lg:py-24`}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className={h2}>Latest opportunities</h2>
          <Link href="/opportunities" className="font-semibold text-brand underline underline-offset-4">
            View all opportunities
          </Link>
        </div>
        <LatestOpportunities />
      </section>
    </>
  );
}
