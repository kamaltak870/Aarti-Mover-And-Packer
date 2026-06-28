"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";

const sizeStyles = {
  sm: "py-2.5 pl-5 pr-3.5 text-[13px] gap-2",
  md: "py-3.5 pl-6 pr-5 text-sm gap-2.5",
};

const arrowSize = {
  sm: "h-5 w-5",
  md: "h-6 w-6",
};

const easePremium = [0.16, 1, 0.3, 1];

/**
 * The high-conversion CTA used for "Get a Free Quote" style actions —
 * distinct from Button.jsx, which stays neutral for secondary actions.
 * The pill arrow-badge slides on hover and the optional `tag` prop hangs
 * a small manifest-style label off the top edge, echoing the tracking
 * card in the hero so every primary conversion point reads as part of
 * the same "shipment" visual language.
 */
export default function CTAButton({ children, href, tag, size = "md", className, onClick, type = "button", ...props }) {
  const isLink = Boolean(href);
  const MotionTag = isLink ? motion.a : motion.button;

  return (
    <MotionTag
      href={isLink ? href : undefined}
      type={!isLink ? type : undefined}
      onClick={onClick}
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.96 }}
      className={clsx(
        "group relative inline-flex items-center rounded-xl bg-amber-500 font-body font-semibold text-ink",
        "shadow-amber-glow transition-colors duration-300 hover:bg-amber-400",
        sizeStyles[size] || sizeStyles.md,
        className
      )}
      {...props}
    >
      {tag ? (
        <span className="absolute -top-2.5 left-4 rounded-full bg-ink px-2 py-0.5 font-mono text-[9px] uppercase tracking-wide text-paper">
          {tag}
        </span>
      ) : null}
      <span>{children}</span>
      <motion.span
        variants={{ rest: { x: 0 }, hover: { x: 3 } }}
        transition={{ duration: 0.25, ease: easePremium }}
        className={clsx(
          "flex shrink-0 items-center justify-center rounded-full bg-ink text-amber-400",
          arrowSize[size] || arrowSize.md
        )}
      >
        <ArrowUpRight className="h-3.5 w-3.5" />
      </motion.span>
    </MotionTag>
  );
}
