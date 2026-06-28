import Image from "next/image";
import { Star } from "lucide-react";

import { siteConfig } from "@/config/site";
import Button from "@/components/Button";
import QuickQuoteForm from "@/sections/QuickQuoteForm";

// No "use client" needed here — the only interactive pieces (the form,
// the buttons) are themselves client components, and Next.js happily
// composes client components inside a server component. The entrance
// motion below is pure CSS (the animate-fade-up / animate-fade-in
// keyframes from tailwind.config.js), so Hero stays server-rendered.

export default function Hero() {
  const { hero, testimonials } = siteConfig;
  const [beforeHighlight, afterHighlight] = hero.headline.split(hero.highlight);
  const avgRating = (
    testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length
  ).toFixed(1);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-ink/10 bg-route-grid dark:border-paper/10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[640px] bg-amber-glow opacity-70" />
      <div className="section-shell relative grid grid-cols-1 gap-16 py-20 sm:py-24 lg:grid-cols-12 lg:items-start lg:py-24">
        {/* ------------------------------------------------------------ */}
        {/* Copy column                                                  */}
        {/* ------------------------------------------------------------ */}
        <div className="animate-fade-up lg:col-span-6 lg:pt-8">
          <span className="manifest-tag">{hero.manifestTag}</span>

          <h1 className="text-balance mt-6 font-display text-display-md font-semibold leading-[1.08] tracking-tight text-ink dark:text-paper sm:text-display-lg lg:text-display-xl">
            {beforeHighlight}
            <span className="text-amber-500">{hero.highlight}</span>
            {afterHighlight}
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink/65 dark:text-paper/65 sm:text-base">
            {hero.subheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button
              href={hero.primaryAction.href}
              variant="accent"
              size="lg"
              icon="ArrowUpRight">
              {hero.primaryAction.label}
            </Button>
            <Button
              href={hero.secondaryAction.href}
              variant="outline"
              size="lg">
              {hero.secondaryAction.label}
            </Button>
          </div>

          {/* Social proof strip */}
          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-3">
              {testimonials.slice(0, 4).map((t) => (
                <span
                  key={t.id}
                  className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-paper dark:border-ink">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </span>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < Math.round(avgRating)
                        ? "fill-amber-500 text-amber-500"
                        : "fill-transparent text-ink/15 dark:text-paper/15"
                    }`}
                  />
                ))}
                <span className="ml-1 font-display text-sm font-semibold text-ink dark:text-paper">
                  {avgRating}
                </span>
              </div>
              <p className="font-mono text-[10.5px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
                From {testimonials.length * 4750}+ verified relocations
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-dashed border-ink/15 pt-8 dark:border-paper/15 sm:grid-cols-4">
            {hero.stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl font-semibold text-ink dark:text-paper">
                  {s.value}
                </p>
                <p className="mt-1 font-mono text-[10.5px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ------------------------------------------------------------ */}
        {/* Lead capture column                                          */}
        {/* ------------------------------------------------------------ */}
        <div className="animate-fade-in lg:col-span-6">
          <div id="quote-form" className="panel scroll-mt-24 overflow-hidden">
            <div className="relative h-32 w-full overflow-hidden sm:h-36">
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <span className="manifest-tag w-fit !border-paper/25 !bg-paper/10 !text-paper/80">
                  Free · No Obligation
                </span>
                <p className="mt-2 font-display text-lg font-semibold text-paper">
                  Get Your Moving Quote
                </p>
                <p className="mt-0.5 font-mono text-[10.5px] text-paper/55">
                  Ref. {hero.trackingCard.id} · Avg. response 2 hrs
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <QuickQuoteForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
