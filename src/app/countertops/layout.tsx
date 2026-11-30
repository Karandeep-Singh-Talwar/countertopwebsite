import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Countertops in Porcelain, Granite, Quartz and Quartzite',
  description:
    'Compare countertop slabs in four materials: 9 mm porcelain your tile contractor cuts on site, granite, quartz that never needs sealing, and quartzite.',
  path: '/countertops',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
