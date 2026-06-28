import { notFound } from "next/navigation";

import { siteConfig }                                    from "@/config/site";
import { buildServiceSchema, buildFAQSchema, buildBreadcrumbSchema } from "@/lib/schemas";
import { generatePageMetadata }                          from "@/lib/metadata";
import ServiceDetails from "@/components/ServiceDetails";

export function generateStaticParams() {
  return siteConfig.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return generatePageMetadata({
    title:       service.title,
    description: service.shortDescription,
    path:        `/services/${service.slug}`,
    image:       service.image.src,
  });
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const serviceSchema    = buildServiceSchema(service);
  const faqSchema        = service.faqs?.length ? buildFAQSchema(service.faqs) : null;
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home",        href: "/" },
    { name: "Services",    href: "/services" },
    { name: service.title, href: `/services/${service.slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      {faqSchema ? (
        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      ) : null}
      <ServiceDetails service={service} />
    </>
  );
}
