import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { PorcelainMaterial } from '@/data/porcelain-catalog-data';

interface DesignGridProps {
  slabs: readonly PorcelainMaterial[];
}

/** Every countertop slab design; a card opens the room visualizer with that slab loaded. */
export function DesignGrid({ slabs }: DesignGridProps) {
  return (
    <section id="designs" className="scroll-mt-32 w-full bg-[#FAF8F5] py-24 md:py-32">
      <div className="max-w-[1680px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-12 border-b border-[#1A1A1A]/10">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-normal tracking-tight text-[#1A1A1A] leading-[1.05]">
            Slab <span className="italic font-light text-bronze">designs</span>
          </h2>
          <p className="max-w-md text-[#6C6863] text-base leading-relaxed">
            Every design is 9 mm vitrified porcelain in a mirror high-gloss finish. Open one to see it on a photo of your own kitchen.
          </p>
        </div>

        <ul className="grid grid-cols-2 lg:grid-cols-5 gap-x-6 lg:gap-x-8 gap-y-12">
          {slabs.map((slab) => (
            <li key={slab.id}>
              <Link
                href={`/visualizer?material=${encodeURIComponent(slab.id)}`}
                aria-label={`See ${slab.name} on a photo of your kitchen`}
                className="group block transition-transform duration-300 hover:-translate-y-0.5"
              >
                {/* Some source room photos carry a white band on their bottom edge; scaling from the top crops it out. */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#ECE8E1]">
                  <Image
                    src={slab.roomImage}
                    alt={`${slab.name} porcelain in a finished room`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-cover object-top origin-top scale-[1.08] transition-transform duration-700 ease-out group-hover:scale-[1.11]"
                  />
                </div>
                <div className="pt-4 flex flex-col xl:flex-row xl:items-baseline xl:justify-between gap-1 xl:gap-4">
                  <span className="font-serif text-xl text-[#1A1A1A] tracking-tight group-hover:text-bronze transition-colors">{slab.name}</span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#766A60] shrink-0">{slab.collection}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
