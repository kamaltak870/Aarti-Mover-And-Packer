"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import * as LucideIcons from "lucide-react";

const variantStyles = {
  primary:
    "bg-ink text-paper shadow-premium-sm hover:shadow-premium dark:bg-amber-500 dark:text-ink dark:hover:bg-amber-400",
  accent: "bg-amber-500 text-ink shadow-amber-glow hover:bg-amber-400",
  outline:
    "border border-ink/15 text-ink hover:border-ink/30 hover:bg-ink/[0.03] dark:border-paper/20 dark:text-paper dark:hover:border-paper/35 dark:hover:bg-paper/[0.05]",
  ghost:
    "text-ink hover:bg-ink/[0.05] dark:text-paper dark:hover:bg-paper/[0.08]",
};

const sizeStyles = {
  sm: "rounded-lg px-4 py-2.5 text-xs gap-1.5",
  md: "rounded-xl px-6 py-3.5 text-sm gap-2",
  lg: "rounded-xl px-8 py-4 text-[15px] gap-2.5",
};

const easePremium = [0.16, 1, 0.3, 1];

/**
 * General-purpose button primitive.
 *
 * <Button variant="outline" size="md">Label</Button>
 * <Button variant="primary" icon={ArrowUpRight}>Label</Button>
 * <Button href="/quote" variant="accent">Label</Button>
 *
 * Renders an <a> when `href` is provided, a <button> otherwise. For the
 * dedicated marketing call-to-action treatment (amber pill + arrow badge),
 * use CTAButton instead — this component stays deliberately plain so it
 * can be reused for secondary actions, form submits, and form-adjacent UI.
 */
const Button = forwardRef(function Button(
  {
    children,
    variant = "primary",
    size = "md",
    icon: iconProp,
    iconPosition = "right",
    href,
    className,
    disabled = false,
    type = "button",
    ...props
  },
  ref,
) {
  const classes = clsx(
    "inline-flex items-center justify-center whitespace-nowrap font-body font-semibold",
    "transition-colors duration-300 ease-premium disabled:cursor-not-allowed disabled:opacity-50",
    variantStyles[variant] || variantStyles.primary,
    sizeStyles[size] || sizeStyles.md,
    className,
  );

  const motionProps = disabled
    ? {}
    : {
        whileHover: { y: -2 },
        whileTap: { scale: 0.97 },
        transition: { duration: 0.2, ease: easePremium },
      };

  const content = (
    <>
      {(() => {
        const IconComp = iconProp
          ? typeof iconProp === "string"
            ? LucideIcons[iconProp]
            : iconProp
          : null;
        return IconComp && iconPosition === "left" ? (
          <IconComp className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : null;
      })()}
      <span>{children}</span>
      {(() => {
        const IconComp = iconProp
          ? typeof iconProp === "string"
            ? LucideIcons[iconProp]
            : iconProp
          : null;
        return IconComp && iconPosition === "right" ? (
          <IconComp className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : null;
      })()}
    </>
  );

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        className={classes}
        {...motionProps}
        {...props}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      className={classes}
      {...motionProps}
      {...props}>
      {content}
    </motion.button>
  );
});

export default Button;
