import { siteConfig } from "@/config/site";

/**
 * Next.js 15 App Router sitemap.xml generation.
 * Served at /sitemap.xml automatically by the framework.
 *
 * Generates entries for:
 *  - Static top-level pages (home, about, services index, fleet, gallery,
 *    service-areas, get-quote, contact)
 *  - Dynamic service detail pages (/services/[slug]) — one per service
 *
 * Priority and changefreq are set per page type:
 *  - Home: 1.0 / daily
 *  - Index pages (services, fleet, gallery): 0.9 / weekly
 *  - Detail pages: 0.8 / monthly
 *  - Utility pages (about, contact, get-quote): 0.7 / monthly
 */

const BASE = siteConfig.seo.siteUrl;

export default function sitemap() {
  const now = new Date().toISOString();

  const staticPages = [
    {
      url: BASE,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE}/services`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE}/fleet`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE}/gallery`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE}/service-areas`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${BASE}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE}/get-quote`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const servicePages = siteConfig.services.map((service) => ({
    url: `${BASE}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...servicePages];
}
