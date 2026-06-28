import Link from "next/link";
import Image from "next/image";
import * as LucideIcons from "lucide-react";
import { CheckCircle2, ClipboardList, Gauge, ShieldCheck } from "lucide-react";

import { siteConfig } from "@/config/site";
import CTAButton from "@/components/CTAButton";

function Icon({ name, className }) {
  const Cmp = LucideIcons[name];
  if (!Cmp) return null;
  return <Cmp className={className} />;
}

/**
 * <FleetCard vehicle={siteConfig.fleet[0]} />
 *
 * There's no standalone fleet detail page in this system — each card is
 * the full, self-sufficient source of capacity, specs and benefits, so
 * it stays a server component (no expand/collapse JS needed for just
 * four vehicles).
 */
export default function FleetCard({ vehicle }) {
  const relatedServices = (vehicle.pairsWith || [])
    .map((slug) => siteConfig.services.find((s) => s.slug === slug))
    .filter(Boolean);

  return (
    <article className="panel flex flex-col overflow-hidden lg:flex-row">
      <div className="relative h-56 w-full shrink-0 overflow-hidden lg:h-auto lg:w-[38%]">
        <Image
          src={vehicle.image.src}
          alt={vehicle.image.alt}
          fill
          sizes="(min-width: 1024px) 340px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent lg:bg-gradient-to-r" />
        <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-paper/90 text-ink dark:bg-ink/80 dark:text-paper">
          <Icon name={vehicle.icon} className="h-5 w-5" />
        </span>
        <span className="absolute bottom-4 left-4 rounded-full bg-ink/85 px-3 py-1.5 font-mono text-[11px] text-paper backdrop-blur-sm lg:bottom-auto lg:top-4 lg:left-auto lg:right-4">
          {vehicle.capacity.weight}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-xl font-semibold text-ink dark:text-paper">{vehicle.name}</h3>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-amber-600 dark:text-amber-400">
          {vehicle.tagline}
        </p>
        <p className="mt-3 text-[13.5px] leading-relaxed text-ink/65 dark:text-paper/65">{vehicle.description}</p>

        {/* Capacity */}
        <div className="mt-5">
          <h4 className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45 dark:text-paper/45">
            <Gauge className="h-3.5 w-3.5" />
            Capacity
          </h4>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-ink/10 bg-ink/[0.02] p-2.5 text-center dark:border-paper/10 dark:bg-paper/[0.03]">
              <p className="font-display text-[12.5px] font-semibold leading-tight text-ink dark:text-paper">
                {vehicle.capacity.weight}
              </p>
              <p className="mt-0.5 text-[10px] text-ink/45 dark:text-paper/45">Weight</p>
            </div>
            <div className="rounded-lg border border-ink/10 bg-ink/[0.02] p-2.5 text-center dark:border-paper/10 dark:bg-paper/[0.03]">
              <p className="font-display text-[12.5px] font-semibold leading-tight text-ink dark:text-paper">
                {vehicle.capacity.volume}
              </p>
              <p className="mt-0.5 text-[10px] text-ink/45 dark:text-paper/45">Volume</p>
            </div>
            <div className="rounded-lg border border-ink/10 bg-ink/[0.02] p-2.5 text-center dark:border-paper/10 dark:bg-paper/[0.03]">
              <p className="font-display text-[12.5px] font-semibold leading-tight text-ink dark:text-paper">
                {vehicle.capacity.dimensions}
              </p>
              <p className="mt-0.5 text-[10px] text-ink/45 dark:text-paper/45">L×W×H</p>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="mt-5">
          <h4 className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45 dark:text-paper/45">
            <ClipboardList className="h-3.5 w-3.5" />
            Specifications
          </h4>
          <dl className="mt-2.5 divide-y divide-dashed divide-ink/10 border-y border-dashed border-ink/10 dark:divide-paper/10 dark:border-paper/10">
            {vehicle.specifications.map((spec) => (
              <div key={spec.label} className="flex items-center justify-between py-1.5 text-[12.5px]">
                <dt className="text-ink/50 dark:text-paper/50">{spec.label}</dt>
                <dd className="font-medium text-ink dark:text-paper">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Benefits */}
        <div className="mt-5">
          <h4 className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45 dark:text-paper/45">
            <ShieldCheck className="h-3.5 w-3.5" />
            Benefits
          </h4>
          <ul className="mt-2.5 space-y-1.5">
            {vehicle.benefits.map((b) => (
              <li key={b} className="flex items-start gap-2 text-[12.5px] text-ink/70 dark:text-paper/70">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-route" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        {/* Ideal for */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {vehicle.idealFor.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-ink/10 px-2.5 py-1 text-[11px] text-ink/65 dark:border-paper/15 dark:text-paper/65"
            >
              {tag}
            </span>
          ))}
        </div>

        {relatedServices.length ? (
          <p className="mt-4 text-[11.5px] text-ink/45 dark:text-paper/45">
            Pairs well with:{" "}
            {relatedServices.map((s, i) => (
              <span key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-ink/70 underline-offset-2 hover:underline dark:text-paper/70">
                  {s.title}
                </Link>
                {i < relatedServices.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>
        ) : null}

        <div className="mt-6">
          <CTAButton href="/get-quote" size="sm">
            Get a Quote for {vehicle.name}
          </CTAButton>
        </div>
      </div>
    </article>
  );
}
