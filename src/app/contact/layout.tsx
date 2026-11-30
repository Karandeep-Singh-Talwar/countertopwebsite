import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Contact',
  description:
    'Book a call, order samples or ask for a quote on porcelain countertop slabs and matching floor and wall tiles.',
  path: '/contact',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
