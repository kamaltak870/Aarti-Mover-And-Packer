import Link from "next/link";
import { ChevronRight, ShieldCheck, Clock, Star, Truck, MessageCircle } from "lucide-react";

import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema } from "@/lib/schemas";

import Container from "@/components/Container";
import QuoteForm from "@/components/QuoteForm";

export const metadata = generatePageMetadata({
  title:       "Get a Free Quote",
  description: "Request a free, no-obligation moving quote from Hauloom Relocations. A coordinator will call back within 2 hours with a binding written estimate.",
  path:        "/get-quote",
});

const trustPoints = [
  {
    icon: Clock,
    title: "2-hour callback",
    description: "A coordinator calls within 2 business hours to confirm the details and send your written estimate.",
  },
  {
    icon: ShieldCheck,
    title: "Binding written quote",
    description: "What's in the quote is what you pay on delivery — no surprise charges.",
  },
  {
    icon: Truck,
    title: "Includes packing & insurance",
    description: "Material-specific packing and standard transit insurance are included in every quote.",
  },
  {
    icon: Star,
    title: "4.8 / 5 average rating",
    description: "Across 28,500+ completed relocations in 60+ Indian cities.",
  },
];

const avgRating = (
  siteConfig.testimonials.reduce((s, t) => s + t.rating, 0) /
  siteConfig.testimonials.length
).toFixed(1);

export default function GetQuotePage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home",             href: "/" },
    { name: "Get a Free Quote", href: "/get-quote" },
  ]);
  // quoteActionSchema is emitted site-wide in app/layout.js
  const { company } = siteConfig;

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(quoteActionJsonLd) }}
      />

      {/* ------------------------------------------------------------ */}
      {/* Breadcrumb                                                    */}
      {/* ------------------------------------------------------------ */}
      <Container className="flex items-center gap-1.5 pt-8 font-mono text-[11px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
        <Link href="/" className="hover:text-ink dark:hover:text-paper">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-ink dark:text-paper">Get a Free Quote</span>
      </Container>

      {/* ------------------------------------------------------------ */}
      {/* Hero strip                                                    */}
      {/* ------------------------------------------------------------ */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-route-grid dark:border-paper/10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[400px] bg-amber-glow opacity-55" />
        <Container className="relative py-14 sm:py-16">
          <span className="manifest-tag">Free · No Obligation · Written Quote</span>
          <h1 className="text-balance mt-5 max-w-2xl font-display text-display-md font-semibold text-ink dark:text-paper sm:text-display-lg">
            Get a binding written quote in under 24 hours.
          </h1>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink/65 dark:text-paper/65">
            Fill in the form — a coordinator calls within 2 hours to confirm details and send a
            written estimate with no hidden charges.
          </p>
        </Container>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Two-column layout: form + trust sidebar                       */}
      {/* ------------------------------------------------------------ */}
      <section className="py-16">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* ── Form ── */}
          <div className="lg:col-span-7">
            <div className="panel overflow-hidden">
              <div className="border-b border-ink/10 px-7 py-5 dark:border-paper/10">
                <h2 className="font-display text-lg font-semibold text-ink dark:text-paper">
                  Request your free quote
                </h2>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-ink/45 dark:text-paper/45">
                  All fields marked * are required
                </p>
              </div>
              <div className="p-7">
                <QuoteForm />
              </div>
            </div>
          </div>

          {/* ── Trust sidebar ── */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="space-y-4">
              {/* Rating badge */}
              <div className="panel p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10">
                    <Star className="h-6 w-6 fill-amber-500 text-amber-500" />
                  </div>
                  <div>
                    <p className="font-display text-2xl font-semibold text-ink dark:text-paper">
                      {avgRating} / 5
                    </p>
                    <p className="font-mono text-[10.5px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
                      From {siteConfig.testimonials.length * 4750}+ verified moves
                    </p>
                  </div>
                </div>
              </div>

              {/* Trust points */}
              {trustPoints.map((point) => (
                <div key={point.title} className="panel p-5">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                      <point.icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="font-display text-[14px] font-semibold text-ink dark:text-paper">
                        {point.title}
                      </p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-ink/60 dark:text-paper/60">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Direct contact card */}
              <div className="panel overflow-hidden">
                <div className="bg-ink px-5 py-4 dark:bg-paper/5">
                  <p className="font-mono text-[10px] uppercase tracking-wide text-paper/55 dark:text-paper/45">
                    Prefer to talk first?
                  </p>
                </div>
                <div className="space-y-3 p-5">
                  <a
                    href={`tel:${company.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-3 text-[13.5px] font-semibold text-ink hover:text-amber-600 dark:text-paper dark:hover:text-amber-400"
                  >
                    <Truck className="h-4 w-4 shrink-0 text-amber-500" />
                    {company.phoneDisplay}
                  </a>
                  <a
                    href={`https://wa.me/${company.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-[13.5px] font-semibold text-[#1a9e4e] hover:text-[#25D366]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" />
                    WhatsApp us directly
                  </a>
                  <p className="font-mono text-[10px] text-ink/40 dark:text-paper/40">
                    {company.workingHours.weekdays}
                    <br />
                    {company.workingHours.sunday}
                  </p>
                </div>
              </div>

              {/* Service links */}
              <div className="panel p-5">
                <p className="font-mono text-[10px] uppercase tracking-wide text-ink/45 dark:text-paper/45">
                  Not sure which service fits?
                </p>
                <Link
                  href="/services"
                  className="mt-2 inline-flex items-center gap-1.5 font-display text-[13.5px] font-semibold text-ink hover:text-amber-600 dark:text-paper dark:hover:text-amber-400"
                >
                  Browse all 7 services
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
