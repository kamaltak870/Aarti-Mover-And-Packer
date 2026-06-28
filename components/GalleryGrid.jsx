"use client";

import { useState, useCallback, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Expand } from "lucide-react";

import Lightbox from "@/components/Lightbox";

const ALL = "All";
const ease = [0.16, 1, 0.3, 1];

/**
 * <GalleryGrid items={siteConfig.gallery} />
 *
 * `items` must satisfy:
 *   { id, category, caption, image: { src, alt, width, height } }[]
 *
 * Derives its own category list from the data so it stays correct when
 * items are added or removed in config/site.js.
 */
export default function GalleryGrid({ items }) {
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [direction, setDirection] = useState(1);

  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(items.map((g) => g.category)))],
    [items]
  );

  const filtered = useMemo(
    () => (activeCategory === ALL ? items : items.filter((g) => g.category === activeCategory)),
    [activeCategory, items]
  );

  // When filtered list changes, close the lightbox to avoid index drift
  const handleCategoryChange = (cat) => {
    setLightboxIndex(-1);
    setActiveCategory(cat);
  };

  const openLightbox = useCallback((idx) => {
    setDirection(1);
    setLightboxIndex(idx);
  }, []);

  const closeLightbox = useCallback(() => setLightboxIndex(-1), []);

  const goNext = useCallback(() => {
    setDirection(1);
    setLightboxIndex((i) => (i + 1) % filtered.length);
  }, [filtered.length]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length);
  }, [filtered.length]);

  return (
    <>
      {/* ── Category filter pills ──────────────────────────────── */}
      <div className="mb-10 flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleCategoryChange(cat)}
            className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-200 ${
              activeCategory === cat
                ? "border-ink bg-ink text-paper dark:border-amber-500 dark:bg-amber-500 dark:text-ink"
                : "border-ink/15 bg-transparent text-ink/60 hover:border-ink/30 hover:text-ink dark:border-paper/15 dark:text-paper/60 dark:hover:border-paper/30 dark:hover:text-paper"
            }`}
          >
            {cat}
            <span className="ml-1.5 opacity-60">
              ({cat === ALL ? items.length : items.filter((g) => g.category === cat).length})
            </span>
          </button>
        ))}
      </div>

      {/* ── Responsive grid ───────────────────────────────────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease }}
          className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4"
        >
          {filtered.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease }}
              className="group mb-4 break-inside-avoid cursor-zoom-in overflow-hidden rounded-xl"
              onClick={() => openLightbox(idx)}
            >
              <div className="relative w-full overflow-hidden rounded-xl">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width || 800}
                  height={item.image.height || 600}
                  loading="lazy"
                  sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="w-full object-cover transition-transform duration-500 ease-premium group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/80 via-ink/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex items-end justify-between gap-3 p-4">
                    <p className="font-mono text-[10.5px] uppercase tracking-wide text-paper/90 line-clamp-2">
                      {item.caption}
                    </p>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-paper/15 text-paper backdrop-blur-sm">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-paper/15 px-4 py-2">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-paper/60">
                      {item.category}
                    </span>
                    <span className="font-mono text-[9.5px] text-paper/40">
                      {String(idx + 1).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* ── Lightbox ───────────────────────────────────────────── */}
      <Lightbox
        items={filtered}
        activeIndex={lightboxIndex}
        direction={direction}
        onClose={closeLightbox}
        onPrev={goPrev}
        onNext={goNext}
      />
    </>
  );
}
