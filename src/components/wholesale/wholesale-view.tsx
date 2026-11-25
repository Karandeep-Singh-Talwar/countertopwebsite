'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { InCommonNav } from '@/components/in-common-nav';
import { InCommonFooter } from '@/components/in-common-footer';
import { BookCallModal } from '@/components/book-call-modal';
import { PORCELAIN_CATALOG, type PorcelainMaterial } from '@/data/porcelain-catalog-data';
import { WholesaleHero } from './wholesale-hero';
import { AudienceGrid } from './audience-grid';
import { CategorySplits } from './category-splits';
import { DesignGrid } from './design-grid';
import { LooksGrid } from './looks-grid';
import { OrderProcess } from './order-process';
import { PhotoBand } from './photo-band';
import { TradeAccountForm } from './trade-account-form';

interface ModalOptions {
  material?: string;
  sqFt?: number;
  service?: string;
}

export function WholesaleView() {
  const [catalog, setCatalog] = useState<PorcelainMaterial[]>(PORCELAIN_CATALOG);
  const [isBookCallOpen, setIsBookCallOpen] = useState(false);
  const [modal, setModal] = useState<ModalOptions>({ service: 'Wholesale and trade enquiry' });

  // The admin catalogue (served by /api/catalog) is the live source; the bundled list is the fallback.
  useEffect(() => {
    let isMounted = true;
    fetch('/api/catalog')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { items?: PorcelainMaterial[] } | null) => {
        if (isMounted && Array.isArray(data?.items) && data.items.length > 0) setCatalog(data.items);
      })
      .catch(() => {
        // Keep the bundled catalogue.
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const slabs = useMemo(() => catalog.filter((item) => item.category === 'porcelain-countertop'), [catalog]);
  const tileCount = useMemo(() => catalog.filter((item) => item.category === 'porcelain-tile').length, [catalog]);

  const openBookCall = (opts?: ModalOptions) => {
    setModal({ service: 'Wholesale and trade enquiry', ...opts });
    setIsBookCallOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1A1A1A]">
      <InCommonNav onOpenBookCall={openBookCall} onOpenQuoteModal={(opts) => openBookCall({ ...opts, service: 'Sample Swatch Request' })} />

      <main className="flex-1">
        <WholesaleHero slabCount={slabs.length} tileCount={tileCount} />
        <AudienceGrid />
        <CategorySplits />
        <DesignGrid slabs={slabs} />
        <LooksGrid />
        <OrderProcess />
        <PhotoBand />
        <TradeAccountForm />
      </main>

      <InCommonFooter
        onOpenBookCall={openBookCall}
        onOpenQuoteModal={(opts) => openBookCall({ ...opts, service: 'Sample Swatch Request' })}
        onOpenSwatches={() => openBookCall({ service: 'Sample Swatch Request' })}
      />

      <BookCallModal
        isOpen={isBookCallOpen}
        onClose={() => setIsBookCallOpen(false)}
        initialMaterial={modal.material}
        initialSqFt={modal.sqFt}
        initialService={modal.service}
      />
    </div>
  );
}
