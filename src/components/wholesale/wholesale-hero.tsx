'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface WholesaleHeroProps {
  slabCount: number;
  tileCount: number;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export function WholesaleHero({ slabCount, tileCount }: WholesaleHeroProps) {
  const facts = [
    { value: '9 mm', label: 'Slab thickness, cut with a standard wet saw' },
    { value: '600×1200', label: 'Millimetre format for counters, walls and floors' },
    { value: String(slabCount), label: `Slab designs, ${tileCount} with matching floor tile` },
  ];

  return (
    <section className="relative w-full lg:min-h-[640px] lg:h-[88vh] lg:max-h-[960px] bg-[#1a1714] overflow-hidden">
      <motion.div
        initial={{ scale: 1.04, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: EASE }}
        className="absolute inset-0"
      >
        <Image
          src="/catalog/products/flooring_hero.jpg"
          alt="Large hall floored in white veined porcelain"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-[0.62]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-black/10 pointer-events-none" />
      </motion.div>

      <div className="relative z-10 min-h-[88vh] lg:min-h-0 lg:h-full max-w-[1680px] mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          className="lg:col-span-8 max-w-3xl"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-champagne font-medium mb-4">Wholesale and trade accounts</p>
          <h1 className="text-white text-4xl sm:text-6xl md:text-7xl font-serif font-normal tracking-tight leading-[1.04]">
            Porcelain slabs and tiles, <span className="italic font-light text-champagne">sold by the crate</span>
          </h1>
          <p className="mt-6 text-white/80 text-base sm:text-lg leading-relaxed max-w-2xl">
            9 mm porcelain countertop slabs and matching floor and wall tiles, shipped from our kilns to your site in timber
            crates. Priced per project on request.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="#trade-account"
              className="shimmer-liquid-sheen w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 bg-[#FAF8F5] text-[#1A1A1A] hover:bg-white text-xs uppercase tracking-[0.2em] font-medium transition-colors"
            >
              Open a trade account
            </Link>
            <Link
              href="/porcelain-countertops"
              className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 border border-white/40 hover:border-white text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors"
            >
              See the slab catalogue
            </Link>
          </div>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
          className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 sm:gap-6 lg:gap-8 border-t lg:border-t-0 lg:border-l border-white/20 pt-6 lg:pt-0 lg:pl-10"
        >
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-row-reverse justify-end items-baseline gap-4 sm:flex-col-reverse sm:gap-0">
              <dt className="sm:mt-1 text-white/70 text-xs sm:text-sm leading-snug">{fact.label}</dt>
              <dd className="text-white font-serif text-2xl sm:text-4xl tabular-nums shrink-0 min-w-[7.5rem] sm:min-w-0">{fact.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
