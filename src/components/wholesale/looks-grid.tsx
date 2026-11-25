import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LOOKS } from './content';

/** Colour families; each tile opens the slab catalogue already filtered to that palette. */
export function LooksGrid() {
  return (
    <section className="w-full bg-[#111113] py-24 md:py-32 text-white">
      <div className="max-w-[1680px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-12 border-b border-white/10">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-normal tracking-tight leading-[1.05]">
            Designs by <span className="italic font-light text-champagne">colour</span>
          </h2>
          <p className="max-w-md text-white/70 text-base leading-relaxed">
            Five colour families. Pick one to see every slab in it.
          </p>
        </div>

        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {LOOKS.map((look) => (
            <li key={look.palette}>
              <Link
                href={`/porcelain-countertops?palette=${look.palette}#porcelain-catalog-section`}
                className="group relative block aspect-[3/4] overflow-hidden border border-white/10 hover:border-champagne/50 transition-colors"
              >
                <Image
                  src={look.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
                <span className="absolute left-4 right-4 bottom-4 inline-flex items-center justify-between font-serif text-xl sm:text-2xl text-white">
                  {look.label}
                  <span className="h-px w-6 bg-champagne/70 transition-all duration-300 group-hover:w-10" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
