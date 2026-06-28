import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/config/site";
import SectionHeader from "@/components/SectionHeader";
import ServiceGrid from "@/components/ServiceGrid";
import Button from "@/components/Button";

export default function ServicesPreview() {
  const { services } = siteConfig;

  return (
    <section id="services" className="section-shell py-24">
      <SectionHeader
        tag="What We Move"
        title={`${services.length} services, one coordinator from pickup to delivery.`}
        description="Whether it's a household, an office floor, a vehicle or a warehouse of inventory, every job runs through the same survey-pack-transit-deliver process and the same point of contact."
        actions={
          <Button href="/#quote-form" variant="outline">
            Get a Custom Quote
          </Button>
        }
      />

      <div className="mt-14">
        <ServiceGrid services={services} columns={3} />
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-ink hover:text-amber-600 dark:text-paper dark:hover:text-amber-400"
        >
          View all services in detail
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
