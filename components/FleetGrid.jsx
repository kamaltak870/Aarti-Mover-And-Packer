import FleetCard from "@/components/FleetCard";

/**
 * <FleetGrid vehicles={siteConfig.fleet} />
 *
 * FleetCard is content-heavy (capacity, specs, benefits all inline), so
 * this defaults to a 2-column layout rather than 3/4 — three or four
 * across would force-cramp the per-card detail.
 */
export default function FleetGrid({ vehicles, className }) {
  if (!vehicles?.length) return null;

  return (
    <div className={`grid grid-cols-1 gap-6 lg:grid-cols-2 ${className || ""}`}>
      {vehicles.map((vehicle) => (
        <FleetCard key={vehicle.id} vehicle={vehicle} />
      ))}
    </div>
  );
}
