import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/config/site";
import { buildFAQSchema } from "@/lib/schemas";
import { generatePageMetadata } from "@/lib/metadata";
import Container from "@/components/Container";
import SectionHeader from "@/components/SectionHeader";

// Homepage overrides the root layout title so it reads as a standalone
// brand + keyword statement rather than "Home | Hauloom Relocations".
export const metadata = generatePageMetadata({
  title: "Premium Movers, Packers & Logistics in India",
  description: siteConfig.seo.description,
  path: "/",
});

import Hero from "@/sections/Hero";
import ServicesPreview from "@/sections/ServicesPreview";
import WhyChooseUs from "@/sections/WhyChooseUs";
import HowItWorks from "@/sections/HowItWorks";
import FleetPreview from "@/sections/FleetPreview";
import CoverageAreas from "@/sections/CoverageAreas";
import Testimonials from "@/sections/Testimonials";
import FAQPreview from "@/sections/FAQPreview";
import MapPreview from "@/sections/MapPreview";
import CTASection from "@/sections/CTASection";

export default function HomePage() {
  const { trustBar, gallery, faqs } = siteConfig;
  const faqSchema = buildFAQSchema(faqs);

  return (
    <>
      {/* Home page FAQ JSON-LD — page-level schemas go here;
          site-wide schemas (Org, LocalBusiness, Website, QuoteAction)
          are already emitted once in app/layout.js */}
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Hero />

      {/* ── Trust bar ── */}
      <section className="border-b border-ink/10 bg-ink text-paper dark:border-paper/10">
        <div className="section-shell">
          <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-4">
            {trustBar.map((item) => (
              <div key={item.label} className="text-center sm:text-left">
                <p className="font-display text-3xl font-semibold">
                  {item.value}
                </p>
                <p className="mt-1 font-mono text-[10.5px] uppercase tracking-wide text-paper/55">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServicesPreview />
      <WhyChooseUs />
      <HowItWorks />
      <FleetPreview />
      <CoverageAreas />

      {/* ── Gallery teaser ── */}
      <section id="gallery" className="py-24">
        <div className="section-shell">
          <SectionHeader
            tag="From the Field"
            title="Recent moves, in pictures."
          />
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {gallery.map((item) => (
              <div
                key={item.id}
                className="group relative aspect-square overflow-hidden rounded-xl">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 270px, 50vw"
                  className="object-cover transition-transform duration-500 ease-premium group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 via-ink/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="p-4 font-mono text-[11px] uppercase tracking-wide text-paper">
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 font-display text-sm font-semibold
                text-ink hover:text-amber-600 dark:text-paper dark:hover:text-amber-400">
              View full gallery
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />
      <FAQPreview />
      <MapPreview />
      <CTASection />
    </>
  );
}
