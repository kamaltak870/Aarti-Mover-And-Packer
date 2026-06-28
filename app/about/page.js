import Image from "next/image";
import Link from "next/link";
import * as LucideIcons from "lucide-react";
import { ChevronRight, Quote } from "lucide-react";

import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema } from "@/lib/schemas";

import Container from "@/components/Container";
import CTAButton from "@/components/CTAButton";

// ── Icon helper ──────────────────────────────────────────────────────────────
function Icon({ name, className }) {
  const Cmp = LucideIcons[name];
  if (!Cmp) return null;
  return <Cmp className={className} />;
}

// ── JSON-LD builders ─────────────────────────────────────────────────────────
// ── SEO metadata ─────────────────────────────────────────────────────────────
    

// ── Page ─────────────────────────────────────────────────────────────────────
export default function AboutPage() {
  const { about, company } = siteConfig;
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home",  href: "/" },
    { name: "About", href: "/about" },
  ]);
  // Organization schema is emitted site-wide in app/layout.js

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      /> */}

      {/* ── Breadcrumb ──────────────────────────────────────────────── */}
      <Container className="flex items-center gap-1.5 pt-8 font-mono text-[11px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
        <Link href="/" className="hover:text-ink dark:hover:text-paper">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-ink dark:text-paper">About</span>
      </Container>

      {/* ================================================================ */}
      {/* 1. HERO                                                          */}
      {/* ================================================================ */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-route-grid dark:border-paper/10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[500px] bg-amber-glow opacity-60" />
        <Container className="relative grid grid-cols-1 gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="manifest-tag">Est. {company.foundedYear} · {company.address.city}</span>
            <h1 className="text-balance mt-6 font-display text-display-md font-semibold text-ink dark:text-paper sm:text-display-lg">
              {about.story.heading}
            </h1>
            {about.story.paragraphs.map((p, i) => (
              <p key={i} className="mt-5 text-[15px] leading-relaxed text-ink/65 dark:text-paper/65">
                {p}
              </p>
            ))}
            <div className="mt-8 flex flex-wrap gap-4">
              <CTAButton href="/get-quote">Get a Free Quote</CTAButton>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 rounded-xl border border-ink/15 px-6 py-3.5 font-body
                  text-sm font-semibold text-ink transition-all duration-300 hover:bg-ink/[0.03]
                  dark:border-paper/20 dark:text-paper dark:hover:bg-paper/[0.05]"
              >
                Our Services
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-premium">
              <Image
                src={about.story.image.src}
                alt={about.story.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/0 to-transparent" />
              {/* Founding year badge */}
              <div className="absolute bottom-5 left-5 rounded-xl border border-paper/20 bg-ink/80 px-4 py-3 backdrop-blur-sm">
                <p className="font-mono text-[10px] uppercase tracking-wide text-paper/55">Founded</p>
                <p className="font-display text-2xl font-semibold text-paper">{company.foundedYear}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ================================================================ */}
      {/* 2. ACHIEVEMENTS STRIP                                            */}
      {/* ================================================================ */}
      <section className="border-b border-ink/10 bg-ink dark:border-paper/10">
        <Container className="grid grid-cols-2 gap-6 py-12 sm:grid-cols-4">
          {about.achievements.slice(0, 4).map((item) => (
            <div key={item.label} className="text-center sm:text-left">
              <p className="font-display text-3xl font-semibold text-paper">{item.value}</p>
              <p className="mt-1 font-mono text-[10.5px] uppercase tracking-wide text-paper/50">{item.label}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* ================================================================ */}
      {/* 3. MISSION & VISION                                              */}
      {/* ================================================================ */}
      <section className="py-24">
        <Container className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* Mission */}
          <div className="panel p-8">
            <span className="manifest-tag">Mission</span>
            <Quote className="mt-5 h-8 w-8 text-amber-500" />
            <p className="mt-4 font-display text-lg font-semibold leading-snug text-ink dark:text-paper">
              {about.mission}
            </p>
          </div>
          {/* Vision */}
          <div className="panel p-8">
            <span className="manifest-tag">Vision</span>
            <Quote className="mt-5 h-8 w-8 text-amber-500" />
            <p className="mt-4 font-display text-lg font-semibold leading-snug text-ink dark:text-paper">
              {about.vision}
            </p>
          </div>
        </Container>
      </section>

      {/* ================================================================ */}
      {/* 4. VALUES                                                        */}
      {/* ================================================================ */}
      <section className="border-y border-ink/10 bg-ink/[0.02] py-24 dark:border-paper/10 dark:bg-paper/[0.02]">
        <Container>
          <span className="manifest-tag">What We Stand For</span>
          <h2 className="mt-5 max-w-xl font-display text-display-md font-semibold text-ink dark:text-paper">
            Four principles behind every move.
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 dark:border-paper/10 dark:bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((val) => (
              <div
                key={val.id}
                className="group bg-paper p-8 transition-colors duration-300 hover:bg-amber-50/60 dark:bg-ink dark:hover:bg-paper/[0.04]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 transition-transform duration-300 group-hover:scale-110 dark:text-amber-400">
                  <Icon name={val.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-base font-semibold text-ink dark:text-paper">{val.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink/65 dark:text-paper/65">{val.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ================================================================ */}
      {/* 5. COMPANY STORY — MILESTONE TIMELINE                           */}
      {/* ================================================================ */}
      <section className="py-24">
        <Container>
          <span className="manifest-tag">The Route So Far</span>
          <h2 className="mt-5 max-w-xl font-display text-display-md font-semibold text-ink dark:text-paper">
            Eleven years, by the numbers.
          </h2>

          <div className="relative mt-14">
            {/* Vertical dashed spine */}
            <div className="absolute left-[22px] top-0 h-full border-l border-dashed border-ink/20 dark:border-paper/20 sm:left-1/2 sm:-translate-x-px" />

            <div className="relative space-y-8">
              {about.story.milestones.map((m, i) => {
                const isRight = i % 2 === 0;
                return (
                  <div
                    key={m.year}
                    className={`relative flex items-start gap-6 sm:items-center ${
                      isRight ? "sm:flex-row" : "sm:flex-row-reverse"
                    }`}
                  >
                    {/* Desktop content block */}
                    <div className={`hidden flex-1 sm:block ${isRight ? "text-right" : "text-left"}`}>
                      <div
                        className={`inline-block max-w-xs rounded-2xl border border-ink/10 bg-paper p-5 shadow-premium-sm dark:border-paper/10 dark:bg-ink-soft ${
                          isRight ? "ml-auto" : "mr-auto"
                        }`}
                      >
                        <p className="font-mono text-[10px] uppercase tracking-wide text-amber-600 dark:text-amber-400">
                          {m.year}
                        </p>
                        <p className="mt-1.5 text-[13.5px] font-medium leading-snug text-ink dark:text-paper">
                          {m.event}
                        </p>
                      </div>
                    </div>

                    {/* Centre dot */}
                    <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-amber-500 bg-paper font-mono text-xs font-semibold text-ink dark:bg-ink dark:text-paper sm:mx-0">
                      {m.year.slice(2)}
                    </div>

                    {/* Desktop spacer / mobile content */}
                    <div className="flex-1 sm:hidden">
                      <p className="font-mono text-[10px] uppercase tracking-wide text-amber-600 dark:text-amber-400">
                        {m.year}
                      </p>
                      <p className="mt-1.5 text-[13.5px] font-medium leading-snug text-ink dark:text-paper">
                        {m.event}
                      </p>
                    </div>

                    {/* Desktop right spacer */}
                    <div className="hidden flex-1 sm:block" />
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* ================================================================ */}
      {/* 6. ALL ACHIEVEMENTS                                              */}
      {/* ================================================================ */}
      <section className="border-y border-ink/10 bg-ink/[0.02] py-24 dark:border-paper/10 dark:bg-paper/[0.02]">
        <Container>
          <span className="manifest-tag">By the Numbers</span>
          <h2 className="mt-5 max-w-xl font-display text-display-md font-semibold text-ink dark:text-paper">
            What eleven years of consistent execution looks like.
          </h2>

          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {about.achievements.map((item) => (
              <div
                key={item.label}
                className="flex flex-col rounded-2xl border border-ink/10 bg-paper p-6 shadow-premium-sm
                  dark:border-paper/10 dark:bg-ink-soft"
              >
                <p className="font-display text-2xl font-semibold text-ink dark:text-paper">{item.value}</p>
                <p className="mt-2 font-mono text-[10.5px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ================================================================ */}
      {/* 7. TEAM                                                          */}
      {/* ================================================================ */}
      {/* <section className="py-24">
        <Container>
          <span className="manifest-tag">The Team</span>
          <h2 className="mt-5 max-w-xl font-display text-display-md font-semibold text-ink dark:text-paper">
            The people behind the manifest.
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink/65 dark:text-paper/65">
            Every move is ultimately about the people managing it — the coordinator who calls within 2 hours, the
            packing crew that wraps like it&apos;s their own furniture, and the driver who checks in at every milestone.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {about.team.map((member) => (
              <div key={member.id} className="panel flex flex-col p-6">
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-[15px] font-semibold text-ink dark:text-paper">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-wide text-amber-600 dark:text-amber-400">
                      {member.role}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-[13.5px] leading-relaxed text-ink/65 dark:text-paper/65">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section> */}

      {/* ================================================================ */}
      {/* 8. CERTIFICATIONS                                                */}
      {/* ================================================================ */}
      {/* <section className="border-y border-ink/10 bg-ink/[0.02] py-24 dark:border-paper/10 dark:bg-paper/[0.02]">
        <Container>
          <span className="manifest-tag">Credentials</span>
          <h2 className="mt-5 max-w-xl font-display text-display-md font-semibold text-ink dark:text-paper">
            Licensed, insured and registered — in writing.
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink/65 dark:text-paper/65">
            Every certification below is an active, verifiable registration — not a self-awarded badge.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {about.certifications.map((cert) => (
              <div
                key={cert.id}
                className="panel flex flex-col gap-4 p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Icon name={cert.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-[15px] font-semibold text-ink dark:text-paper">
                    {cert.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-wide text-ink/45 dark:text-paper/45">
                    {cert.issuer}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink/65 dark:text-paper/65">
                    {cert.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section> */}

      {/* ================================================================ */}
      {/* 9. SAFETY STANDARDS                                              */}
      {/* ================================================================ */}
      <section className="py-24">
        <Container>
          <span className="manifest-tag">Safety Standards</span>
          <h2 className="mt-5 max-w-xl font-display text-display-md font-semibold text-ink dark:text-paper">
            The non-negotiables on every single move.
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink/65 dark:text-paper/65">
            These aren&apos;t aspirational guidelines — they&apos;re operational requirements. No crew departs without
            them, no warehouse stores without them.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 dark:border-paper/10 dark:bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
            {about.safetyStandards.map((std) => (
              <div
                key={std.id}
                className="bg-paper p-7 dark:bg-ink"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Icon name={std.icon} className="h-4.5 w-4.5" />
                </span>
                <h3 className="mt-4 font-display text-[14px] font-semibold text-ink dark:text-paper">
                  {std.title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ink/60 dark:text-paper/60">
                  {std.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ================================================================ */}
      {/* 10. CTA BANNER                                                   */}
      {/* ================================================================ */}
      <section className="py-24">
        <Container>
          <div className="waybill-divider relative overflow-hidden rounded-[28px] border border-dashed border-t-0 bg-ink px-8 py-16 text-center text-paper sm:px-16">
            <div className="pointer-events-none absolute inset-0 bg-route-grid opacity-[0.07]" />

            {/* Decorative manifest IDs */}
            <div className="pointer-events-none absolute left-5 top-5 hidden font-mono text-[9px] uppercase tracking-[0.18em] text-paper/15 sm:block">
              HLM-EST-{company.foundedYear} · {company.licenseNo}
            </div>
            <div className="pointer-events-none absolute bottom-5 right-5 hidden font-mono text-[9px] uppercase tracking-[0.18em] text-paper/15 sm:block">
              GSTIN {company.gstin}
            </div>

            <div className="relative">
              <span className="manifest-tag !border-paper/20 !bg-paper/[0.06] !text-paper/70">
                {company.foundedYear}–{new Date().getFullYear()} · {about.achievements[0].value} relocations
              </span>
              <h2 className="text-balance mx-auto mt-6 max-w-2xl font-display text-display-md font-semibold">
                Ready to trust us with yours?
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-paper/65">
                A coordinator calls within 2 hours. A written, binding quote follows — no survey fee,
                no obligation.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <CTAButton href="/get-quote">Get a Free Quote</CTAButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-paper/20 px-6 py-3.5
                    font-body text-sm font-semibold text-paper transition-all duration-300 ease-premium
                    hover:-translate-y-0.5 hover:border-paper/40"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
