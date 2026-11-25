import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Split {
  eyebrow: string;
  title: string;
  body: string;
  href: string;
  cta: string;
  image: string;
  alt: string;
  imageFirst: boolean;
}

const SPLITS: readonly Split[] = [
  {
    eyebrow: 'Kitchen and bath',
    title: 'Countertop slabs',
    body: '9 mm porcelain for kitchen islands, perimeter counters, vanities and waterfall edges. Hot pans go straight on it, and red wine wipes off with water.',
    href: '/porcelain-countertops',
    cta: 'See countertop slabs',
    image: '/catalog/products/wholesale_countertop_slabs.jpg',
    alt: 'White kitchen with a long veined island countertop and waterfall edge',
    imageFirst: true,
  },
  {
    eyebrow: 'Kitchen walls and baths',
    title: 'Backsplash and wall tiles',
    body: '600×1200 mm wall tiles in the same glazes as the slabs, so the backsplash carries the veining of the counter up the wall.',
    href: '/backsplash-walltile',
    cta: 'See backsplash and wall tiles',
    image: '/catalog/products/wholesale_backsplash_walls.jpg',
    alt: 'Kitchen with a gold-veined white porcelain backsplash wall behind the range',
    imageFirst: false,
  },
  {
    eyebrow: 'Floors',
    title: 'Flooring',
    body: '600×1200 and 600×600 mm floor tiles in high-gloss porcelain, made to match the counters and walls in the same room.',
    href: '/flooring',
    cta: 'See flooring',
    image: '/catalog/products/wholesale_flooring.jpg',
    alt: 'High-gloss white and gold veined porcelain floor tiles',
    imageFirst: true,
  },
];

/** Countertops, wall tiles and flooring as alternating image / text rows. */
export function CategorySplits() {
  return (
    <section className="w-full bg-[#F3EFE8]">
      {SPLITS.map((split) => (
        <div key={split.title} className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <Link
            href={split.href}
            className={`group relative block min-h-[360px] lg:min-h-[560px] overflow-hidden ${split.imageFirst ? '' : 'lg:order-2'}`}
            aria-label={split.cta}
          >
            <Image
              src={split.image}
              alt={split.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </Link>
          <div className="flex items-center px-6 md:px-12 lg:px-20 py-16 lg:py-0">
            <div className="max-w-md">
              <p className="text-xs uppercase tracking-[0.25em] text-[#766A60] font-medium mb-3">{split.eyebrow}</p>
              <h2 className="text-4xl sm:text-5xl font-serif font-normal tracking-tight text-[#1A1A1A] leading-[1.05]">{split.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-[#59534E]">{split.body}</p>
              <Link
                href={split.href}
                className="mt-8 inline-flex items-center px-7 py-3.5 bg-[#1A1A1A] hover:bg-black text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors"
              >
                {split.cta}
              </Link>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
