import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Navigation, ChevronRight } from "lucide-react";

import { siteConfig } from "@/config/site";
import SectionHeader from "@/components/SectionHeader";
import GoogleMap from "@/components/GoogleMap";

export default function MapPreview() {
  const { company } = siteConfig;
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(company.address.full)}`;

  return (
    <section id="contact" className="border-t border-ink/10 bg-ink/[0.02] py-24 dark:border-paper/10 dark:bg-paper/[0.02]">
      <div className="section-shell">
        <SectionHeader
          tag="Visit or Call"
          title="One office, one coordinator, pan-India reach."
          description="Drop by the Gurugram office for a walk-in survey, or get a coordinator on the phone in minutes."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <GoogleMap
              address={company.address.full}
              title={`Map showing ${company.name} office location in ${company.address.city}`}
              height="420px"
              directionsHref={directionsHref}
            />
          </div>

          <div className="panel flex flex-col p-7 lg:col-span-5">
            <h3 className="font-display text-lg font-semibold text-ink dark:text-paper">{company.legalName}</h3>

            <ul className="mt-5 space-y-4 text-[14px] text-ink/75 dark:text-paper/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>{company.address.full}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <a href={`tel:${company.phone.replace(/\s+/g, "")}`} className="hover:text-ink dark:hover:text-paper">
                  {company.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <a href={`mailto:${company.email}`} className="hover:text-ink dark:hover:text-paper">
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>
                  {company.workingHours.weekdays}
                  <br />
                  {company.workingHours.sunday}
                </span>
              </li>
            </ul>

            <div className="mt-6 flex flex-col gap-3 border-t border-dashed border-ink/15 pt-6 dark:border-paper/15 sm:flex-row">
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5
                  font-body text-[13px] font-semibold text-ink shadow-amber-glow transition-colors hover:bg-amber-400"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
              <a
                href={`tel:${company.phone.replace(/\s+/g, "")}`}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-ink/15 px-5 py-2.5
                  font-body text-[13px] font-semibold text-ink transition-colors hover:bg-ink/[0.03]
                  dark:border-paper/20 dark:text-paper dark:hover:bg-paper/[0.05]"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            </div>

            <div className="mt-4 waybill-divider pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 font-display text-[13px] font-semibold text-ink hover:text-amber-600 dark:text-paper dark:hover:text-amber-400"
              >
                Full contact page
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
