/**
 * lib/metadata.js
 *
 * Central metadata factory. Every page (except the root layout, which uses
 * the static export from app/layout.js) calls generatePageMetadata() to
 * produce consistent, DRY Next.js metadata objects without repeating
 * siteName, siteUrl, twitterHandle etc. on every route.
 *
 * Usage:
 *   import { generatePageMetadata } from "@/lib/metadata";
 *
 *   export const metadata = generatePageMetadata({
 *     title: "Get a Free Quote",
 *     description: "...",
 *     path: "/get-quote",
 *     image: "https://...",   // optional, falls back to global OG image
 *   });
 */

import { siteConfig } from "@/config/site";

const { seo } = siteConfig;

/**
 * @param {{
 *   title: string,
 *   description: string,
 *   path: string,
 *   image?: string,
 *   noIndex?: boolean,
 * }} opts
 * @returns {import("next").Metadata}
 */
export function generatePageMetadata({ title, description, path, image, noIndex = false }) {
  const canonicalUrl = `${seo.siteUrl}${path}`;
  const ogImage = image || seo.ogImage;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: seo.locale,
      siteName: seo.siteName,
      url: canonicalUrl,
      title: `${title} | ${seo.siteName}`,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} — ${seo.siteName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: seo.twitterHandle,
      creator: seo.twitterHandle,
      title: `${title} | ${seo.siteName}`,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}

/**
 * Build a standard breadcrumb trail from the current path.
 * Useful for both JSON-LD and visual breadcrumb components.
 *
 * buildBreadcrumbs("/services/home-relocation")
 * → [{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: "Home Relocation", href: "/services/home-relocation" }]
 *
 * @param {string} path - current path, e.g. "/services/home-relocation"
 * @param {Record<string,string>} [overrides] - segment label overrides, e.g. { "home-relocation": "Home Relocation" }
 */
export function buildBreadcrumbs(path, overrides = {}) {
  const segments = path.replace(/^\//, "").split("/").filter(Boolean);
  const crumbs = [{ name: "Home", href: "/" }];

  let running = "";
  for (const seg of segments) {
    running += `/${seg}`;
    const label =
      overrides[seg] ||
      seg
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
    crumbs.push({ name: label, href: running });
  }

  return crumbs;
}
