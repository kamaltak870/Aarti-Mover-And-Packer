/**
 * <GoogleMap address="Plot 14, Tower B, Cyber Hub Road, Gurugram" />
 * <GoogleMap address={company.address.full} height="480px" />
 *
 * Pure server component — no JS bundle cost. Uses the key-free
 * ?q=...&output=embed endpoint. Accepts an optional `directionsHref`
 * to render a "Get Directions" link below the map, and `title` for
 * the iframe's accessible name.
 */
export default function GoogleMap({
  address,
  title = "Office location map",
  height = "420px",
  directionsHref,
  className = "",
}) {
  const encoded = encodeURIComponent(address);
  const src = `https://www.google.com/maps?q=${encoded}&output=embed`;

  return (
    <div className={`flex flex-col overflow-hidden rounded-2xl border border-ink/10 shadow-premium-sm dark:border-paper/10 ${className}`}>
      <iframe
        title={title}
        src={src}
        width="100%"
        height={height}
        style={{ border: 0, display: "block" }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      {directionsHref ? (
        <a
          href={directionsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 border-t border-ink/10 bg-paper/60 py-3 text-center
            font-mono text-[11px] uppercase tracking-wide text-ink/60 transition-colors duration-200
            hover:bg-paper hover:text-ink dark:border-paper/10 dark:bg-ink-soft/60 dark:text-paper/60
            dark:hover:bg-ink-soft dark:hover:text-paper"
        >
          Open in Google Maps ↗
        </a>
      ) : null}
    </div>
  );
}
