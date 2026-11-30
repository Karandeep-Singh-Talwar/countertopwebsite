import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Backsplash and Wall Tile',
  description:
    'Porcelain slabs and tiles that run from the countertop to the ceiling, with quartzite, granite and quartz for feature walls and splashbacks.',
  path: '/backsplash-walltile',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
