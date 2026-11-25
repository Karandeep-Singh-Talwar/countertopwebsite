import React from 'react';
import Image from 'next/image';
import { GALLERY_PHOTOS } from './content';

/** Finished rooms, shown as a three-up photograph band. */
export function PhotoBand() {
  return (
    <section aria-labelledby="finished-rooms" className="w-full bg-[#F3EFE8] py-24 md:py-32">
      <div className="max-w-[1680px] mx-auto px-6 md:px-12">
        <h2
          id="finished-rooms"
          className="text-4xl sm:text-5xl md:text-6xl font-serif font-normal tracking-tight text-[#1A1A1A] leading-[1.05] pb-8 mb-12 border-b border-[#1A1A1A]/10"
        >
          Finished <span className="italic font-light text-bronze">rooms</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {GALLERY_PHOTOS.map((photo) => (
            <div key={photo.src} className="relative aspect-[4/5] overflow-hidden bg-[#ECE8E1]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
