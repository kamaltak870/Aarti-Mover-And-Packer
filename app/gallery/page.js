import Link from "next/link";
import { ChevronRight, Camera } from "lucide-react";

import { siteConfig }                               from "@/config/site";
import { buildBreadcrumbSchema, buildImageGallerySchema } from "@/lib/schemas";
import { generatePageMetadata }                     from "@/lib/metadata";
import Container  from "@/components/Container";
import GalleryGrid from "@/components/GalleryGrid";
import CTAButton  from "@/components/CTAButton";

const CATEGORIES = ["Trucks & Fleet", "Warehousing", "Relocation"];

// export const metadata = generatePageMetadata({
//   title:       "Gallery",
//   description: "Trucks, warehousing and relocation photography from Hauloom Relocations — real moves, real fleet, real facilities.",
//   path:        "/gallery",
// });

export default function GalleryPage() {
  const { gallery } = siteConfig;
  const breadcrumbSchema   = buildBreadcrumbSchema([
    { name: "Home",    href: "/" },
    { name: "Gallery", href: "/gallery" },
  ]);
  const imageGallerySchema = buildImageGallerySchema(gallery);

  const catCounts = CATEGORIES.reduce((acc, cat) => {
    acc[cat] = gallery.filter((g) => g.category === cat).length;
    return acc;
  }, {});

  return (
    <>
      <script type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageGallerySchema) }} />

      {/* Breadcrumb */}
      <Container className="flex items-center gap-1.5 pt-8 font-mono text-[11px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
        <Link href="/" className="hover:text-ink dark:hover:text-paper">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-ink dark:text-paper">Gallery</span>
      </Container>

      {/* Header */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-route-grid dark:border-paper/10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-amber-glow opacity-60" />
        <Container className="relative py-16 sm:py-20">
          <span className="manifest-tag">
            <Camera className="h-3 w-3" />
            {gallery.length} Photos · {CATEGORIES.length} Categories
          </span>
          <h1 className="text-balance mt-6 max-w-2xl font-display text-display-md font-semibold text-ink dark:text-paper sm:text-display-lg">
            Real moves, real fleet, real facilities.
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink/65 dark:text-paper/65">
            Every image here is from an actual Hauloom job — no stock photography, no staged shots.
            Filter by category or open any image to view it full-screen.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            {CATEGORIES.map((cat) => (
              <div key={cat} className="rounded-xl border border-ink/10 bg-paper/60 px-5 py-3.5 backdrop-blur-sm dark:border-paper/10 dark:bg-ink-soft/60">
                <p className="font-display text-xl font-semibold text-ink dark:text-paper">{catCounts[cat]}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-ink/50 dark:text-paper/50">{cat}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Grid */}
      <section className="py-16">
        <Container>
          <GalleryGrid items={gallery} />
        </Container>
      </section>

      {/* CTA */}
      <section className="border-t border-ink/10 bg-ink/[0.02] py-20 dark:border-paper/10 dark:bg-paper/[0.02]">
        <Container>
          <div className="waybill-divider relative overflow-hidden rounded-[28px] border border-dashed border-t-0 bg-ink px-8 py-14 text-center text-paper sm:px-16">
            <div className="pointer-events-none absolute inset-0 bg-route-grid opacity-[0.07]" />
            <div className="relative">
              <h2 className="text-balance mx-auto max-w-xl font-display text-display-md font-semibold">
                Ready to see this kind of care applied to your move?
              </h2>
              <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-paper/65">
                Tell us where you&apos;re moving from and to — a coordinator sends a written quote within 24 hours.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <CTAButton href="/get-quote">Get a Free Quote</CTAButton>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
