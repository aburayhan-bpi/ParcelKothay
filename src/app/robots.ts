import { MetadataRoute } from 'next';
import { WEBSITE_DETAILS } from '@/lib/constants';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = WEBSITE_DETAILS.SITE_URL;

  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/contact'],
      disallow: ['/dashboard/', '/api/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
