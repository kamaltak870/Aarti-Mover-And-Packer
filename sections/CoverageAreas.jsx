"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, Search, ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/config/site";
import SectionHeader from "@/components/SectionHeader";
import CTAButton from "@/components/CTAButton";

export default function CoverageAreas() {
  const { company } = siteConfig;
  const [query, setQuery] = useState("");

  const filteredAreas = useMemo(() => {
    if (!query.trim()) return company.serviceAreas;
    return company.serviceAreas.filter((city) => city.toLowerCase().includes(query.trim().toLowerCase()));
  }, [company.serviceAreas, query]);

  const tickerCities = [...company.serviceAreas, ...company.serviceAreas];

  return (
    <section id="coverage" className="section-shell py-24">
      <SectionHeader
        tag="Pan-India Network"
        title="We don't just move you across town. We move you across the map."
        highlight="across the map"
        description={`Local fleet and scheduled lanes across ${company.serviceAreas.length} cities today, with one-off routing available almost everywhere else.`}
      />

      {/* Scrolling city ticker — a decorative nod to the route-network motif */}
      <div className="relative mt-12 overflow-hidden rounded-2xl border border-ink/10 bg-ink py-4 dark:border-paper/10">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent" />
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {tickerCities.map((city, i) => (
            <span key={`${city}-${i}`} className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-paper/60">
              <MapPin className="h-3.5 w-3.5 text-amber-400" />
              {city}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive coverage lookup */}
      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h3 className="font-display text-lg font-semibold text-ink dark:text-paper">Check your city</h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-ink/65 dark:text-paper/65">
            Start typing to filter our scheduled hub cities. Don&apos;t see yours? We likely still route there — ask
            your coordinator.
          </p>

          <div className="relative mt-5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40 dark:text-paper/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a city…"
              className="w-full rounded-lg border border-ink/15 bg-paper py-2.5 pl-10 pr-3.5 text-[13.5px] text-ink
                placeholder:text-ink/35 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/25
                dark:border-paper/15 dark:bg-ink dark:text-paper dark:placeholder:text-paper/30"
            />
          </div>

          <CTAButton href="/#quote-form" size="sm" className="mt-5">
            Get a Quote for Any City
          </CTAButton>
        </div>

        <div className="lg:col-span-8">
          {filteredAreas.length > 0 ? (
            <div className="flex flex-wrap gap-3">
              {filteredAreas.map((city) => (
                <span
                  key={city}
                  className="flex items-center gap-2 rounded-xl border border-ink/10 bg-paper px-4 py-3 text-sm font-medium text-ink
                    shadow-premium-sm dark:border-paper/10 dark:bg-ink-soft dark:text-paper"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-route" />
                  {city}
                </span>
              ))}
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-ink/15 px-6 py-12 text-center dark:border-paper/15">
              <p className="font-display text-base font-semibold text-ink dark:text-paper">
                No scheduled hub matches &ldquo;{query}&rdquo; yet
              </p>
              <p className="mt-2 max-w-sm text-[13.5px] text-ink/60 dark:text-paper/60">
                That doesn&apos;t mean we can&apos;t move you — most one-off routes are still possible. Send a quick
                request and we&apos;ll confirm.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/service-areas"
          className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-ink hover:text-amber-600 dark:text-paper dark:hover:text-amber-400"
        >
          View detailed coverage by city
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
