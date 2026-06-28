import { Plus, PhoneCall } from "lucide-react";

import { siteConfig } from "@/config/site";
import SectionHeader from "@/components/SectionHeader";
import CTAButton from "@/components/CTAButton";

function buildFaqJsonLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export default function FAQPreview() {
  const { faqs, company } = siteConfig;
  const faqJsonLd = buildFaqJsonLd(faqs);

  return (
    <section id="faq" className="section-shell py-24">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeader tag="Common Questions" title="Before you call, you might already have the answer." />
          <div className="mt-8 flex items-center gap-3 rounded-2xl border border-dashed border-ink/15 p-5 dark:border-paper/15">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <PhoneCall className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-ink dark:text-paper">Still have questions?</p>
              <a
                href={`tel:${company.phone.replace(/\s+/g, "")}`}
                className="font-mono text-[12.5px] text-ink/65 hover:text-ink dark:text-paper/65 dark:hover:text-paper"
              >
                {company.phoneDisplay}
              </a>
            </div>
          </div>
          <CTAButton href="/#quote-form" size="sm" className="mt-5">
            Ask via Quote Form
          </CTAButton>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-dashed divide-ink/15 border-y border-dashed border-ink/15 dark:divide-paper/15 dark:border-paper/15">
            {faqs.map((f) => (
              <details key={f.id} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[15px] font-medium text-ink marker:content-none dark:text-paper">
                  {f.question}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/60 transition-transform duration-300 group-open:rotate-45 dark:border-paper/20 dark:text-paper/60">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </summary>
                <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-ink/65 dark:text-paper/65">
                  {f.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
