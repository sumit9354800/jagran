import type { MetadataRoute } from 'next';
import { SERVICES, SITE } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/enquiry', ...SERVICES.map((s) => `/services/${s.slug}`)].map((path) => ({
    url: `${SITE.url}${path}`,
  }));
}
