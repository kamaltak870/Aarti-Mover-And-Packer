import ServiceCard from "@/components/ServiceCard";

/**
 * <ServiceGrid services={siteConfig.services} />
 * <ServiceGrid services={relatedServices} columns={3} />
 *
 * Pure layout wrapper — takes any array of service objects (the full
 * list, a filtered subset, or "related services" for a detail page) so
 * it stays useful beyond just the /services index.
 */
const columnClasses = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

export default function ServiceGrid({ services, columns = 3, className }) {
  if (!services?.length) return null;

  return (
    <div className={`grid grid-cols-1 gap-6 ${columnClasses[columns] || columnClasses[3]} ${className || ""}`}>
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
}
