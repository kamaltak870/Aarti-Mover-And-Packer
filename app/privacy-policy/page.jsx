import { ShieldCheck, Lock, Database, Cookie, Globe, UserCheck, RefreshCw, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Read the Privacy Policy of Aarti Movers & Packers to understand how we collect, use, and protect your personal information.",
};

const sections = [
  {
    icon: Database,
    title: "Information We Collect",
    content: (
      <>
        <p>
          We may collect the following information when you contact us or use our
          relocation services:
        </p>

        <ul className="mt-4 list-disc space-y-2 pl-6">
          <li>Full Name</li>
          <li>Phone Number</li>
          <li>Email Address</li>
          <li>Pickup & Delivery Address</li>
          <li>Service Requirements</li>
          <li>Messages submitted through our contact forms</li>
          <li>Device and browser information</li>
          <li>Website usage analytics</li>
        </ul>
      </>
    ),
  },
  {
    icon: ShieldCheck,
    title: "How We Use Your Information",
    content: (
      <>
        <p>Your information helps us provide better relocation services.</p>

        <ul className="mt-4 list-disc space-y-2 pl-6">
          <li>Respond to enquiries</li>
          <li>Provide quotations</li>
          <li>Schedule relocation services</li>
          <li>Improve customer service</li>
          <li>Send booking updates</li>
          <li>Contact you regarding your move</li>
          <li>Comply with legal obligations</li>
        </ul>
      </>
    ),
  },
  {
    icon: Phone,
    title: "WhatsApp Communication",
    content: (
      <p>
        If you contact Aarti Movers & Packers through WhatsApp or submit a form
        that redirects to WhatsApp, your conversation will also be subject to
        WhatsApp's own privacy policies.
      </p>
    ),
  },
  {
    icon: Cookie,
    title: "Cookies",
    content: (
      <p>
        Our website may use cookies to improve browsing experience, remember your
        preferences, and analyze website traffic for continuous improvements.
      </p>
    ),
  },
  {
    icon: Globe,
    title: "Information Sharing",
    content: (
      <>
        <p>
          We never sell or rent your personal information. Information may only
          be shared with:
        </p>

        <ul className="mt-4 list-disc space-y-2 pl-6">
          <li>Employees handling your booking</li>
          <li>Transportation partners when required</li>
          <li>Government authorities where legally required</li>
        </ul>
      </>
    ),
  },
  {
    icon: Lock,
    title: "Data Security",
    content: (
      <p>
        We implement reasonable administrative and technical safeguards to
        protect your information from unauthorized access, misuse, or disclosure.
      </p>
    ),
  },
  {
    icon: Globe,
    title: "Third-Party Services",
    content: (
      <>
        <p>Our website may link to third-party platforms including:</p>

        <ul className="mt-4 list-disc space-y-2 pl-6">
          <li>Google Maps</li>
          <li>WhatsApp</li>
          <li>Facebook</li>
          <li>Instagram</li>
        </ul>

        <p className="mt-4">
          We are not responsible for the privacy practices of these external
          websites.
        </p>
      </>
    ),
  },
  {
    icon: UserCheck,
    title: "Your Rights",
    content: (
      <>
        <p>You may request to:</p>

        <ul className="mt-4 list-disc space-y-2 pl-6">
          <li>Access your personal information</li>
          <li>Correct inaccurate information</li>
          <li>Delete your personal information</li>
          <li>Withdraw consent where applicable</li>
        </ul>
      </>
    ),
  },
  {
    icon: RefreshCw,
    title: "Changes to this Policy",
    content: (
      <p>
        We may update this Privacy Policy from time to time. Any changes will be
        published on this page along with the updated effective date.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-paper py-20 dark:bg-ink">
      <div className="section-shell">

        {/* Hero */}

        <div className="mx-auto max-w-4xl text-center">
          <span className="manifest-tag">
            Privacy & Data Protection
          </span>

          <h1 className="mt-6 text-4xl font-bold text-ink dark:text-paper md:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-6 text-lg leading-8 text-ink/70 dark:text-paper/70">
            Your privacy matters to us. This policy explains how Aarti Movers &
            Packers collects, uses, stores, and protects your personal
            information when you use our website or relocation services.
          </p>

          <p className="mt-4 text-sm font-medium text-amber-500">
            Effective Date: June 28, 2026
          </p>
        </div>

        {/* Content */}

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
              If you have any questions regarding this Privacy Policy, please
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