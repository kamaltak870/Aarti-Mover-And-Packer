import * as LucideIcons from "lucide-react";

import { siteConfig } from "@/config/site";
import SectionHeader from "@/components/SectionHeader";

function Icon({ name, className }) {
  const Cmp = LucideIcons[name];
  if (!Cmp) return null;
  return <Cmp className={className} />;
}

export default function HowItWorks() {
  const { process } = siteConfig;

  return (
    <section id="process" className="section-shell py-24">
      <SectionHeader
        tag="The Route"
        title="Five steps, in this order, every time."
        description="A relocation is a sequence, not a checklist — each step depends on the one before it."
      />

      <div className="relative mt-16">
        <div className="absolute left-6 top-0 bottom-0 border-l border-dashed border-ink/20 dark:border-paper/20 lg:left-0 lg:right-0 lg:top-6 lg:bottom-auto lg:border-l-0 lg:border-t" />
        <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-6">
          {process.map((step) => (
            <div key={step.id} className="relative flex gap-5 lg:flex-col lg:gap-0">
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-amber-500 bg-paper font-mono text-sm font-semibold text-ink dark:bg-ink dark:text-paper">
                {String(step.step).padStart(2, "0")}
              </span>
              <div className="lg:mt-5">
                <Icon name={step.icon} className="hidden h-5 w-5 text-amber-600 dark:text-amber-400 lg:block" />
                <h3 className="mt-0 font-display text-base font-semibold text-ink dark:text-paper lg:mt-3">
                  {step.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink/65 dark:text-paper/65">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
