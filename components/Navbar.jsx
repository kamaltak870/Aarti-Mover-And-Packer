"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Truck, Menu, X, Phone } from "lucide-react";

import { siteConfig } from "@/config/site";
import Container from "@/components/Container";
import ThemeToggle from "@/components/ThemeToggle";
import CTAButton from "@/components/CTAButton";

const easePremium = [0.16, 1, 0.3, 1];

export default function Navbar() {
  const { company, nav } = siteConfig;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll while the mobile drawer is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 mx-auto max-w-7xl ${
        scrolled
          ? "border-ink/10 bg-paper/90 shadow-premium-sm backdrop-blur-md dark:border-paper/10 dark:bg-ink/90"
          : "border-transparent bg-paper/60 backdrop-blur-sm dark:bg-ink/60"
      }`}
    >
      <Container className="flex h-[72px] items-center justify-between">
        <a href="/#home" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-paper dark:bg-amber-500 dark:text-ink">
            <Truck className="h-[18px] w-[18px]" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[17px] font-semibold tracking-tight text-ink dark:text-paper">
              {company.shortName}
            </span>
            {/* <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-ink/50 dark:text-paper/50 sm:block">
              Relocations
            </span> */}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {nav.primary.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-body text-[14px] font-medium text-ink/70 transition-colors duration-200
                hover:text-ink dark:text-paper/70 dark:hover:text-paper"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${company.phone.replace(/\s+/g, "")}`}
            className="hidden items-center gap-2 font-mono text-[13px] text-ink/70 hover:text-ink
              dark:text-paper/70 dark:hover:text-paper lg:flex"
          >
            <Phone className="h-[15px] w-[15px]" />
            {company.phoneDisplay}
          </a>

          <ThemeToggle />

          <CTAButton href={nav.cta.href} size="sm" className="hidden md:inline-flex">
            {nav.cta.label}
          </CTAButton>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink/10 bg-ink/[0.03]
              text-ink dark:border-paper/10 dark:bg-paper/[0.04] dark:text-paper md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm dark:bg-black/60 md:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: easePremium }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-[82%] max-w-sm flex-col bg-paper px-6 py-6 shadow-premium
                dark:bg-ink-soft"
            >
              <div className="flex items-center justify-between">
                <span className="manifest-tag">Menu</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink/10
                    text-ink dark:border-paper/10 dark:text-paper"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-10 flex flex-1 flex-col gap-1">
                {nav.primary.map((item, i) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="waybill-divider flex items-center justify-between py-4 font-display text-2xl
                      text-ink first:border-t-0 dark:text-paper"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-ink/40 dark:text-paper/40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="waybill-divider space-y-4 pt-6">
                <CTAButton href={nav.cta.href} onClick={() => setOpen(false)} className="w-full justify-center">
                  {nav.cta.label}
                </CTAButton>
                <p className="text-center font-mono text-xs text-ink/50 dark:text-paper/50">
                  {company.phoneDisplay}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
