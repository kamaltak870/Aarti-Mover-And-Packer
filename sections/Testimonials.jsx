"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Star, Quote } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

import { siteConfig } from "@/config/site";
import SectionHeader from "@/components/SectionHeader";

export default function Testimonials() {
  const { testimonials } = siteConfig;

  return (
    <section
      id="testimonials"
      className="border-t border-ink/10 bg-ink/[0.02] py-24 dark:border-paper/10 dark:bg-paper/[0.02]"
    >
      <div className="section-shell">
        <SectionHeader
          tag="Customer Reviews"
          title="28,500 moves in, this is what stays consistent."
          description="Real outcomes from households, offices and fleets that have moved with Hauloom across India."
        />

        <style jsx global>{`
          .testimonials-swiper .swiper-pagination-bullet {
            width: 8px;
            height: 8px;
            background-color: currentColor;
            opacity: 0.25;
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          }
          .testimonials-swiper .swiper-pagination-bullet-active {
            width: 22px;
            border-radius: 9999px;
            background-color: #ff8a1e;
            opacity: 1;
          }
          .testimonials-swiper .swiper-pagination {
            position: relative;
            margin-top: 2.5rem;
          }
          .testimonials-swiper .swiper-slide {
            height: auto;
          }
        `}</style>

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          loop
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="testimonials-swiper mt-14 text-ink dark:text-paper"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <figure className="panel flex h-full flex-col p-6">
                <Quote className="h-6 w-6 text-amber-500" />
                <blockquote className="mt-4 flex-1 text-[14px] leading-relaxed text-ink/75 dark:text-paper/75">
                  {t.quote}
                </blockquote>

                <div className="mt-6 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < t.rating ? "fill-amber-500 text-amber-500" : "fill-transparent text-ink/15 dark:text-paper/15"
                      }`}
                    />
                  ))}
                </div>

                <figcaption className="mt-4 flex items-center gap-3 border-t border-dashed border-ink/15 pt-4 dark:border-paper/15">
                  <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                    <Image src={t.avatar} alt={t.name} fill sizes="40px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-display text-[13.5px] font-semibold text-ink dark:text-paper">
                      {t.name}
                    </span>
                    <span className="block font-mono text-[11px] text-ink/50 dark:text-paper/50">
                      {t.location} · {t.service}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
