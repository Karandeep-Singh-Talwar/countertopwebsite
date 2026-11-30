import type { Metadata } from 'next';

/** Public origin used for canonicals, the sitemap and structured data. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://countertopwebsite.vercel.app';

export const SITE_NAME = 'Carrara & Clay';

export const SITE_DESCRIPTION =
  '9 mm porcelain countertop slabs and matching floor and wall tiles your own tile contractor can install, plus granite, quartz and quartzite. Shipped direct nationwide.';

interface PageMeta {
  title: string;
  description: string;
  path: string;
}

/** Title, description, canonical and Open Graph tags for one route. */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_US',
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
    },
  };
}
