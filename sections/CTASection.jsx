import { Phone } from "lucide-react";

import { siteConfig } from "@/config/site";
import CTAButton from "@/components/CTAButton";

export default function CTASection() {
  const { cta, hero } = siteConfig;

  return (
    <section className="">
      <div className="waybill-divider relative overflow-hidden border border-dashed border-t-0 bg-ink px-8 py-16 text-center text-paper sm:px-16">
        <div className="pointer-events-none absolute inset-0 bg-route-grid opacity-[0.07]" />
        <div className="relative">
          <span className="manifest-tag !border-paper/20 !bg-paper/[0.06] !text-paper/70">
            {hero.trackingCard.id} · Free survey · Written quote in 24h
          </span>
          <h2 className="text-balance mx-auto mt-6 max-w-2xl font-display text-display-md font-semibold">
            {cta.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-paper/65">
            {cta.subheading}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <CTAButton href={cta.primaryAction.href}>
              {cta.primaryAction.label}
            </CTAButton>
            <a
              href={cta.secondaryAction.href}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-paper/20 px-6 py-3.5
                font-body text-sm font-semibold text-paper transition-all duration-300 ease-premium
                hover:-translate-y-0.5 hover:border-paper/40">
              <Phone className="h-4 w-4" />
              {cta.secondaryAction.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
