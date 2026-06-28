import {
  AlertTriangle,
  Truck,
  IndianRupee,
  ExternalLink,
  Scale,
  ShieldAlert,
  Mail,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Disclaimer",
  description:
    "Read the Disclaimer of Aarti Movers & Packers regarding website information, pricing, service availability, and liability.",
};

const sections = [
  {
    icon: AlertTriangle,
    title: "General Information",
    content: (
      <>
        <p>
          The information provided on this website is for general informational
          purposes only.
        </p>

        <p className="mt-4">
          While Aarti Movers & Packers makes every reasonable effort to keep all
          information accurate and up to date, we make no guarantees regarding
          the completeness, reliability, accuracy, or suitability of any
          information, services, or materials published on this website.
        </p>
      </>
    ),
  },

  {
    icon: Truck,
    title: "Service Availability",
    content: (
      <>
        <p>
          Service availability may vary depending on operational and regional
          factors including:
        </p>

        <ul className="mt-4 list-disc space-y-2 pl-6">
          <li>Service location</li>
          <li>Weather conditions</li>
          <li>Road and traffic conditions</li>
          <li>Vehicle availability</li>
          <li>Operational requirements</li>
          <li>Government restrictions</li>
        </ul>

        <p className="mt-4">
          We reserve the right to modify or decline services based on these
          circumstances.
        </p>
      </>
    ),
  },

  {
    icon: IndianRupee,
    title: "Pricing Disclaimer",
    content: (
      <>
        <p>
          Prices displayed on this website are indicative only and should not be
          considered final quotations.
        </p>

        <p className="mt-4">
          Final pricing depends on several factors including:
        </p>

        <ul className="mt-4 list-disc space-y-2 pl-6">
          <li>Distance between pickup and destination</li>
          <li>Quantity of household goods</li>
          <li>Packing requirements</li>
          <li>Floor level and lift availability</li>
          <li>Vehicle size required</li>
          <li>Additional services requested</li>
        </ul>
      </>
    ),
  },

  {
    icon: ExternalLink,
    title: "External Links",
    content: (
      <>
        <p>
          Our website may contain links to third-party websites including
          WhatsApp, Google Maps, Facebook, Instagram, and other platforms.
        </p>

        <p className="mt-4">
          We do not control, endorse, or take responsibility for the content,
          privacy practices, or availability of these external websites.
        </p>
      </>
    ),
  },

  {
    icon: Scale,
    title: "No Professional Advice",
    content: (
      <p>
        The content published on this website is intended solely for general
        informational purposes and should not be interpreted as legal,
        financial, insurance, taxation, or professional advice. Customers
        should seek appropriate professional guidance whenever necessary.
      </p>
    ),
  },

  {
    icon: ShieldAlert,
    title: "Limitation of Liability",
    content: (
      <>
        <p>
          Aarti Movers & Packers shall not be liable for any direct, indirect,
          incidental, consequential, or special damages arising from:
        </p>

        <ul className="mt-4 list-disc space-y-2 pl-6">
          <li>Use of this website</li>
          <li>Temporary website unavailability</li>
          <li>Errors or omissions in website content</li>
          <li>Service delays beyond our reasonable control</li>
          <li>Third-party website or platform issues</li>
        </ul>

        <p className="mt-4">
          By using this website, you acknowledge and accept these limitations.
        </p>
      </>
    ),
  },
];

export default function DisclaimerPage() {
  return (
    <main className="bg-paper py-20 dark:bg-ink">
      <div className="section-shell">

        {/* Hero */}

        <div className="mx-auto max-w-4xl text-center">

          <span className="manifest-tag">
            Legal Information
          </span>

          <h1 className="mt-6 text-4xl font-bold text-ink dark:text-paper md:text-5xl">
            Disclaimer
          </h1>

          <p className="mt-6 text-lg leading-8 text-ink/70 dark:text-paper/70">
            Please read this disclaimer carefully before using the Aarti Movers
            & Packers website or relying on any information provided herein.
          </p>

          <p className="mt-4 text-sm font-medium text-amber-500">
            Effective Date: June 28, 2026
          </p>

        </div>

        {/* Sections */}

        <div className="mx-auto mt-16 max-w-5xl space-y-8">

          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <section
                key={section.title}
                className="panel p-8 md:p-10"
              >
                <div className="flex items-start gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                    <Icon className="h-6 w-6" />
                  </div>

                  <div className="flex-1">

                    <h2 className="text-2xl font-semibold text-ink dark:text-paper">
                      {section.title}
                    </h2>

                    <div className="prose prose-neutral mt-5 max-w-none dark:prose-invert">
                      {section.content}
                    </div>

                  </div>

                </div>
              </section>
            );
          })}

          {/* Contact */}

          <section className="panel p-8 md:p-10">

            <div className="flex items-center gap-3">

              <Mail className="h-6 w-6 text-amber-500" />

              <h2 className="text-2xl font-semibold">
                Contact Us
              </h2>

            </div>

            <p className="mt-5 text-ink/70 dark:text-paper/70">
              If you have any questions regarding this disclaimer, please
              contact us.
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-2">

              <div className="rounded-xl border border-ink/10 p-5 dark:border-paper/10">
                <p className="text-sm text-ink/50 dark:text-paper/50">
                  Company
                </p>

                <p className="mt-2 font-semibold">
                  {siteConfig.company.name}
                </p>
              </div>

              <div className="rounded-xl border border-ink/10 p-5 dark:border-paper/10">
                <p className="text-sm text-ink/50 dark:text-paper/50">
                  Phone
                </p>

                <a
                  href={`tel:${siteConfig.company.phone}`}
                  className="mt-2 block font-semibold hover:text-amber-500"
                >
                  {siteConfig.company.phoneDisplay}
                </a>
              </div>

              <div className="rounded-xl border border-ink/10 p-5 dark:border-paper/10 md:col-span-2">
                <p className="text-sm text-ink/50 dark:text-paper/50">
                  Email
                </p>

                <a
                  href={`mailto:${siteConfig.company.email}`}
                  className="mt-2 block font-semibold hover:text-amber-500"
                >
                  {siteConfig.company.email}
                </a>
              </div>

            </div>

          </section>

        </div>
      </div>
    </main>
  );
}