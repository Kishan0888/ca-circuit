'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CATEGORIES } from '@/constants';

// The logo's "C", enlarged: eight kinds of opportunity around one table, with a place left for the visitor.
const CX = 252;
const CY = 252;
const INNER = 128;
const OUTER = 232;
const MID = (INNER + OUTER) / 2;
const GAP = 5;
const MOUTH = 64;
const SPAN = (360 - MOUTH) / CATEGORIES.length;

const rad = (deg: number) => (deg * Math.PI) / 180;
const fix = (n: number) => n.toFixed(2);
const point = (r: number, deg: number) => `${fix(CX + r * Math.cos(rad(deg)))} ${fix(CY + r * Math.sin(rad(deg)))}`;

// Upper four run from the left over the top; lower four run from the mouth back to the left.
const startAngle = (i: number) => (i < 4 ? 180 + i * SPAN : MOUTH / 2 + (i - 4) * SPAN);

function segmentPath(start: number) {
  const end = start + SPAN;
  const o = (Math.asin(GAP / 2 / OUTER) * 180) / Math.PI;
  const n = (Math.asin(GAP / 2 / INNER) * 180) / Math.PI;
  return `M${point(OUTER, start + o)}A${OUTER} ${OUTER} 0 0 1 ${point(OUTER, end - o)}L${point(INNER, end - n)}A${INNER} ${INNER} 0 0 0 ${point(INNER, start + n)}Z`;
}

function labelPath(start: number, lower: boolean) {
  const end = start + SPAN;
  const r = lower ? MID + 7 : MID - 7;
  return lower
    ? `M${point(r, end)}A${r} ${r} 0 0 0 ${point(r, start)}`
    : `M${point(r, start)}A${r} ${r} 0 0 1 ${point(r, end)}`;
}

export function RoundTable() {
  const [active, setActive] = useState(0);
  const current = CATEGORIES[active];

  return (
    <div className="mx-auto w-full max-w-[520px]">
      <div className="relative">
        <svg viewBox="0 0 504 504" className="block w-full overflow-visible" role="group" aria-label="Kinds of opportunity on the network">
          {CATEGORIES.map((category, i) => {
            const start = startAngle(i);
            const mid = start + SPAN / 2;
            const lower = i >= 4;
            const selected = i === active;
            const push = selected ? 12 : 0;
            return (
              <g
                key={category.id}
                role="button"
                tabIndex={0}
                aria-pressed={selected}
                aria-label={`${category.name}: ${category.examples}`}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
                className="cursor-pointer transition-transform duration-200"
                style={{ transform: `translate(${fix(push * Math.cos(rad(mid)))}px, ${fix(push * Math.sin(rad(mid)))}px)` }}
              >
                <path d={segmentPath(start)} className={lower ? 'fill-primary' : 'fill-brand'} />
                <path id={`seat-${category.id}`} d={labelPath(start, lower)} fill="none" />
                <text className="pointer-events-none fill-white text-[19px] font-semibold" textAnchor="middle">
                  <textPath href={`#seat-${category.id}`} startOffset="50%">
                    {category.short}
                  </textPath>
                </text>
              </g>
            );
          })}
          <Link href="/register" aria-label="Take your place: join The Consortium">
            <circle cx={CX + MID + 6} cy={CY} r="50" className="fill-accent" />
            <text x={CX + MID + 6} y={CY + 8} textAnchor="middle" className="fill-primary text-[24px] font-bold">
              You
            </text>
          </Link>
        </svg>

        <div className="pointer-events-none absolute left-1/2 top-1/2 flex w-[42%] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
          <p className="text-base font-bold leading-tight text-heading sm:text-xl">{current.name}</p>
          <p className="mt-2 hidden text-sm leading-snug sm:block">{current.examples}</p>
          <Link
            href={`/opportunities?category=${current.id}`}
            className="pointer-events-auto mt-2 inline-flex min-h-8 items-center text-sm font-semibold text-brand underline underline-offset-4"
          >
            See listings
          </Link>
        </div>
      </div>
      <p className="mt-5 text-center text-base sm:hidden">{current.examples}</p>
    </div>
  );
}
