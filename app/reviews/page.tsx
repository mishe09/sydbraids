import Link from "next/link";

import ReviewsSection from "@/components/ReviewsSection";
import ThreadDivider from "@/components/ThreadDivider";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

export default function ReviewsPage() {
  const whatsappUrl = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Hi Syd, I've seen what your clients say about your work and I'd like to book an appointment."
      )}`
    : "#";

  return (
    <main>

      {/* ================================================= */}
      {/* PAGE INTRO                                        */}
      {/* ================================================= */}

      <section className="mx-auto max-w-7xl px-5 pb-8 pt-10 md:px-8 md:pb-12 md:pt-16 lg:px-10 lg:pt-20">

        <ThreadDivider />

        <div className="mt-8 max-w-3xl md:mt-12">

          <div className="eyebrow text-wine">
            Client experiences
          </div>

          <h1 className="mt-3 max-w-3xl font-display text-[44px] font-semibold leading-[0.96] text-ink sm:text-5xl md:text-6xl lg:text-7xl">
            Loved for more
            <br />
            than the finish.
          </h1>

          <p className="mt-5 max-w-xl text-[13.5px] leading-6 text-soft md:text-base md:leading-7">
            Beautiful hair matters. But so does how you feel while
            it&apos;s being created. Discover what clients appreciate
            about sitting with Syd.
          </p>

        </div>

      </section>

      {/* ================================================= */}
      {/* SAME REVIEWS EXPERIENCE AS HOMEPAGE               */}
      {/* ================================================= */}

      <ReviewsSection />

      {/* ================================================= */}
      {/* WHY CLIENTS RETURN                                 */}
      {/* WHITE SECTION + DARK CIRCLE PATTERNS               */}
      {/* ================================================= */}

      <section className="relative overflow-hidden bg-[#F8F4EE]">

        {/* LARGE DARK OUTLINE CIRCLE — LEFT */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -left-[210px]
            top-[80px]
            h-[440px]
            w-[440px]
            rounded-full
            border
            border-ink/[0.06]

            sm:h-[560px]
            sm:w-[560px]

            md:-left-[260px]
            md:top-[40px]
            md:h-[720px]
            md:w-[720px]
          "
        />

        {/* MEDIUM DARK CIRCLE — RIGHT */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -right-[110px]
            top-[170px]
            h-[250px]
            w-[250px]
            rounded-full
            border
            border-ink/[0.08]

            md:-right-[130px]
            md:h-[360px]
            md:w-[360px]
          "
        />

        {/* SMALL SOLID FADED CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            left-[12%]
            top-[48%]
            h-[65px]
            w-[65px]
            rounded-full
            bg-ink/[0.035]

            md:left-[17%]
            md:h-[95px]
            md:w-[95px]
          "
        />

        {/* SMALL OUTLINE CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            bottom-[85px]
            right-[17%]
            h-[90px]
            w-[90px]
            rounded-full
            border
            border-wine/[0.10]

            md:h-[130px]
            md:w-[130px]
          "
        />

        {/* VERY LARGE FAINT CENTRAL CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            left-1/2
            top-1/2
            h-[680px]
            w-[680px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            border
            border-ink/[0.025]

            md:h-[1000px]
            md:w-[1000px]
          "
        />

        {/* =============================================== */}
        {/* CONTENT                                         */}
        {/* =============================================== */}

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28 lg:px-10 lg:py-32">

          {/* HEADER */}

          <div className="mx-auto max-w-3xl text-center">

            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-wine">
              The Syd experience
            </div>

            <h2 className="mx-auto mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.02] text-ink sm:text-5xl md:text-6xl">
              The little things
              <br />
              make the difference.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-soft md:text-base md:leading-7">
              Syd&apos;s work is about more than achieving a beautiful
              result. Every appointment is approached with care,
              consideration and attention to the details that make
              the experience comfortable.
            </p>

          </div>


          {/* ============================================= */}
          {/* EDITORIAL MESSAGE                             */}
          {/* ============================================= */}

          <div className="mx-auto mt-20 max-w-4xl text-center md:mt-28">

            <div className="font-display text-[58px] leading-[0.6] text-wine/15 md:text-[90px]">
              “
            </div>

            <p className="mx-auto mt-5 max-w-3xl font-display text-[30px] font-medium leading-[1.08] text-ink sm:text-4xl md:text-5xl">
              A beautiful result should never come at the expense
              of a thoughtful experience.
            </p>

            <div className="mx-auto mt-7 h-px w-16 bg-wine/30" />

            <p className="mt-5 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-soft">
              Care · Precision · Consideration
            </p>

          </div>

        </div>
      </section>

      {/* ================================================= */}
      {/* DARK CLOSING CTA                                  */}
      {/* ================================================= */}

      <section className="relative overflow-hidden bg-ink text-white">

        {/* LARGE CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -right-[230px]
            -top-[230px]
            h-[550px]
            w-[550px]
            rounded-full
            border
            border-white/[0.06]

            md:h-[800px]
            md:w-[800px]
          "
        />

        {/* SECOND CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -left-[130px]
            bottom-[-180px]
            h-[340px]
            w-[340px]
            rounded-full
            border
            border-white/[0.08]
          "
        />

        {/* TINY CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            right-[20%]
            bottom-[50px]
            h-[75px]
            w-[75px]
            rounded-full
            bg-white/[0.035]
          "
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 text-center md:px-8 md:py-28 lg:px-10 lg:py-32">

          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
            Your turn
          </div>

          <h2 className="mx-auto mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.02] text-white sm:text-5xl md:text-6xl">
            Ready for your own
            <br />
            Syd experience?
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-6 text-white/60 md:text-base md:leading-7">
            Find your style, speak directly with Syd and schedule
            an appointment that works for you.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="
                inline-flex
                items-center
                gap-2
                bg-canvas
                px-6
                py-3.5
                font-mono
                text-[10.5px]
                font-bold
                uppercase
                tracking-wide
                text-ink
                transition
                hover:bg-white
              "
            >
              Book Syd today →
            </a>

            <Link
              href="/portfolio"
              className="
                inline-flex
                items-center
                gap-2
                border
                border-white/30
                px-6
                py-3.5
                font-mono
                text-[10.5px]
                font-bold
                uppercase
                tracking-wide
                text-white
                transition
                hover:border-white
                hover:bg-white
                hover:text-ink
              "
            >
              Explore styles
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
}