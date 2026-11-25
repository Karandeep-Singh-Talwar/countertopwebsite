import React from 'react';
import { ORDER_STEPS, PACKAGING_SPECS } from './content';

/** The four steps of a trade order beside the box and slab specifications. */
export function OrderProcess() {
  return (
    <section id="how-it-works" className="scroll-mt-32 w-full bg-[#FAF8F5] py-24 md:py-32">
      <div className="max-w-[1680px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
        <div className="lg:col-span-7">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-normal tracking-tight text-[#1A1A1A] leading-[1.05] pb-8 border-b border-[#1A1A1A]/10">
            How a trade <span className="italic font-light text-bronze">order works</span>
          </h2>
          <ol className="mt-4">
            {ORDER_STEPS.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-4 py-8 border-b border-[#1A1A1A]/10">
                <span className="font-serif text-2xl text-bronze tabular-nums" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-serif text-2xl text-[#1A1A1A] tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#59534E] max-w-lg">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-white border border-[#1A1A1A]/10 p-8 sm:p-10 lg:sticky lg:top-40">
            <h3 className="font-serif text-2xl text-[#1A1A1A] tracking-tight">Packaging and specifications</h3>
            <p className="mt-2 text-sm text-[#6C6863] leading-relaxed">The same box for every design, slab or tile.</p>
            <dl className="mt-6 divide-y divide-[#1A1A1A]/10 border-t border-[#1A1A1A]/10">
              {PACKAGING_SPECS.map((spec) => (
                <div key={spec.label} className="flex items-baseline justify-between gap-6 py-3.5 text-sm">
                  <dt className="text-[#6C6863]">{spec.label}</dt>
                  <dd className="text-[#1A1A1A] font-medium tabular-nums text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
