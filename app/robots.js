import { siteConfig } from "@/config/site";

/**
 * Next.js 15 App Router robots.txt generation.
 * Served at /robots.txt automatically by the framework.
 *
 * Disallows API routes and utility paths; allows all public pages.
 * References the generated sitemap.xml so crawlers discover it.
 */
export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/_next/",
          "/admin/",
          "/*.json$",
        ],
      },
      // Prevent AI training crawlers while keeping search crawlers
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "CCBot",
          "anthropic-ai",
          "Claude-Web",
          "Omgilibot",
        ],
        disallow: "/",
      },
    ],
    sitemap: `${siteConfig.seo.siteUrl}/sitemap.xml`,
    host: siteConfig.seo.siteUrl,
  };
}
