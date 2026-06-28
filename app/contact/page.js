import Link from "next/link";
import {
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
} from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

import { siteConfig } from "@/config/site";
import { buildBreadcrumbSchema } from "@/lib/schemas";

import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";
import GoogleMap from "@/components/GoogleMap";
import CTAButton from "@/components/CTAButton";

export const metadata = {
  title: "Contact Us",
  description:
    "Reach Hauloom Relocations by phone, WhatsApp, email or in person at our Gurugram office. Response within one business day for all enquiries.",
};

const socialIcons = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
  x: FaXTwitter,
};

export default function ContactPage() {
  const { company } = siteConfig;
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", href: "/" },
    { name: "Contact", href: "/contact" },
  ]);
  // LocalBusiness schema is emitted site-wide in app/layout.js
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(company.address.full)}`;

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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd),
        }}
      /> */}

      {/* ------------------------------------------------------------ */}
      {/* Breadcrumb                                                    */}
      {/* ------------------------------------------------------------ */}
      <Container className="flex items-center gap-1.5 pt-8 font-mono text-[11px] uppercase tracking-wide text-ink/50 dark:text-paper/50">
        <Link href="/" className="hover:text-ink dark:hover:text-paper">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-ink dark:text-paper">Contact</span>
      </Container>

      {/* ------------------------------------------------------------ */}
      {/* Header                                                        */}
      {/* ------------------------------------------------------------ */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-route-grid dark:border-paper/10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[380px] bg-amber-glow opacity-55" />
        <Container className="relative py-14 sm:py-16">
          <span className="manifest-tag">Always reachable · 7 days a week</span>
          <h1 className="text-balance mt-5 max-w-xl font-display text-display-md font-semibold text-ink dark:text-paper sm:text-display-lg">
            One number, one email, one office.
          </h1>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink/65 dark:text-paper/65">
            Call, WhatsApp, email, or drop by — our coordination team responds
            to every enquiry within one business day, and dispatch support is
            available 24/7.
          </p>

          {/* Quick-dial strip */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`tel:${company.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 font-body text-sm font-semibold
                text-paper shadow-premium-sm transition-all duration-300 hover:-translate-y-0.5
                dark:bg-paper dark:text-ink">
              <Phone className="h-4 w-4" />
              {company.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-body text-sm
                font-semibold text-white shadow-premium-sm transition-all duration-300 hover:-translate-y-0.5">
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={`mailto:${company.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-ink/15 px-5 py-3 font-body text-sm
                font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink/[0.03]
                dark:border-paper/20 dark:text-paper dark:hover:bg-paper/[0.05]">
              <Mail className="h-4 w-4" />
              {company.email}
            </a>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Contact details + map                                         */}
      {/* ------------------------------------------------------------ */}
      <section className="py-16">
        <Container className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Office info */}
          <div className="lg:col-span-4">
            <div className="panel flex flex-col gap-6 p-6">
              <div>
                <h2 className="font-display text-base font-semibold text-ink dark:text-paper">
                  {company.legalName}
                </h2>
                {/* <p className="mt-0.5 font-mono text-[10.5px] text-ink/45 dark:text-paper/45">
                  Reg. No. {company.licenseNo}
                </p> */}
              </div>

              <ul className="space-y-4 text-[13.5px] text-ink/75 dark:text-paper/75">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <span>{company.address.full}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <a
                    href={`tel:${company.phone.replace(/\s+/g, "")}`}
                    className="hover:text-ink dark:hover:text-paper">
                    {company.phoneDisplay}
                  </a>
                </li>
                {/* <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <a
                    href={`mailto:${company.email}`}
                    className="hover:text-ink dark:hover:text-paper">
                    {company.email}
                  </a>
                </li> */}
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <a
                    href={`mailto:${company.salesEmail}`}
                    className="hover:text-ink dark:hover:text-paper">
                    {company.salesEmail}
                    <span className="ml-1.5 font-mono text-[10px] text-ink/40 dark:text-paper/40">
                      (quotes)
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <span>
                    {company.workingHours.weekdays}
                    <br />
                    {company.workingHours.sunday}
                    <br />
                    <span className="text-[12px] text-ink/45 dark:text-paper/45">
                      {company.workingHours.support}
                    </span>
                  </span>
                </li>
              </ul>

              {/* Social links */}
              {/* <div className="waybill-divider pt-5">
                <p className="font-mono text-[10px] uppercase tracking-wide text-ink/45 dark:text-paper/45">
                  Follow us
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {company.social.map((s) => {
                    const SocialIcon = socialIcons[s.platform];
                    return (
                      <a
                        key={s.platform}
                        href={s.url}
                        aria-label={s.label}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink/10
                          text-ink/60 transition-colors duration-200 hover:border-amber-500 hover:text-amber-600
                          dark:border-paper/15 dark:text-paper/60 dark:hover:border-amber-400 dark:hover:text-amber-400">
                        {SocialIcon ? (
                          <SocialIcon className="h-[15px] w-[15px]" />
                        ) : null}
                      </a>
                    );
                  })}
                </div>
              </div> */}

              <CTAButton href="/get-quote" size="sm" className="justify-center">
                Get a Free Quote
              </CTAButton>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-8">
            <GoogleMap
              address={company.address.full}
              title={`${company.name} office location`}
              height="420px"
              directionsHref={directionsHref}
            />
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Contact form                                                  */}
      {/* ------------------------------------------------------------ */}
      <section className="border-t border-ink/10 bg-ink/[0.02] py-16 dark:border-paper/10 dark:bg-paper/[0.02]">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <span className="manifest-tag">Drop a message</span>
            <h2 className="mt-5 font-display text-display-md font-semibold text-ink dark:text-paper">
              Not ready for a quote yet? That&apos;s fine.
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-ink/65 dark:text-paper/65">
              Use the form to ask a question, share feedback, raise a complaint,
              or start a partnership conversation. We respond to every message.
            </p>
            <div className="mt-8 rounded-2xl border border-dashed border-ink/15 p-5 dark:border-paper/15">
              <p className="font-mono text-[10px] uppercase tracking-wide text-ink/45 dark:text-paper/45">
                Need a quote instead?
              </p>
              <Link
                href="/get-quote"
                className="mt-1.5 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-ink hover:text-amber-600 dark:text-paper dark:hover:text-amber-400">
                Go to the full quote form
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="panel p-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
