import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

const ROUTES = [
  '',
  '/porcelain-countertops',
  '/porcelain-tiles',
  '/countertops',
  '/backsplash-walltile',
  '/flooring',
  '/wholesale',
  '/visualizer',
  '/contact',
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({ url: `${SITE_URL}${route}` }));
}
