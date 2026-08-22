"use client";

import Image from "next/image";
import { useState } from "react";

const reviews = [
  {
    handle: "@_omokhose_",
    label: "Gentle experience",
    review:
      "What stood out most was how gentle the whole process felt. Syd has such soft hands and works carefully — I never felt like my scalp was being pulled.",
  },
  {
    handle: "@ella_ochema",
    label: "Attention to detail",
    review:
      "Syd pays attention to the smallest details. The parting, the finish and the way everything sits — you can tell she takes pride in getting it right.",
  },
  {
    handle: "@amazing_envonne",
    label: "Professional & considerate",
    review:
      "She was professional from start to finish and very considerate throughout. I felt comfortable, listened to and well taken care of.",
  },
  {
    handle: "@apevnguemo",
    label: "Punctual & precise",
    review:
      "She respects your time. Syd was punctual, organised and focused, and the final look came out neat and exactly how I wanted it.",
  },
];

export default function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeReview = reviews[activeIndex];

  function previousReview() {
    setActiveIndex((current) =>
      current === 0 ? reviews.length - 1 : current - 1
    );
  }

  function nextReview() {
    setActiveIndex((current) =>
      current === reviews.length - 1 ? 0 : current + 1
    );
  }

  return (
    <section className="relative overflow-hidden py-20 md:py-28 lg:py-32">
      {/* ================================================= */}
      {/* HEADING                                           */}
      {/* ================================================= */}

      <div className="relative z-20 mx-auto max-w-7xl px-5 text-center md:px-8 lg:px-10">
        <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-wine">
          Client love
        </div>

        <h2 className="mx-auto mt-3 max-w-3xl font-display text-[42px] font-semibold leading-[0.96] text-ink sm:text-5xl md:text-6xl lg:text-7xl">
          What it feels like
          <br />
          to sit with Syd.
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-[13.5px] leading-6 text-soft md:text-base">
          Thoughtful hands, careful details and a braiding experience designed
          to feel just as good as the finished look.
        </p>
      </div>

      {/* ================================================= */}
      {/* TESTIMONIAL COMPOSITION                           */}
      {/* ================================================= */}

      <div className="relative mx-auto mt-14 max-w-6xl px-5 md:mt-20 md:px-8 lg:px-10">
<div className="relative mx-auto min-h-[620px] max-w-[920px] sm:min-h-[600px] md:min-h-[610px]">

  {/* ============================================= */}
  {/* DECORATIVE BACK CARD — LEFT                  */}
  {/* ============================================= */}

  <div
    aria-hidden="true"
    className="
      absolute
      left-[5%]
      top-[55px]
      h-[360px]
      w-[72%]
      max-w-[570px]
      -rotate-[6deg]
      rounded-[28px]
      border
      border-black/[0.05]
      bg-[#D8BFA9]
      opacity-70

      sm:left-[7%]
      sm:top-[65px]

      md:left-[7%]
      md:top-[80px]
      md:h-[390px]
    "
  />

  {/* ============================================= */}
  {/* DECORATIVE BACK CARD — RIGHT                 */}
  {/* ============================================= */}

  <div
    aria-hidden="true"
    className="
      absolute
      right-[3%]
      top-[70px]
      h-[350px]
      w-[70%]
      max-w-[560px]
      rotate-[6deg]
      rounded-[28px]
      border
      border-black/[0.05]
      bg-[#E6D6C7]
      opacity-90

      sm:right-[5%]
      sm:top-[80px]

      md:right-[5%]
      md:top-[95px]
      md:h-[380px]
    "
  />

  {/* ============================================= */}
  {/* MAIN REVIEW CARD                              */}
  {/* ============================================= */}

  <div
    className="
      absolute
      left-1/2
      top-[75px]
      z-20
      w-[90%]
      max-w-[620px]
      -translate-x-1/2
      rounded-[28px]
      border
      border-black/[0.07]
      bg-[#FFFDF9]
      px-6
      pb-7
      pt-10
      shadow-[0_30px_80px_rgba(28,20,16,0.12)]

      sm:top-[85px]
      sm:w-[88%]
      sm:px-10
      sm:pb-9
      sm:pt-11

      md:top-[105px]
      md:px-14
      md:pb-11
      md:pt-12
    "
  >
    {/* CATEGORY */}

    <div className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-wine">
      {activeReview.label}
    </div>

    {/* QUOTE MARK */}

    <div className="mt-3 font-display text-[52px] leading-[0.55] text-wine/20 sm:text-[62px] md:text-[68px]">
      “
    </div>

    {/* REVIEW */}

    <blockquote className="mt-3 font-display text-[20px] font-medium leading-[1.25] text-ink sm:text-[25px] sm:leading-[1.22] md:text-[30px]">
      {activeReview.review}
    </blockquote>

    {/* REVIEWER */}

    <div className="mt-6 flex items-end justify-between gap-4 border-t border-black/10 pt-4 sm:mt-7 sm:pt-5">
      <div className="min-w-0">
        <div className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-soft sm:text-[10px]">
          Client
        </div>

        <div className="mt-1 break-all text-[13px] font-semibold text-ink sm:break-normal sm:text-sm">
          {activeReview.handle}
        </div>
      </div>

      <div className="shrink-0 font-mono text-[9px] font-bold text-wine sm:text-[10px]">
        {String(activeIndex + 1).padStart(2, "0")} /{" "}
        {String(reviews.length).padStart(2, "0")}
      </div>
    </div>
  </div>

  {/* ============================================= */}
  {/* SMALL DECORATIVE LABEL                        */}
  {/* ============================================= */}

  <div
    className="
      absolute
      -left-1
      top-[25px]
      z-30
      -rotate-[7deg]
      border
      border-black/10
      bg-wine
      px-3
      py-2.5
      text-canvas
      shadow-sm

      sm:left-[1%]
      sm:top-[35px]
      sm:px-4
      sm:py-3

      md:left-[3%]
      md:top-[55px]
    "
  >
    <div className="font-mono text-[7px] font-bold uppercase tracking-[0.18em] sm:text-[8px]">
      Syd Braids
    </div>

    <div className="mt-0.5 font-display text-base font-semibold sm:text-lg">
      Client notes
    </div>
  </div>

</div>
{/* ================================================= */}
{/* NAVIGATION                                        */}
{/* ================================================= */}

<div className="relative z-40 mx-auto -mt-16 flex max-w-[620px] items-center justify-between px-5 sm:-mt-10 sm:px-3 md:mt-5 md:px-2">
  <button
    type="button"
    onClick={previousReview}
    aria-label="Previous review"
    className="
      flex
      h-10
      w-10
      shrink-0
      items-center
      justify-center
      rounded-full
      border
      border-ink/20
      bg-transparent
      text-base
      text-ink
      transition
      hover:border-ink
      hover:bg-ink
      hover:text-canvas

      sm:h-11
      sm:w-11
      sm:text-lg
    "
  >
    ←
  </button>

  {/* dots */}

  <div className="flex items-center justify-center gap-2">
    {reviews.map((review, index) => (
      <button
        key={review.handle}
        type="button"
        onClick={() => setActiveIndex(index)}
        aria-label={`Show review from ${review.handle}`}
        className={`
          h-[5px]
          rounded-full
          transition-all
          duration-300
          ${
            index === activeIndex
              ? "w-7 bg-wine sm:w-8"
              : "w-[5px] bg-ink/25 hover:bg-ink/50"
          }
        `}
      />
    ))}
  </div>

  <button
    type="button"
    onClick={nextReview}
    aria-label="Next review"
    className="
      flex
      h-10
      w-10
      shrink-0
      items-center
      justify-center
      rounded-full
      border
      border-ink/20
      bg-transparent
      text-base
      text-ink
      transition
      hover:border-ink
      hover:bg-ink
      hover:text-canvas

      sm:h-11
      sm:w-11
      sm:text-lg
    "
  >
    →
  </button>
</div>

        {/* ================================================= */}
        {/* BOTTOM MESSAGE                                   */}
        {/* ================================================= */}

        <div className="mt-9 text-center">
          <div className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-soft">
            Gentle hands · Thoughtful details · Beautiful finishes
          </div>
        </div>
      </div>
    </section>
  );
}