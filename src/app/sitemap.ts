import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { properties } from '@/lib/properties';
import { absoluteUrl } from '@/lib/seo';

const staticRoutes: Array<{
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
}> = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: siteConfig.links.listings, priority: 0.95, changeFrequency: 'daily' },
  { path: siteConfig.links.about, priority: 0.7, changeFrequency: 'monthly' },
  { path: siteConfig.links.contact, priority: 0.8, changeFrequency: 'monthly' },
  { path: siteConfig.links.privacy, priority: 0.35, changeFrequency: 'yearly' },
  { path: siteConfig.links.terms, priority: 0.35, changeFrequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route.path),
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...properties.map((property) => ({
      url: absoluteUrl(`/property/${property.slug}`),
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: property.featured ? 0.9 : 0.75,
      images: [property.image, ...property.gallery],
    })),
  ];
}
