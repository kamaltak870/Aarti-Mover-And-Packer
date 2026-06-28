"use client";

import { useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const ease = [0.16, 1, 0.3, 1];

const slideVariants = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? 80 : -80, scale: 0.97 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (dir) => ({ opacity: 0, x: dir > 0 ? -80 : 80, scale: 0.97 }),
};

/**
 * <Lightbox
 *   items={gallery}          // { id, image: { src, alt }, caption, category }[]
 *   activeIndex={number}     // which item is open  (-1 = closed)
 *   direction={number}       // +1 next / -1 prev (for slide animation)
 *   onClose={() => …}
 *   onPrev={() => …}
 *   onNext={() => …}
 * />
 *
 * Kept fully self-contained so GalleryGrid just passes index/direction
 * state down and the Lightbox handles all keyboard + pointer logic.
 */
export default function Lightbox({ items, activeIndex, direction, onClose, onPrev, onNext }) {
  const isOpen = activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  const handleKeyDown = useCallback(
    (e) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    },
    [isOpen, onClose, onPrev, onNext]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Lock scroll while open
  useEffect(() => {
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && current ? (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] flex flex-col bg-ink/95 backdrop-blur-md"
          onClick={onClose}
        >
          {/* ── Top bar ─────────────────────────────────────────── */}
          <div
            className="flex shrink-0 items-center justify-between px-5 py-4"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="manifest-tag !border-paper/20 !bg-paper/[0.06] !text-paper/70">
              {current.category}
            </span>
            <span className="font-mono text-[11px] text-paper/45">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-paper/15 text-paper/70
                transition-colors hover:border-paper/30 hover:text-paper"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* ── Image + nav ─────────────────────────────────────── */}
          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden px-14 sm:px-20"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Prev */}
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center
                rounded-full border border-paper/15 bg-ink/60 text-paper/80 backdrop-blur-sm transition-colors
                hover:border-paper/30 hover:text-paper sm:left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.35, ease }}
                className="relative flex h-full w-full items-center justify-center"
              >
                <div className="relative max-h-full max-w-full">
                  <Image
                    src={current.image.src}
                    alt={current.image.alt}
                    width={current.image.width || 1200}
                    height={current.image.height || 800}
                    className="max-h-[70vh] w-auto rounded-xl object-contain shadow-premium"
                    priority
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Next */}
            <button
              type="button"
              onClick={onNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center
                rounded-full border border-paper/15 bg-ink/60 text-paper/80 backdrop-blur-sm transition-colors
                hover:border-paper/30 hover:text-paper sm:right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* ── Caption ──────────────────────────────────────────── */}
          <div
            className="shrink-0 px-5 pb-6 pt-4 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-display text-sm font-medium text-paper/80">{current.caption}</p>

            {/* Dot strip */}
            <div className="mt-4 flex items-center justify-center gap-1.5">
              {items.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to image ${i + 1}`}
                  onClick={() => {
                    /* GalleryGrid controls state; we simulate nav via onNext/onPrev
                       loops if needed — simpler than lifting a jumpTo handler */
                    if (i === activeIndex) return;
                    const diff = i - activeIndex;
                    for (let step = 0; step < Math.abs(diff); step++) {
                      diff > 0 ? onNext() : onPrev();
                    }
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "w-5 bg-amber-500"
                      : "w-1.5 bg-paper/30 hover:bg-paper/55"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
