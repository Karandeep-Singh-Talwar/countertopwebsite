import type { Metadata } from 'next';
import { WholesaleView } from '@/components/wholesale/wholesale-view';

export const metadata: Metadata = {
  title: 'Wholesale Porcelain Slabs and Tiles | Carrara & Clay',
  description:
    'Trade accounts for developers, designers, architects, contractors, fabricators and bulk buyers. 9 mm porcelain slabs and 600×1200 mm tiles, shipped by the crate.',
};

export default function WholesalePage() {
  return <WholesaleView />;
}
