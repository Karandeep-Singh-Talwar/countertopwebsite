import React from 'react';
import { AUDIENCES } from './content';

/** The six trade buyers we supply, as a hairline-ruled 3 x 2 grid. */
export function AudienceGrid() {
  return (
    <section id="who-we-supply" className="scroll-mt-32 w-full bg-[#FAF8F5] py-24 md:py-32">
      <div className="max-w-[1680px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-4 border-b border-[#1A1A1A]/10">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-normal tracking-tight text-[#1A1A1A] leading-[1.05]">
            Who we <span className="italic font-light text-bronze">supply</span>
          </h2>
          <p className="max-w-md text-[#6C6863] text-base leading-relaxed">
            Trade accounts are open to businesses that buy porcelain for other people&apos;s homes and buildings.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.map((audience) => (
            <li key={audience.title} className="py-10 sm:pr-10 border-b border-[#1A1A1A]/10">
              <h3 className="font-serif text-2xl text-[#1A1A1A] tracking-tight">{audience.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#59534E] max-w-sm">{audience.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
