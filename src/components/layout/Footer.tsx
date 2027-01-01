'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CATEGORIES, CONTACT_INFO, NAV_LINKS } from '@/constants';
import { container } from '@/components/site/styles';

const linkClass = 'inline-block py-1 text-[#DDD7E6] hover:text-white hover:underline';

export function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="border-t border-white/15 bg-primary text-white">
      <div className={`${container} grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.3fr_1.4fr]`}>
        <div>
          <Image src="/brand/logo-light.svg" alt="The Consortium" width={209} height={36} unoptimized className="h-9 w-auto" />
          <p className="mt-5 max-w-[34ch] leading-relaxed text-[#DDD7E6]">
            One network where Chartered Accountants and companies across India share opportunities and do business.
          </p>
        </div>
        <div>
          <h2 className="mb-3 text-lg font-semibold">Pages</h2>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-lg font-semibold">Opportunities</h2>
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link href={`/opportunities?category=${c.id}`} className={linkClass}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-lg font-semibold">Contact</h2>
          <ul className="text-[#DDD7E6]">
            <li>
              <a href={`mailto:${CONTACT_INFO.email}`} className={linkClass}>
                {CONTACT_INFO.email}
              </a>
            </li>
            <li>
              <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`} className={linkClass}>
                {CONTACT_INFO.phone}
              </a>
            </li>
            <li className="py-1 leading-relaxed">{CONTACT_INFO.address}</li>
          </ul>
        </div>
      </div>
      <div className={container}>
        <p className="border-t border-white/15 py-6 text-sm text-[#C9BFD8]">
          © {new Date().getFullYear()} The Consortium. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
