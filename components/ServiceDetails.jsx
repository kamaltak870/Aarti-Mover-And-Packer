import Link from "next/link";
import Image from "next/image";
import * as LucideIcons from "lucide-react";
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  IndianRupee,
  Phone,
  Plus,
} from "lucide-react";

import { siteConfig } from "@/config/site";
import Container from "@/components/Container";
import SectionHeader from "@/components/SectionHeader";
import CTAButton from "@/components/CTAButton";
import Button from "@/components/Button";
import ServiceGrid from "@/components/ServiceGrid";

function Icon({ name, className }) {
  const Cmp = LucideIcons[name];
  if (!Cmp) return null;
  return <Cmp className={className} />;
}

function buildServiceJsonLd(service) {
  const { company, seo } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.title,
    name: `${service.title} | ${company.name}`,
    description: service.description,
    provider: {
      "@type": "MovingCompany",
      name: company.name,
      telephone: company.phone,
      url: seo.siteUrl,
    },
    areaServed: company.serviceAreas,
    url: `${seo.siteUrl}/services/${service.slug}`,
  };
}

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

export default function ServiceDetails({ service }) {
  const { services, company, process } = siteConfig;
  const relatedServices = services
    .filter((s) => s.id !== service.id)
    .slice(0, 3);
  const serviceJsonLd = buildServiceJsonLd(service);
  const faqJsonLd = service.faqs?.length ? buildFaqJsonLd(service.faqs) : null;

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}

      {/* ------------------------------------------------------------ */}
      {/* Breadcrumb                                                    */}
      {/* ------------------------------------------------------------ */}
      <Container className="flex items-center gap-1.5 pt-8 font-mono text-[11px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
        <Link href="/" className="hover:text-ink dark:hover:text-paper">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/services" className="hover:text-ink dark:hover:text-paper">
          Services
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-ink dark:text-paper">{service.title}</span>
      </Container>

      {/* ------------------------------------------------------------ */}
      {/* Hero                                                          */}
      {/* ------------------------------------------------------------ */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-route-grid dark:border-paper/10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-amber-glow opacity-60" />
        <Container className="relative grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="manifest-tag">
              <Icon name={service.icon} className="h-3 w-3" />
              {service.title}
            </span>

            <h1 className="text-balance mt-6 font-display text-display-md font-semibold leading-[1.1] text-ink dark:text-paper sm:text-display-lg">
              {service.title}
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ink/65 dark:text-paper/65">
              {service.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <CTAButton href="/get-quote" tag="Free Survey">
                Get a Free Quote
              </CTAButton>
              <Button
                href={`tel:${company.phone.replace(/\s+/g, "")}`}
                variant="outline"
                size="lg"
                icon="Phone">
                Call Now
              </Button>
            </div>

            <div className="mt-9 flex flex-wrap gap-6 border-t border-dashed border-ink/15 pt-6 dark:border-paper/15">
              {service.priceFrom ? (
                <div className="flex items-center gap-2">
                  <IndianRupee className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <div>
                    <p className="font-display text-sm font-semibold text-ink dark:text-paper">
                      From {service.priceFrom}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wide text-ink/45 dark:text-paper/45">
                      Indicative starting price
                    </p>
                  </div>
                </div>
              ) : null}
              {service.turnaround ? (
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <div>
                    <p className="font-display text-sm font-semibold text-ink dark:text-paper">
                      Turnaround
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wide text-ink/45 dark:text-paper/45">
                      {service.turnaround}
                    </p>
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] shadow-premium">
              <Image
                src={service.image.src}
                alt={service.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-ink/0 to-transparent" />
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Ideal for + Features                                         */}
      {/* ------------------------------------------------------------ */}
      <section className="py-20">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-xl font-semibold text-ink dark:text-paper">
              Ideal for
            </h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {service.idealFor?.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-ink/10 bg-ink/[0.02] px-3.5 py-1.5 text-[13px] text-ink/75
                    dark:border-paper/15 dark:bg-paper/[0.04] dark:text-paper/75">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-dashed border-ink/15 p-5 dark:border-paper/15">
              <p className="font-mono text-[10px] uppercase tracking-wide text-ink/45 dark:text-paper/45">
                Need a different service?
              </p>
              <Link
                href="/services"
                className="mt-2 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-ink hover:text-amber-600 dark:text-paper dark:hover:text-amber-400">
                View all services
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display text-xl font-semibold text-ink dark:text-paper">
              What&apos;s included
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.features?.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-3 rounded-xl border border-ink/10 bg-ink/[0.02] p-4 text-[13.5px]
                    text-ink/75 dark:border-paper/10 dark:bg-paper/[0.03] dark:text-paper/75">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-route" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Process                                                       */}
      {/* ------------------------------------------------------------ */}
      <section className="border-y border-ink/10 bg-ink/[0.02] py-20 dark:border-paper/10 dark:bg-paper/[0.02]">
        <Container>
          <SectionHeader
            tag="The Route"
            title={`Our process for ${service.title}`}
            description="The same five-step sequence runs underneath every service — what changes is the crew, vehicle and materials assigned to each step."
          />
          <div className="relative mt-14">
            <div className="absolute left-6 top-0 bottom-0 border-l border-dashed border-ink/20 dark:border-paper/20 lg:left-0 lg:right-0 lg:top-6 lg:bottom-auto lg:border-l-0 lg:border-t" />
            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-6">
              {process.map((step) => (
                <div
                  key={step.id}
                  className="relative flex gap-5 lg:flex-col lg:gap-0">
                  <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-amber-500 bg-paper font-mono text-xs font-semibold text-ink dark:bg-ink dark:text-paper">
                    {String(step.step).padStart(2, "0")}
                  </span>
                  <div className="lg:mt-4">
                    <h3 className="font-display text-[15px] font-semibold text-ink dark:text-paper">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-ink/60 dark:text-paper/60">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* FAQ                                                           */}
      {/* ------------------------------------------------------------ */}
      {service.faqs?.length ? (
        <section className="py-20">
          <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeader
                tag="Specifics"
                title={`Questions about ${service.title}`}
              />
            </div>
            <div className="lg:col-span-8">
              <div className="divide-y divide-dashed divide-ink/15 border-y border-dashed border-ink/15 dark:divide-paper/15 dark:border-paper/15">
                {service.faqs.map((f) => (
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
          </Container>
        </section>
      ) : null}

      {/* ------------------------------------------------------------ */}
      {/* Related services                                              */}
      {/* ------------------------------------------------------------ */}
      {relatedServices.length ? (
        <section className="border-t border-ink/10 bg-ink/[0.02] py-20 dark:border-paper/10 dark:bg-paper/[0.02]">
          <Container>
            <SectionHeader
              tag="Pair It With"
              title="Other services people book alongside this one."
            />
            <div className="mt-12">
              <ServiceGrid services={relatedServices} columns={3} />
            </div>
          </Container>
        </section>
      ) : null}

      {/* ------------------------------------------------------------ */}
      {/* Closing CTA                                                   */}
      {/* ------------------------------------------------------------ */}
      <section className="py-20">
        <Container>
          <div className="waybill-divider relative overflow-hidden rounded-[28px] border border-dashed border-t-0 bg-ink px-8 py-14 text-center text-paper sm:px-16">
            <div className="pointer-events-none absolute inset-0 bg-route-grid opacity-[0.07]" />
            <div className="relative">
              <span className="manifest-tag !border-paper/20 !bg-paper/[0.06] !text-paper/70">
                {service.title} · Free, no-obligation quote
              </span>
              <h2 className="text-balance mx-auto mt-5 max-w-xl font-display text-display-md font-semibold">
                Ready to book {service.title.toLowerCase()}?
              </h2>
              <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-paper/65">
                Tell us your pickup and destination details — a coordinator
                calls back within 2 hours with a written quote.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <CTAButton href="/get-quote">Get My Free Quote</CTAButton>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
