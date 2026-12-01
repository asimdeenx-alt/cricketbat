"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, ChevronLeft, ChevronRight, Quote, UserRound } from "lucide-react";
import RatingStars from "@/components/ui/RatingStars";
import { REVIEWS } from "@/lib/data/content";
import { cn } from "@/lib/format";

export default function CustomerReviews() {
  const [index, setIndex] = useState(0);
  const review = REVIEWS[index];
  const go = (dir) => setIndex((i) => (i + dir + REVIEWS.length) % REVIEWS.length);

  return (
    <div className="flex h-full flex-col rounded-2xl bg-navy p-6 text-white sm:p-8" aria-roledescription="carousel" aria-label="Customer reviews">
      <div className="flex items-start justify-between gap-4">
        <h2 className="font-display text-[28px] font-bold leading-tight sm:text-[32px]">What Our Customers Say</h2>
        <Quote className="size-9 shrink-0 text-brand" aria-hidden />
      </div>

      <div className="relative mt-6 flex-1" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={review.id}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.2 }}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${REVIEWS.length}`}
          >
            <RatingStars value={review.rating} size="md" />
            <h3 className="mt-3 text-lg font-semibold">{review.title}</h3>
            <blockquote className="mt-2 text-[15px] leading-relaxed text-white/75">“{review.text}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-white/50" aria-hidden>
                <UserRound className="size-5" />
              </span>
              <span>
                <span className="block font-semibold">
                  {review.name} <span className="font-normal text-white/50">· {review.location}</span>
                </span>
                {review.verified && (
                  <span className="mt-0.5 flex items-center gap-1 text-[13px] text-brand">
                    <BadgeCheck className="size-3.5" aria-hidden /> Verified Buyer
                  </span>
                )}
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-7 flex items-center justify-between">
        <div className="flex gap-1.5">
          {REVIEWS.map((r, i) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show review ${i + 1}`}
              aria-current={i === index}
              className={cn("h-1.5 rounded-full transition-all", i === index ? "w-6 bg-brand" : "w-1.5 bg-white/25 hover:bg-white/50")}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="grid size-10 place-items-center rounded-full border border-white/20 hover:border-brand hover:text-brand">
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next review" className="grid size-10 place-items-center rounded-full border border-white/20 hover:border-brand hover:text-brand">
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
