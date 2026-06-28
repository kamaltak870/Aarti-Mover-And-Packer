"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

const sizeStyles = {
  sm: "h-9 w-9",
  md: "h-10 w-10",
};

const easePremium = [0.16, 1, 0.3, 1];

export default function ThemeToggle({ size = "md", className }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid a hydration mismatch: the server has no notion of system theme.
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={clsx(
        "relative flex shrink-0 items-center justify-center rounded-xl border border-ink/10 bg-ink/[0.03] text-ink",
        "transition-colors duration-300 hover:bg-ink/[0.06]",
        "dark:border-paper/10 dark:bg-paper/[0.04] dark:text-paper dark:hover:bg-paper/[0.08]",
        sizeStyles[size] || sizeStyles.md,
        className
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {mounted ? (
          <motion.span
            key={isDark ? "moon" : "sun"}
            initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
            transition={{ duration: 0.25, ease: easePremium }}
            className="flex items-center justify-center"
          >
            {isDark ? <Moon className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}
          </motion.span>
        ) : (
          <span className="h-[18px] w-[18px]" />
        )}
      </AnimatePresence>
    </button>
  );
}
