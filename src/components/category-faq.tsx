import React from 'react';

export interface FaqItem {
  question: string;
  answer: string;
}

interface CategoryFaqProps {
  heading: string;
  items: readonly FaqItem[];
}

/** Plain question-and-answer list, rendered open so the answers are in the page HTML. */
export function CategoryFaq({ heading, items }: CategoryFaqProps) {
  return (
    <section className="w-full border-t border-[#1A1A1A]/10 bg-[#FAF8F5]">
      <div className="max-w-[1680px] mx-auto px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-20">
        <h2 className="text-3xl sm:text-4xl font-serif font-normal tracking-tight text-[#1A1A1A] leading-[1.1]">{heading}</h2>
        <dl className="divide-y divide-[#1A1A1A]/10 border-y border-[#1A1A1A]/10">
          {items.map((item) => (
            <div key={item.question} className="py-7">
              <dt>
                <h3 className="text-lg sm:text-xl font-serif text-[#1A1A1A]">{item.question}</h3>
              </dt>
              <dd className="mt-3 text-base leading-relaxed text-[#59534E] max-w-2xl">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
