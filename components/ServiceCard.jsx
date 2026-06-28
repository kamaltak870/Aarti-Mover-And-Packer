import Link from "next/link";
import Image from "next/image";
import * as LucideIcons from "lucide-react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

function Icon({ name, className }) {
  const Cmp = LucideIcons[name];
  if (!Cmp) return null;
  return <Cmp className={className} />;
}

/**
 * <ServiceCard service={siteConfig.services[0]} />
 *
 * Used by ServiceGrid (and reusable anywhere a single service teaser is
 * needed — e.g. a "related services" rail). Links to the real detail
 * route at /services/[slug], which ServiceDetails.jsx renders.
 */
export default function ServiceCard({ service, featureCount = 3 }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="panel group flex h-full flex-col overflow-hidden transition-transform duration-300 ease-premium hover:-translate-y-1"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-premium group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
        <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl bg-paper/90 text-ink dark:bg-ink/80 dark:text-paper">
          <Icon name={service.icon} className="h-5 w-5" />
        </span>
        {service.priceFrom ? (
          <span className="absolute right-4 top-4 rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[10px] text-paper backdrop-blur-sm">
            From {service.priceFrom}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold text-ink dark:text-paper">{service.title}</h3>
        <p className="mt-2 text-[13.5px] leading-relaxed text-ink/65 dark:text-paper/65">
          {service.shortDescription}
        </p>

        {service.features?.length ? (
          <ul className="mt-4 space-y-2">
            {service.features.slice(0, featureCount).map((f) => (
              <li key={f} className="flex items-center gap-2 text-[13px] text-ink/70 dark:text-paper/70">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-route" />
                {f}
              </li>
            ))}
          </ul>
        ) : null}

        <span className="mt-5 inline-flex items-center gap-1.5 font-body text-[13px] font-semibold text-ink transition-transform duration-300 group-hover:translate-x-1 dark:text-paper">
          View Details
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
