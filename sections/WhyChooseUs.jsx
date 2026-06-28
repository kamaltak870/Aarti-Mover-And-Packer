import * as LucideIcons from "lucide-react";

import { siteConfig } from "@/config/site";
import SectionHeader from "@/components/SectionHeader";

function Icon({ name, className }) {
  const Cmp = LucideIcons[name];
  if (!Cmp) return null;
  return <Cmp className={className} />;
}

export default function WhyChooseUs() {
  const { whyChooseUs, trustBar } = siteConfig;

  return (
    <section id="why-us" className="border-y border-ink/10 bg-ink/[0.02] py-24 dark:border-paper/10 dark:bg-paper/[0.02]">
      <div className="section-shell">
        <SectionHeader
          tag="Why Hauloom"
          title="The details that keep a relocation boring, in the best way."
          description="No subcontracted day labor, no surprise charges on delivery day — just a process that's been refined over 28,500 moves."
          actions={
            <div className="flex items-center gap-6 rounded-2xl border border-ink/10 bg-paper px-5 py-3.5 dark:border-paper/10 dark:bg-ink">
              {trustBar.slice(0, 2).map((item) => (
                <div key={item.label}>
                  <p className="font-display text-xl font-semibold text-ink dark:text-paper">{item.value}</p>
                  <p className="font-mono text-[9.5px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 dark:border-paper/10 dark:bg-paper/10 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item) => (
            <div
              key={item.id}
              className="group bg-paper p-8 transition-colors duration-300 hover:bg-amber-50/60 dark:bg-ink dark:hover:bg-paper/[0.04]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 transition-transform duration-300 group-hover:scale-110 dark:text-amber-400">
                <Icon name={item.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-base font-semibold text-ink dark:text-paper">{item.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink/65 dark:text-paper/65">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
