import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/config/site";
import SectionHeader from "@/components/SectionHeader";
import Button from "@/components/Button";

export default function FleetPreview() {
  const { fleet } = siteConfig;

  return (
    <section id="fleet" className="border-t border-ink/10 bg-ink/[0.02] py-24 dark:border-paper/10 dark:bg-paper/[0.02]">
      <div className="section-shell">
        <SectionHeader
          tag="The Fleet"
          title="Right-sized vehicles for every manifest."
          description="From a single-room city move to an interstate office relocation, the vehicle is matched to the job — not the other way around."
          actions={
            <Button href="/#quote-form" variant="outline">
              Need a Custom Vehicle?
            </Button>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {fleet.map((vehicle) => (
            <Link
              key={vehicle.id}
              href="/fleet"
              className="panel group flex flex-col overflow-hidden transition-transform duration-300 ease-premium hover:-translate-y-1"
            >
              <div className="relative h-40 w-full overflow-hidden">
                <Image
                  src={vehicle.image.src}
                  alt={vehicle.image.alt}
                  fill
                  sizes="(min-width: 1024px) 280px, 100vw"
                  className="object-cover transition-transform duration-500 ease-premium group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-ink dark:bg-ink/85 dark:text-paper">
                  {vehicle.capacity.weight}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-[15px] font-semibold text-ink dark:text-paper">{vehicle.name}</h3>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-wide text-amber-600 dark:text-amber-400">
                  {vehicle.tagline}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {vehicle.idealFor.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-ink/10 px-2.5 py-1 text-[11px] text-ink/65 dark:border-paper/15 dark:text-paper/65"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/fleet"
            className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-ink hover:text-amber-600 dark:text-paper dark:hover:text-amber-400"
          >
            View full fleet specifications
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
