import Link from "next/link";

import ContactSection from "@/components/ContactSection";
import ThreadDivider from "@/components/ThreadDivider";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

const PHONE_DISPLAY = "+234 818 894 9946";
const PHONE_LINK = "tel:+2348188949946";

const INSTAGRAM_HANDLE = "@sydneysydbraids";
const INSTAGRAM_URL =
  "https://instagram.com/sydneysydbraids";

export default function ContactPage() {
  const whatsappUrl = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Hi Syd, I'd like to book you for my next hairstyle."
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
            Contact Syd
          </div>

          <h1 className="mt-3 max-w-3xl font-display text-[44px] font-semibold leading-[0.96] text-ink sm:text-5xl md:text-6xl lg:text-7xl">
            Let&apos;s create
            <br />
            your next look.
          </h1>

          <p className="mt-5 max-w-xl text-[13.5px] leading-6 text-soft md:text-base md:leading-7">
            Reach Syd directly to discuss your style, preferred date,
            location and anything else needed before your appointment
            is confirmed.
          </p>
        </div>
      </section>

      {/* ================================================= */}
      {/* EXISTING CONTACT EXPERIENCE                       */}
      {/* ================================================= */}

      <ContactSection />

      {/* ================================================= */}
      {/* EASY WAYS TO REACH SYD                             */}
      {/* ================================================= */}

      <section className="relative overflow-hidden bg-[#F8F4EE]">
        {/* LARGE DARK CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -left-[220px]
            top-[60px]
            h-[460px]
            w-[460px]
            rounded-full
            border
            border-ink/[0.06]

            sm:h-[560px]
            sm:w-[560px]

            md:-left-[260px]
            md:h-[760px]
            md:w-[760px]
          "
        />

        {/* MEDIUM DARK CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -right-[120px]
            top-[180px]
            h-[260px]
            w-[260px]
            rounded-full
            border
            border-ink/[0.08]

            md:-right-[140px]
            md:h-[380px]
            md:w-[380px]
          "
        />

        {/* SMALL WINE CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            bottom-[90px]
            left-[15%]
            h-[85px]
            w-[85px]
            rounded-full
            border
            border-wine/[0.12]

            md:h-[130px]
            md:w-[130px]
          "
        />

        {/* FADED SOLID CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            right-[18%]
            top-[48%]
            h-[60px]
            w-[60px]
            rounded-full
            bg-ink/[0.035]

            md:h-[90px]
            md:w-[90px]
          "
        />

        {/* VERY LARGE FAINT CENTER CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            left-1/2
            top-1/2
            h-[700px]
            w-[700px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            border
            border-ink/[0.025]

            md:h-[1050px]
            md:w-[1050px]
          "
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28 lg:px-10 lg:py-32">
          {/* HEADER */}

          <div className="mx-auto max-w-3xl text-center">
            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-wine">
              Reach Syd your way
            </div>

            <h2 className="mx-auto mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.02] text-ink sm:text-5xl md:text-6xl">
              Simple, direct,
              <br />
              personal.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-soft md:text-base md:leading-7">
              No complicated forms. Choose the contact method that works
              best for you and speak directly with Syd.
            </p>
          </div>

          {/* CONTACT METHOD CARDS */}

          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-4 md:mt-16 md:grid-cols-3">
            {/* WHATSAPP */}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="
                group
                rounded-[28px]
                border
                border-ink/10
                bg-[#FFFDF9]
                p-7
                transition
                duration-300
                hover:-translate-y-1
                hover:shadow-[0_20px_50px_rgba(28,20,16,0.08)]
              "
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-wine/20 text-wine">
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20.5 11.7a8.3 8.3 0 0 1-12.3 7.2L4 20l1.1-4A8.3 8.3 0 1 1 20.5 11.7Z" />
                  <path d="M9 8.3c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.3 0 .5-.2.7l-.6.7c-.2.2-.1.4 0 .6.7 1.2 1.7 2.1 2.9 2.7.2.1.4.1.6-.1l.8-1c.2-.2.4-.3.7-.2l1.8.8c.3.1.4.3.4.5 0 .5-.2 1.4-.8 1.9-.6.6-1.5.9-2.5.7-1.1-.2-2.6-.7-4.2-2.1-1.3-1.1-2.2-2.5-2.7-3.6-.5-1.1-.6-2.1-.3-2.8.2-.3.4-.5.6-.5Z" />
                </svg>
              </div>

              <div className="mt-6 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
                WhatsApp
              </div>

              <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                Book or ask directly.
              </h3>

              <p className="mt-3 text-[13px] leading-6 text-soft">
                The quickest way to discuss a style, send inspiration and
                confirm availability.
              </p>

              <div className="mt-6 font-mono text-[9px] font-bold uppercase tracking-wide text-ink/55 transition group-hover:text-wine">
                Message Syd →
              </div>
            </a>

            {/* INSTAGRAM */}

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="
                group
                rounded-[28px]
                border
                border-ink/10
                bg-[#FFFDF9]
                p-7
                transition
                duration-300
                hover:-translate-y-1
                hover:shadow-[0_20px_50px_rgba(28,20,16,0.08)]
              "
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-wine/20 text-wine">
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="0.8"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </div>

              <div className="mt-6 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
                Instagram
              </div>

              <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                Follow the latest work.
              </h3>

              <p className="mt-3 text-[13px] leading-6 text-soft">
                See recent looks, updates and new work directly from
                Syd&apos;s social page.
              </p>

              <div className="mt-6 font-mono text-[9px] font-bold uppercase tracking-wide text-ink/55 transition group-hover:text-wine">
                {INSTAGRAM_HANDLE} →
              </div>
            </a>

            {/* PHONE */}

            <a
              href={PHONE_LINK}
              className="
                group
                rounded-[28px]
                border
                border-ink/10
                bg-[#FFFDF9]
                p-7
                transition
                duration-300
                hover:-translate-y-1
                hover:shadow-[0_20px_50px_rgba(28,20,16,0.08)]
              "
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-wine/20 text-wine">
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1Z" />
                </svg>
              </div>

              <div className="mt-6 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
                Call
              </div>

              <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                Prefer a conversation?
              </h3>

              <p className="mt-3 text-[13px] leading-6 text-soft">
                Call Syd directly when you need to discuss your appointment
                or service in more detail.
              </p>

              <div className="mt-6 font-mono text-[9px] font-bold uppercase tracking-wide text-ink/55 transition group-hover:text-wine">
                {PHONE_DISPLAY} →
              </div>
            </a>
          </div>

          {/* LOCATION INFO */}

          <div className="mx-auto mt-20 grid max-w-4xl gap-10 border-t border-ink/10 pt-10 sm:grid-cols-2 md:mt-24">
            <div>
              <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
                Based in
              </div>

              <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                Makurdi, Benue State.
              </h3>

              <p className="mt-3 max-w-sm text-[13px] leading-6 text-soft">
                Syd currently serves clients in Makurdi and coordinates
                appointments directly once availability is confirmed.
              </p>
            </div>

            <div>
              <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
                Home service
              </div>

              <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                Syd can come to you.
              </h3>

              <p className="mt-3 max-w-sm text-[13px] leading-6 text-soft">
                Home service is available within Makurdi. Requests outside
                the city can be discussed directly with Syd.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* DARK CLOSING CTA                                  */}
      {/* ================================================= */}

      <section className="relative overflow-hidden bg-ink text-white">
        {/* LARGE WHITE CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -right-[220px]
            -top-[220px]
            h-[540px]
            w-[540px]
            rounded-full
            border
            border-white/[0.06]

            md:h-[800px]
            md:w-[800px]
          "
        />

        {/* LEFT CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -left-[120px]
            bottom-[-170px]
            h-[330px]
            w-[330px]
            rounded-full
            border
            border-white/[0.08]
          "
        />

        {/* SMALL SOLID CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            right-[18%]
            bottom-[55px]
            h-[70px]
            w-[70px]
            rounded-full
            bg-white/[0.035]
          "
        />

        {/* CENTRAL FAINT CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            left-1/2
            top-1/2
            h-[650px]
            w-[650px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            border
            border-white/[0.025]

            md:h-[950px]
            md:w-[950px]
          "
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 text-center md:px-8 md:py-28 lg:px-10 lg:py-32">
          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
            Ready when you are
          </div>

          <h2 className="mx-auto mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.02] text-white sm:text-5xl md:text-6xl">
            Your next look
            <br />
            starts with a message.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-6 text-white/60 md:text-base md:leading-7">
            Tell Syd what you have in mind and start planning your next
            appointment directly.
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