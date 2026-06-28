import Link from "next/link";
import { ChevronRight, MapPin, Clock, Building2 } from "lucide-react";

import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema } from "@/lib/schemas";

import Container from "@/components/Container";
import CTAButton from "@/components/CTAButton";

export const metadata = {
  title: "Service Areas",
  description: "Aarti Movers Service Areas",
};

const REGION_ORDER = ["North", "West", "South", "East"];

const coverageBadgeStyles = {
  "Primary Hub":
    "border-amber-500/30 bg-amber-500/15 text-amber-700 dark:text-amber-400",
  "Full Local Coverage":
    "border-route/20 bg-route-soft text-route dark:border-route/30 dark:bg-route/15",
  "Scheduled Lane Coverage":
    "border-steel-200 bg-steel-100 text-steel-700 dark:border-steel-700/40 dark:bg-steel-700/20 dark:text-steel-200",
};

export default function ServiceAreasPage() {
  const { serviceAreas, company } = siteConfig;
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", href: "/" },
    { name: "Service Areas", href: "/service-areas" },
  ]);

  const stateCount = new Set(serviceAreas.map((a) => a.state)).size;
  const regionCount = new Set(serviceAreas.map((a) => a.region)).size;
  const primaryHub = serviceAreas.find((a) => a.isPrimaryHub);

  const regionGroups = REGION_ORDER.map((region) => ({
    region,
    areas: serviceAreas.filter((a) => a.region === region),
  })).filter((group) => group.areas.length > 0);

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ------------------------------------------------------------ */}
      {/* Breadcrumb                                                    */}
      {/* ------------------------------------------------------------ */}
      <Container className="flex items-center gap-1.5 pt-8 font-mono text-[11px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
        <Link href="/" className="hover:text-ink dark:hover:text-paper">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-ink dark:text-paper">Service Areas</span>
      </Container>

      {/* ------------------------------------------------------------ */}
      {/* Header + stats                                                */}
      {/* ------------------------------------------------------------ */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-route-grid dark:border-paper/10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-amber-glow opacity-60" />
        <Container className="relative py-16 sm:py-20">
          <span className="manifest-tag">Pan-India Coverage</span>
          <h1 className="text-balance mt-6 max-w-2xl font-display text-display-md font-semibold text-ink dark:text-paper sm:text-display-lg">
            One hub, scheduled lanes, and a fleet that knows the route.
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink/65 dark:text-paper/65">
            Some cities get a locally stationed crew and same-day dispatch;
            others are served on regular scheduled lanes from the nearest hub.
            Either way, one coordinator manages the whole route.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-dashed border-ink/15 pt-8 dark:border-paper/15 sm:grid-cols-4">
            <div>
              <p className="font-display text-2xl font-semibold text-ink dark:text-paper">
                {serviceAreas.length}
              </p>
              <p className="mt-1 font-mono text-[10.5px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
                Cities Served
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-ink dark:text-paper">
                {stateCount}
              </p>
              <p className="mt-1 font-mono text-[10.5px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
                States Served
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-ink dark:text-paper">
                {regionCount}
              </p>
              <p className="mt-1 font-mono text-[10.5px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
                Regions Covered
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-ink dark:text-paper">
                {primaryHub?.city}
              </p>
              <p className="mt-1 font-mono text-[10.5px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
                Primary Hub
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Coverage grid — grouped by region                             */}
      {/* ------------------------------------------------------------ */}
      <section className="py-20">
        <Container>
          <h2 className="font-display text-lg font-semibold text-ink dark:text-paper">
            Coverage by region
          </h2>
          <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-ink/60 dark:text-paper/60">
            A quick map of where each city sits, before the detail below.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 dark:border-paper/10 dark:bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
            {regionGroups.map((group) => (
              <div key={group.region} className="bg-paper p-6 dark:bg-ink">
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink/45 dark:text-paper/45">
                  {group.region} India
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.areas.map((area) => (
                    <li
                      key={area.id}
                      className="flex items-center gap-2 text-[13.5px] text-ink/80 dark:text-paper/80">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                      {area.city}
                      {area.isPrimaryHub ? (
                        <span className="rounded-full bg-amber-500/15 px-1.5 py-0.5 font-mono text-[9px] uppercase text-amber-700 dark:text-amber-400">
                          Hub
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Service area cards                                            */}
      {/* ------------------------------------------------------------ */}
      <section className="border-t border-ink/10 bg-ink/[0.02] py-20 dark:border-paper/10 dark:bg-paper/[0.02]">
        <Container>
          <h2 className="font-display text-lg font-semibold text-ink dark:text-paper">
            Every city, in detail
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {serviceAreas.map((area) => (
              <article key={area.id} className="panel flex flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink dark:text-paper">
                      {area.city}
                    </h3>
                    <p className="mt-0.5 text-[12.5px] text-ink/50 dark:text-paper/50">
                      {area.state} · {area.region} India
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    {area.isPrimaryHub ? (
                      <Building2 className="h-4 w-4" />
                    ) : (
                      <MapPin className="h-4 w-4" />
                    )}
                  </span>
                </div>

                <span
                  className={`mt-4 inline-flex w-fit items-center rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide ${
                    coverageBadgeStyles[area.coverageType] ||
                    coverageBadgeStyles["Scheduled Lane Coverage"]
                  }`}>
                  {area.coverageType}
                </span>

                <p className="mt-3 flex-1 text-[13px] leading-relaxed text-ink/65 dark:text-paper/65">
                  {area.description}
                </p>

                <div className="mt-4 flex items-center gap-2 border-t border-dashed border-ink/15 pt-4 text-[12.5px] text-ink/60 dark:border-paper/15 dark:text-paper/60">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-ink/40 dark:text-paper/40" />
                  {area.responseTime}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Closing CTA                                                   */}
      {/* ------------------------------------------------------------ */}
      <section className="py-20">
        <Container>
          <div className="waybill-divider relative overflow-hidden rounded-[28px] border border-dashed border-t-0 bg-ink px-8 py-14 text-center text-paper sm:px-16">
            <div className="pointer-events-none absolute inset-0 bg-route-grid opacity-[0.07]" />
            <div className="relative">
              <span className="manifest-tag !border-paper/20 !bg-paper/[0.06] !text-paper/70">
                {serviceAreas.length} Cities · {stateCount} States · One
                Coordinator
              </span>
              <h2 className="text-balance mx-auto mt-5 max-w-xl font-display text-display-md font-semibold">
                Don&apos;t see your city listed?
              </h2>
              <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-paper/65">
                That doesn&apos;t mean we can&apos;t move you — most one-off
                routes outside the {serviceAreas.length} cities above are still
                possible from {company.address.city}. Send a quick request and
                we&apos;ll confirm.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <CTAButton href="/get-quote">Check My City</CTAButton>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
