import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Floor Tiles and Slabs',
  description:
    '600×1200 mm porcelain floor tiles rated PEI IV, plus granite pavers, quartz tiles and quartzite, so one floor runs through the whole plan.',
  path: '/flooring',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
