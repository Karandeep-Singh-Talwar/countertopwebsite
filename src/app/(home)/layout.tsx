import type { Metadata } from 'next';
import { SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';

const TITLE = `${SITE_NAME} | 9 mm Porcelain Countertops and Matching Floor Tiles`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_US',
    title: TITLE,
    description: SITE_DESCRIPTION,
    url: '/',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
