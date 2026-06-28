"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

const easePremium = [0.16, 1, 0.3, 1];

/**
 * <SectionHeader
 *   tag="What We Move"
 *   title="Six services, one coordinator from pickup to delivery."
 *   highlight="one coordinator"
 *   description="..."
 *   actions={<Button variant="outline">View all</Button>}
 * />
 *
 * `highlight` must be an exact substring of `title` — it gets wrapped in
 * the signature amber span. Pass `align="center"` for centered sections
 * (e.g. a standalone FAQ or stats block).
 */
export default function SectionHeader({ tag, title, highlight, description, align = "left", actions, className }) {
  let titleNode = title;

  if (highlight && typeof title === "string" && title.includes(highlight)) {
    const [before, after] = title.split(highlight);
    titleNode = (
      <>
        {before}
        <span className="text-amber-500">{highlight}</span>
        {after}
      </>
    );
  }

  return (
    <div
      className={clsx(
        "flex flex-col gap-6",
        align === "center" ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: easePremium }}
        className={clsx("max-w-2xl", align === "center" && "mx-auto")}
      >
        {tag ? <span className="manifest-tag">{tag}</span> : null}
        <h2 className="text-balance mt-5 font-display text-display-md font-semibold text-ink dark:text-paper">
          {titleNode}
        </h2>
        {description ? (
          <p className="mt-4 text-[15px] leading-relaxed text-ink/65 dark:text-paper/65">{description}</p>
        ) : null}
      </motion.div>

      {actions ? (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, delay: 0.1, ease: easePremium }}
          className="shrink-0"
        >
          {actions}
        </motion.div>
      ) : null}
    </div>
  );
}
