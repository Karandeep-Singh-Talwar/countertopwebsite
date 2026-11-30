'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { InCommonNav } from '@/components/in-common-nav';
import { InCommonFooter } from '@/components/in-common-footer';
import { BookCallModal } from '@/components/book-call-modal';
import { RoomVisualizer } from '@/components/room-visualizer/room-visualizer';

interface VisualizerFromParamsProps {
  onConsultLook: (material: string) => void;
}

/** Reads ?material= and ?preset= deep links. Only this part waits for the URL, so the page shell still prerenders. */
function VisualizerFromParams({ onConsultLook }: VisualizerFromParamsProps) {
  const searchParams = useSearchParams();
  return (
    <RoomVisualizer
      initialMaterial={searchParams.get('material')}
      initialPreset={searchParams.get('preset')}
      onConsultLook={onConsultLook}
    />
  );
}

export default function VisualizerPage() {
  const [isBookCallOpen, setIsBookCallOpen] = useState(false);
  const [modalInitialMaterial, setModalInitialMaterial] = useState('Calcatta Extra (600x1200mm Vitrified Porcelain)');
  const [modalInitialSqFt, setModalInitialSqFt] = useState(55);

  const handleOpenBookCall = (opts?: { material?: string; sqFt?: number; service?: string }) => {
    if (opts?.material) setModalInitialMaterial(opts.material);
    if (opts?.sqFt) setModalInitialSqFt(opts.sqFt);
    setIsBookCallOpen(true);
  };

  const handleOpenQuoteModal = (opts?: { material?: string; sqFt?: number }) => {
    handleOpenBookCall({
      material: opts?.material,
      sqFt: opts?.sqFt,
      service: 'Visualizer Room Review',
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1A1A1A]">
      <InCommonNav onOpenBookCall={handleOpenBookCall} onOpenQuoteModal={handleOpenQuoteModal} />

      <main className="flex-1 pt-24 md:pt-32">
        <section className="max-w-[1680px] mx-auto px-6 md:px-12 py-12 md:py-16 border-b border-[#1A1A1A]/10">
          <p className="text-xs uppercase tracking-[0.3em] text-[#6C6863] mb-4">Room Visualizer</p>
          <h1 className="font-serif text-4xl md:text-6xl tracking-tight max-w-3xl">
            See our surfaces in <span className="italic font-light">your</span> kitchen.
          </h1>
          <p className="mt-6 max-w-2xl text-[#6C6863]">
            Snap your counters with your phone camera, outline the countertop and backsplash, then swap between every
            slab in our collection. Your room&apos;s own light and shadows are kept, so what you see is close to what gets installed.
          </p>
        </section>

        <section className="max-w-[1680px] mx-auto px-6 md:px-12 py-12 md:py-16">
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-xs uppercase tracking-[0.2em] text-[#6C6863] font-mono animate-pulse">
                  Loading Studio Visualizer...
                </div>
              </div>
            }
          >
            <VisualizerFromParams
              onConsultLook={(material) => handleOpenBookCall({ material, service: 'Visualizer Room Review' })}
            />
          </Suspense>
        </section>
      </main>

      <InCommonFooter onOpenBookCall={handleOpenBookCall} onOpenQuoteModal={handleOpenQuoteModal} onOpenSwatches={() => {}} />

      <BookCallModal
        isOpen={isBookCallOpen}
        onClose={() => setIsBookCallOpen(false)}
        initialMaterial={modalInitialMaterial}
        initialSqFt={modalInitialSqFt}
      />
    </div>
  );
}
