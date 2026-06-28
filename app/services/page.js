import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { siteConfig }                              from "@/config/site";
import { buildBreadcrumbSchema, buildServiceListSchema } from "@/lib/schemas";
import { generatePageMetadata }                    from "@/lib/metadata";
import Container   from "@/components/Container";
import ServiceGrid from "@/components/ServiceGrid";
import CTAButton   from "@/components/CTAButton";

export const metadata = generatePageMetadata({
  title:       "Our Services",
  description: "Home relocation, office relocation, local shifting, intercity relocation, vehicle transportation, warehousing and packing — all from one coordinator, across 60+ Indian cities.",
  path:        "/services",
});

export default function ServicesPage() {
  const { services } = siteConfig;
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home",     href: "/" },
    { name: "Services", href: "/services" },
  ]);
  const listSchema = buildServiceListSchema();

  return (
    <>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />

      {/* Breadcrumb */}
      <Container className="flex items-center gap-1.5 pt-8 font-mono text-[11px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
        <Link href="/" className="hover:text-ink dark:hover:text-paper">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-ink dark:text-paper">Services</span>
      </Container>

      {/* Header */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-route-grid dark:border-paper/10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-amber-glow opacity-60" />
        <Container className="relative py-16 sm:py-20">
          <span className="manifest-tag">{services.length} Services · One Coordinator</span>
          <h1 className="text-balance mt-6 max-w-2xl font-display text-display-md font-semibold text-ink dark:text-paper sm:text-display-lg">
            Everything between your old address and your new one.
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink/65 dark:text-paper/65">
            From a single-room local shift to a cross-country office relocation, each service below
            runs through the same survey-pack-transit-deliver process and the same point of contact.
          </p>
        </Container>
      </section>

      {/* Grid */}
      <section className="py-20">
        <Container>
          <ServiceGrid services={services} columns={3} />
        </Container>
      </section>

      {/* CTA */}
      <section className="border-t border-ink/10 bg-ink/[0.02] py-20 dark:border-paper/10 dark:bg-paper/[0.02]">
        <Container>
          <div className="waybill-divider relative overflow-hidden rounded-[28px] border border-dashed border-t-0 bg-ink px-8 py-14 text-center text-paper sm:px-16">
            <div className="pointer-events-none absolute inset-0 bg-route-grid opacity-[0.07]" />
            <div className="relative">
              <h2 className="text-balance mx-auto max-w-xl font-display text-display-md font-semibold">
                Not sure which service fits your move?
              </h2>
              <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-paper/65">
                Tell us what you&apos;re moving and where — we&apos;ll recommend the right combination
                and send a written quote within 24 hours.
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
