import {
  FileText,
  Briefcase,
  Calculator,
  Users,
  Ban,
  Truck,
  ShieldAlert,
  XCircle,
  Globe,
  Scale,
  Mail,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Terms of Service",
  description:
    "Read the Terms of Service for Aarti Movers & Packers before booking our relocation, packing, transportation, or storage services.",
};

const sections = [
  {
    icon: FileText,
    title: "Acceptance of Terms",
    content: (
      <p>
        By accessing this website or booking any service provided by Aarti
        Movers & Packers, you agree to comply with these Terms of Service. If
        you do not agree with these terms, please do not use our website or
        services.
      </p>
    ),
  },
  {
    icon: Briefcase,
    title: "Our Services",
    content: (
      <>
        <p>
          We provide professional relocation and logistics services including:
        </p>

        <ul className="mt-4 list-disc space-y-2 pl-6">
          <li>Household Shifting</li>
          <li>Office Relocation</li>
          <li>Local Shifting</li>
          <li>Intercity Relocation</li>
          <li>Packing & Unpacking</li>
          <li>Loading & Unloading</li>
          <li>Car Transportation</li>
          <li>Bike Transportation</li>
          <li>Storage Services (where available)</li>
        </ul>
      </>
    ),
  },
  {
    icon: Calculator,
    title: "Quotations",
    content: (
      <>
        <p>
          All quotations are prepared based on the information provided by the
          customer.
        </p>

        <p className="mt-4">Final pricing may change if:</p>

        <ul className="mt-4 list-disc space-y-2 pl-6">
          <li>Inventory differs from the original survey</li>
          <li>Pickup or delivery locations change</li>
          <li>Additional services are requested</li>
          <li>Waiting time exceeds agreed limits</li>
        </ul>
      </>
    ),
  },
  {
    icon: Users,
    title: "Customer Responsibilities",
    content: (
      <>
        <p>Customers are responsible for:</p>

        <ul className="mt-4 list-disc space-y-2 pl-6">
          <li>Providing accurate booking information</li>
          <li>Declaring fragile or valuable items</li>
          <li>Ensuring legal ownership of transported goods</li>
          <li>Being available during pickup and delivery</li>
        </ul>
      </>
    ),
  },
  {
    icon: Ban,
    title: "Restricted Items",
    content: (
      <>
        <p>We do not transport the following items:</p>

        <ul className="mt-4 list-disc space-y-2 pl-6">
          <li>Illegal goods</li>
          <li>Explosives</li>
          <li>Firearms</li>
          <li>Hazardous chemicals</li>
          <li>Narcotics</li>
          <li>Perishable food (unless agreed)</li>
          <li>Cash</li>
          <li>Jewellery</li>
          <li>Important legal documents</li>
        </ul>
      </>
    ),
  },
  {
    icon: Truck,
    title: "Delivery Schedule",
    content: (
      <>
        <p>
          Delivery timelines are estimated and may vary due to operational or
          external factors.
        </p>

        <ul className="mt-4 list-disc space-y-2 pl-6">
          <li>Weather conditions</li>
          <li>Road closures</li>
          <li>Government restrictions</li>
          <li>Vehicle breakdowns</li>
          <li>Natural disasters</li>
        </ul>
      </>
    ),
  },
  {
    icon: ShieldAlert,
    title: "Limitation of Liability",
    content: (
      <p>
        While Aarti Movers & Packers takes every reasonable precaution to ensure
        the safety of your belongings, we shall not be liable for delays,
        damages, or losses resulting from circumstances beyond our reasonable
        control.
      </p>
    ),
  },
  {
    icon: XCircle,
    title: "Cancellation & Rescheduling",
    content: (
      <>
        <p>
          Customers are requested to inform us as early as possible if they wish
          to cancel or reschedule their booking.
        </p>

        <p className="mt-4">
          Cancellation charges may apply depending on the stage of booking and
          resources already allocated.
        </p>
      </>
    ),
  },
  {
    icon: Globe,
    title: "Website Usage",
    content: (
      <p>
        You agree not to misuse this website, attempt unauthorized access,
        interfere with website operations, or use the website for unlawful
        purposes.
      </p>
    ),
  },
  {
    icon: Scale,
    title: "Governing Law",
    content: (
      <p>
        These Terms of Service shall be governed by the laws of India. Any
        disputes arising from the use of our website or services shall be
        subject to the jurisdiction of the competent courts.
      </p>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <main className="bg-paper py-20 dark:bg-ink">
      <div className="section-shell">
        {/* Hero */}

        <div className="mx-auto max-w-4xl text-center">
          <span className="manifest-tag">Legal Information</span>

          <h1 className="mt-6 text-4xl font-bold text-ink dark:text-paper md:text-5xl">
            Terms of Service
          </h1>

          <p className="mt-6 text-lg leading-8 text-ink/70 dark:text-paper/70">
            Please read these Terms of Service carefully before using our
            website or booking any relocation services from Aarti Movers &
            Packers.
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
              <section key={section.title} className="panel p-8 md:p-10">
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

              <h2 className="text-2xl font-semibold">Contact Us</h2>
            </div>

            <p className="mt-5 text-ink/70 dark:text-paper/70">
              If you have any questions regarding these Terms of Service, please
              contact us.
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-ink/10 p-5 dark:border-paper/10">
                <p className="text-sm text-ink/50 dark:text-paper/50">
                  Company
                </p>

                <p className="mt-2 font-semibold">{siteConfig.company.name}</p>
              </div>

              <div className="rounded-xl border border-ink/10 p-5 dark:border-paper/10">
                <p className="text-sm text-ink/50 dark:text-paper/50">Phone</p>

                <a
                  href={`tel:${siteConfig.company.phone}`}
                  className="mt-2 block font-semibold hover:text-amber-500">
                  {siteConfig.company.phoneDisplay}
                </a>
              </div>

              <div className="rounded-xl border border-ink/10 p-5 dark:border-paper/10 md:col-span-2">
                <p className="text-sm text-ink/50 dark:text-paper/50">Email</p>

                <a
                  href={`mailto:${siteConfig.company.email}`}
                  className="mt-2 block font-semibold hover:text-amber-500">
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
