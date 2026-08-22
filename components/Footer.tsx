const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

const INSTAGRAM_URL =
  "https://instagram.com/sydneysydbraids";

const PHONE_LINK = "tel:+2348188949946";

export default function Footer() {
  const whatsappUrl = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Hi Syd, I'd like to make an enquiry."
      )}`
    : "#";

  return (
    <footer className="bg-ink text-canvas">

      {/* MAIN FOOTER */}

      <div className="mx-auto max-w-7xl px-5 pb-8 pt-12 md:px-8 md:pb-10 md:pt-14 lg:px-10">

        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">

          {/* BRAND */}

          <div>
            <div className="font-display text-[28px] font-semibold tracking-tight md:text-[32px]">
              Syd Braids
            </div>

            <p className="mt-2 max-w-[300px] text-[12.5px] leading-5 text-white/55">
              Sleek, lasting looks created with care,
              precision and attention to detail.
            </p>

            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-[#D8B07A]">
              Makurdi · Benue State
            </p>
          </div>

          {/* RIGHT SIDE */}

          <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:gap-12">

            {/* QUICK LINKS */}

            <nav className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-white/60">
              <a
                href="/portfolio"
                className="transition hover:text-white"
              >
                Styles
              </a>

              <a
                href="/shop"
                className="transition hover:text-white"
              >
                Shop
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white"
              >
                Book Syd
              </a>
            </nav>

            {/* SOCIAL ICONS */}

            <div className="flex items-center gap-2">

              {/* INSTAGRAM */}

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Syd Braids on Instagram"
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/15
                  text-white/70
                  transition
                  duration-300
                  hover:border-white/40
                  hover:bg-white
                  hover:text-ink
                "
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                  />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="0.8"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>

              {/* WHATSAPP */}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Contact Syd Braids on WhatsApp"
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/15
                  text-white/70
                  transition
                  duration-300
                  hover:border-white/40
                  hover:bg-white
                  hover:text-ink
                "
              >
                <svg
                  viewBox="0 0 24 24"
                  width="17"
                  height="17"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20.5 11.7a8.3 8.3 0 0 1-12.3 7.2L4 20l1.1-4A8.3 8.3 0 1 1 20.5 11.7Z" />
                  <path d="M9 8.3c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.3 0 .5-.2.7l-.6.7c-.2.2-.1.4 0 .6.7 1.2 1.7 2.1 2.9 2.7.2.1.4.1.6-.1l.8-1c.2-.2.4-.3.7-.2l1.8.8c.3.1.4.3.4.5 0 .5-.2 1.4-.8 1.9-.6.6-1.5.9-2.5.7-1.1-.2-2.6-.7-4.2-2.1-1.3-1.1-2.2-2.5-2.7-3.6-.5-1.1-.6-2.1-.3-2.8.2-.3.4-.5.6-.5Z" />
                </svg>
              </a>

              {/* PHONE */}

              <a
                href={PHONE_LINK}
                aria-label="Call Syd Braids"
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/15
                  text-white/70
                  transition
                  duration-300
                  hover:border-white/40
                  hover:bg-white
                  hover:text-ink
                "
              >
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1Z" />
                </svg>
              </a>

            </div>
          </div>
        </div>

        {/* BOTTOM */}

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-5 text-[10px] text-white/35 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {new Date().getFullYear()} Syd Braids. All rights reserved.
          </p>

          <p>
            Payments handled directly with Syd.
          </p>

        </div>
      </div>
    </footer>
  );
}