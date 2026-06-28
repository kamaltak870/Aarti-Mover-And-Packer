import Link from "next/link";
import { ArrowLeft, Home, Truck, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/config/site";
import Container from "@/components/Container";
import CTAButton from "@/components/CTAButton";

export const metadata = {
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist or has moved.",
  robots: { index: false, follow: true },
};

const quickLinks = [
  { label: "Home", href: "/", icon: Home },
  { label: "Our Services", href: "/services", icon: Truck },
  { label: "Service Areas", href: "/service-areas", icon: MapPin },
  { label: "Contact Us", href: "/contact", icon: Phone },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-route-grid py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-amber-glow opacity-50" />
      <Container className="relative flex flex-col items-center text-center">
        {/* Manifest-style 404 display */}
        <span className="manifest-tag">Waybill Error · Route Not Found</span>
        <h1 className="mt-6 font-display text-[9rem] font-semibold leading-none tracking-tighter text-ink/10 dark:text-paper/10 sm:text-[12rem]">
          404
        </h1>
        <div className="-mt-10 sm:-mt-14">
          <h2 className="font-display text-display-md font-semibold text-ink dark:text-paper">
            This route doesn&apos;t exist.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-ink/65 dark:text-paper/65">
            The page you&apos;re looking for may have moved, been renamed, or never
            existed — just like a badly addressed shipment. Let&apos;s get you back on
            the right route.
          </p>
        </div>

        {/* Quick links */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {quickLinks.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="inline-flex items-center gap-2 rounded-xl border border-ink/10 bg-paper px-5 py-2.5
                font-body text-sm font-semibold text-ink shadow-premium-sm transition-all duration-300
                hover:-translate-y-0.5 hover:shadow-premium dark:border-paper/10 dark:bg-ink-soft dark:text-paper"
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <CTAButton href="/get-quote">Get a Free Quote</CTAButton>
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-body text-sm font-semibold text-ink/70
              hover:text-ink dark:text-paper/70 dark:hover:text-paper"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to homepage
          </Link>
        </div>

        {/* Reference number — a nod to the waybill motif */}
        <p className="mt-12 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/30 dark:text-paper/30">
          {siteConfig.company.licenseNo} · Error 404 · Route not mapped
        </p>
      </Container>
    </section>
  );
}
