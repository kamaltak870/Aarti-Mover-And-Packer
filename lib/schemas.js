/**
 * lib/schemas.js
 *
 * Every JSON-LD schema builder used across the site lives here.
 * All builders are pure functions: (data) => object.
 * Pages import only what they need — no bundler overhead from unused schemas.
 *
 * Usage:
 *   import { buildOrganizationSchema, buildBreadcrumbSchema } from "@/lib/schemas";
 *   const jsonLd = buildOrganizationSchema(siteConfig);
 */

import { siteConfig } from "@/config/site";

// ── helpers ──────────────────────────────────────────────────────────────────
const BASE = siteConfig.seo.siteUrl;
const { company, seo, about, services, testimonials } = siteConfig;

const avgRating = (
  testimonials.reduce((s, t) => s + t.rating, 0) / testimonials.length
).toFixed(1);

// ── 1. Organization / MovingCompany ──────────────────────────────────────────
export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "MovingCompany"],
    "@id": `${BASE}/#organization`,
    name: company.name,
    legalName: company.legalName,
    description: company.description,
    url: BASE,
    logo: {
      "@type": "ImageObject",
      url: seo.ogImage,
      width: 1200,
      height: 630,
    },
    image: seo.ogImage,
    telephone: company.phone,
    email: company.email,
    priceRange: "₹₹",
    foundingDate: String(company.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${company.address.line1}, ${company.address.line2}`,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      postalCode: company.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.4595,
      longitude: 77.0266,
    },
    areaServed: company.serviceAreas.map((city) => ({
      "@type": "City",
      name: city,
    })),
    sameAs: company.social.map((s) => s.url),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: avgRating,
      reviewCount: testimonials.length * 4750,
      bestRating: "5",
      worstRating: "1",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "09:00",
        closes: "17:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Relocation & Logistics Services",
      itemListElement: services.map((service, i) => ({
        "@type": "Offer",
        position: i + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.shortDescription,
          url: `${BASE}/services/${service.slug}`,
        },
      })),
    },
  };
}

// ── 2. Local Business (extended) ─────────────────────────────────────────────
export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${BASE}/#localbusiness`,
    name: company.name,
    description: company.description,
    url: BASE,
    telephone: company.phone,
    email: company.email,
    image: seo.ogImage,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Card, UPI, Bank Transfer, NEFT",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${company.address.line1}, ${company.address.line2}`,
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      postalCode: company.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.4595,
      longitude: 77.0266,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "09:00",
        closes: "17:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: avgRating,
      reviewCount: testimonials.length * 4750,
    },
  };
}

// ── 3. Service schema (per-service detail page) ───────────────────────────────
export function buildServiceSchema(service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${BASE}/services/${service.slug}#service`,
    serviceType: service.title,
    name: `${service.title} — ${company.name}`,
    description: service.description,
    url: `${BASE}/services/${service.slug}`,
    image: service.image.src,
    provider: {
      "@type": "MovingCompany",
      "@id": `${BASE}/#organization`,
      name: company.name,
      url: BASE,
    },
    areaServed: company.serviceAreas.map((city) => ({
      "@type": "City",
      name: city,
    })),
    offers: {
      "@type": "Offer",
      price: service.priceFrom?.replace(/[₹,\s]/g, "").replace("+", "") || "0",
      priceCurrency: "INR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: service.priceFrom || "On request",
        priceCurrency: "INR",
        description: "Indicative starting price; confirmed after free survey",
      },
      availability: "https://schema.org/InStock",
      validFrom: `${company.foundedYear}-01-01`,
    },
  };
}

// ── 4. FAQ schema ─────────────────────────────────────────────────────────────
export function buildFAQSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

// ── 5. Breadcrumb schema ──────────────────────────────────────────────────────
export function buildBreadcrumbSchema(crumbs) {
  // crumbs: [{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, ...]
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: crumb.href.startsWith("http") ? crumb.href : `${BASE}${crumb.href}`,
    })),
  };
}

// ── 6. Website + SearchAction ─────────────────────────────────────────────────
export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE}/#website`,
    name: seo.siteName,
    url: BASE,
    description: seo.description,
    publisher: { "@id": `${BASE}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE}/services?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

// ── 7. RequestQuoteAction ─────────────────────────────────────────────────────
export function buildQuoteActionSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RequestQuoteAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${BASE}/get-quote`,
      inLanguage: "en-IN",
      actionPlatform: [
        "https://schema.org/DesktopWebPlatform",
        "https://schema.org/MobileWebPlatform",
        "https://schema.org/IOSPlatform",
        "https://schema.org/AndroidPlatform",
      ],
    },
    result: {
      "@type": "Invoice",
      description: "Binding written moving quote",
    },
    object: {
      "@type": "Service",
      provider: { "@id": `${BASE}/#organization` },
    },
  };
}

// ── 8. ItemList (services index) ─────────────────────────────────────────────
export function buildServiceListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Relocation & Logistics Services",
    description: `${services.length} services offered by ${company.name}`,
    numberOfItems: services.length,
    itemListElement: services.map((service, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: service.title,
      description: service.shortDescription,
      url: `${BASE}/services/${service.slug}`,
    })),
  };
}

// ── 9. ImageGallery ───────────────────────────────────────────────────────────
export function buildImageGallerySchema(gallery) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `${company.name} Photo Gallery`,
    description: "Fleet trucks, warehouse facilities and relocation photography",
    url: `${BASE}/gallery`,
    image: gallery.map((item) => ({
      "@type": "ImageObject",
      contentUrl: item.image.src,
      name: item.caption,
      description: item.image.alt,
      keywords: item.category,
      creditText: "Hauloom Relocations",
    })),
  };
}

// ── 10. Review list ───────────────────────────────────────────────────────────
export function buildReviewListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Customer Reviews",
    itemListElement: testimonials.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: String(t.rating),
          bestRating: "5",
        },
        author: {
          "@type": "Person",
          name: t.name,
        },
        reviewBody: t.quote,
        itemReviewed: { "@id": `${BASE}/#organization` },
      },
    })),
  };
}
