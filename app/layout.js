import { Bricolage_Grotesque, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";

import { ThemeProvider }  from "@/components/theme-provider";
import Navbar             from "@/components/Navbar";
import Footer             from "@/components/Footer";
import ScrollToTop        from "@/components/ScrollToTop";
import { siteConfig }     from "@/config/site";
import {
  buildOrganizationSchema,
  buildLocalBusinessSchema,
  buildWebsiteSchema,
  buildQuoteActionSchema,
} from "@/lib/schemas";

import "./globals.css";

// ── Google Fonts ──────────────────────────────────────────────────────────────
const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const bodyFont = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});
const monoFont = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

// ── Root metadata (all pages inherit / override) ──────────────────────────────
export const metadata = {
  metadataBase: new URL(siteConfig.seo.siteUrl),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description:  siteConfig.seo.description,
  keywords:     siteConfig.seo.keywords,
  authors:      [{ name: siteConfig.company.legalName, url: siteConfig.seo.siteUrl }],
  creator:      siteConfig.company.legalName,
  publisher:    siteConfig.company.legalName,
  applicationName: siteConfig.seo.siteName,
  category:     "Movers, Packers & Logistics",
  alternates:   { canonical: "/" },
  openGraph: {
    type:      "website",
    locale:    siteConfig.seo.locale,
    url:       siteConfig.seo.siteUrl,
    siteName:  siteConfig.seo.siteName,
    title:     siteConfig.seo.defaultTitle,
    description: siteConfig.seo.description,
    images: [{
      url:    siteConfig.seo.ogImage,
      width:  1200,
      height: 630,
      alt:    siteConfig.seo.defaultTitle,
    }],
  },
  twitter: {
    card:        "summary_large_image",
    site:        siteConfig.seo.twitterHandle,
    creator:     siteConfig.seo.twitterHandle,
    title:       siteConfig.seo.defaultTitle,
    description: siteConfig.seo.description,
    images:      [siteConfig.seo.ogImage],
  },
  robots: {
    index:  true,
    follow: true,
    googleBot: {
      index:               true,
      follow:              true,
      "max-image-preview": "large",
      "max-snippet":       -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    // Replace with real codes from Google/Bing Search Console before launch
    google: "REPLACE_WITH_GOOGLE_VERIFICATION_CODE",
    other:  { "msvalidate.01": ["REPLACE_WITH_BING_VERIFICATION_CODE"] },
  },
};

export const viewport = {
  themeColor: siteConfig.seo.themeColor,
  width:        "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// ── Root layout ───────────────────────────────────────────────────────────────
export default function RootLayout({ children }) {
  // Four site-wide JSON-LD blocks injected once in the root layout.
  // Page-level schemas (Service, FAQPage, BreadcrumbList) are added
  // individually by each route using the builders from lib/schemas.js.
  const orgSchema    = buildOrganizationSchema();
  const localSchema  = buildLocalBusinessSchema();
  const siteSchema   = buildWebsiteSchema();
  const quoteSchema  = buildQuoteActionSchema();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema)   }} />
        <script type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />
        <script type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema)  }} />
        <script type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(quoteSchema) }} />
      </head>
      <body className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} font-body antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]
              focus:rounded-lg focus:bg-amber-500 focus:px-4 focus:py-2 focus:text-ink"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
