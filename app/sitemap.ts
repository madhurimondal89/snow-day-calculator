import { MetadataRoute } from 'next';
import { POPULAR_CITIES, SNOW_BELT_CITIES } from '@/lib/location/cities';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://snowdaycalculatorfree.com').replace(/\/+$/, '');
  const now = new Date();
  const staticUpdateDate = new Date('2026-11-29T00:00:00Z');

  // Core static pages (Snow Day First)
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: 'hourly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/snow-day-calculator`,
      lastModified: now,
      changeFrequency: 'hourly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/snow-day-predictor`,
      lastModified: now,
      changeFrequency: 'hourly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/snow-forecast`,
      lastModified: now,
      changeFrequency: 'hourly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/weather-map`,
      lastModified: now,
    },
    {
      url: `${baseUrl}/weather`,
      lastModified: now,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: staticUpdateDate,
    },
    {
      url: `${baseUrl}/data-sources`,
      lastModified: staticUpdateDate,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: staticUpdateDate,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: staticUpdateDate,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: staticUpdateDate,
    },
  ];

  // Programmatic snow day calculator pages for all snow regions
  const snowDayRoutes: MetadataRoute.Sitemap = SNOW_BELT_CITIES.map((city) => ({
    url: `${baseUrl}/snow-day-calculator/${city.slug}`,
    lastModified: now,
  }));

  // General city weather pages
  const cityRoutes: MetadataRoute.Sitemap = POPULAR_CITIES.map((city) => ({
    url: `${baseUrl}/weather/${city.slug}`,
    lastModified: now,
  }));

  return [...staticRoutes, ...snowDayRoutes, ...cityRoutes];
}

