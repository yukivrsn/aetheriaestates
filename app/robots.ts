import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/private-portal/', '/api/admin/'],
    },
    sitemap: 'https://aetheriaestates.com/sitemap.xml',
  };
}
