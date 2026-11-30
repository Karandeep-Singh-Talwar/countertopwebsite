import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Countertop Visualizer',
  description:
    'Upload a photo of your kitchen, outline the counters and backsplash, and preview every slab in our collection in your own room light.',
  path: '/visualizer',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
