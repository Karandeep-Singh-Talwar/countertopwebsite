import { WholesaleView } from '@/components/wholesale/wholesale-view';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Wholesale Porcelain Slabs and Tiles',
  description:
    'Trade accounts for developers, designers, architects, contractors, fabricators and bulk buyers. 9 mm porcelain slabs and 600×1200 mm tiles, shipped by the crate.',
  path: '/wholesale',
});

export default function WholesalePage() {
  return <WholesaleView />;
}
