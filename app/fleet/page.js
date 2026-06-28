import Link from "next/link";
import * as LucideIcons from "lucide-react";
import { ChevronRight } from "lucide-react";

import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema } from "@/lib/schemas";

import Container from "@/components/Container";
import FleetGrid from "@/components/FleetGrid";
import CTAButton from "@/components/CTAButton";

function Icon({ name, className }) {
  const Cmp = LucideIcons[name];
  if (!Cmp) return null;
  return <Cmp className={className} />;
}

// export const metadata = generatePageMetadata({
//   title: "Our Fleet",
//   description:
//     "Mini trucks, moving vans, large multi-axle trucks and fully enclosed container trucks — matched to your load, not the other way around.",
//   path: "/fleet",
// });

export default function FleetPage() {
  const { fleet } = siteConfig;
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", href: "/" },
    { name: "Fleet", href: "/fleet" },
  ]);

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
        <span className="text-ink dark:text-paper">Fleet</span>
      </Container>

      {/* ------------------------------------------------------------ */}
      {/* Header                                                        */}
      {/* ------------------------------------------------------------ */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-route-grid dark:border-paper/10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-amber-glow opacity-60" />
        <Container className="relative py-16 sm:py-20">
          <span className="manifest-tag">
            {fleet.length} Vehicle Classes · Matched to the Load
          </span>
          <h1 className="text-balance mt-6 max-w-2xl font-display text-display-md font-semibold text-ink dark:text-paper sm:text-display-lg">
            The right truck, sized to what you're actually moving.
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink/65 dark:text-paper/65">
            From a single-room mini-truck run to a sealed container transfer
            between warehouses, every vehicle below is matched to a job — not
            booked as a one-size-fits-all default.
          </p>
        </Container>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Quick-compare table                                           */}
      {/* ------------------------------------------------------------ */}
      <section className="py-16">
        <Container>
          <h2 className="font-display text-lg font-semibold text-ink dark:text-paper">
            Which truck do I need?
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-ink/10 dark:border-paper/10">
            <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-ink/10 bg-ink/[0.02] font-mono text-[10.5px] uppercase tracking-wide text-ink/50 dark:border-paper/10 dark:bg-paper/[0.03] dark:text-paper/50">
                  <th className="px-5 py-3 font-medium">Vehicle</th>
                  <th className="px-5 py-3 font-medium">Weight Capacity</th>
                  <th className="px-5 py-3 font-medium">Dimensions (L×W×H)</th>
                  <th className="px-5 py-3 font-medium">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10 dark:divide-paper/10">
                {fleet.map((vehicle) => (
                  <tr
                    key={vehicle.id}
                    className="text-ink/80 dark:text-paper/80">
                    <td className="flex items-center gap-2.5 px-5 py-3.5 font-display font-semibold text-ink dark:text-paper">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                        <Icon name={vehicle.icon} className="h-3.5 w-3.5" />
                      </span>
                      {vehicle.name}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-[12px]">
                      {vehicle.capacity.weight}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-[12px]">
                      {vehicle.capacity.dimensions}
                    </td>
                    <td className="px-5 py-3.5">{vehicle.idealFor[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Fleet grid                                                    */}
      {/* ------------------------------------------------------------ */}
      <section className="pb-20">
        <Container>
          <FleetGrid vehicles={fleet} />
        </Container>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Closing CTA                                                   */}
      {/* ------------------------------------------------------------ */}
      <section className="border-t border-ink/10 bg-ink/[0.02] py-20 dark:border-paper/10 dark:bg-paper/[0.02]">
        <Container>
          <div className="waybill-divider relative overflow-hidden rounded-[28px] border border-dashed border-t-0 bg-ink px-8 py-14 text-center text-paper sm:px-16">
            <div className="pointer-events-none absolute inset-0 bg-route-grid opacity-[0.07]" />
            <div className="relative">
              <h2 className="text-balance mx-auto max-w-xl font-display text-display-md font-semibold">
                Not sure which vehicle fits your load?
              </h2>
              <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-paper/65">
                Tell us what you&apos;re moving — a coordinator matches the
                right truck and crew size and sends a written quote within 24
                hours.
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
