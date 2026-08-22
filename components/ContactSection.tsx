// import Link from "next/link";
// import Image from "next/image";

// const WHATSAPP_NUMBER =
//   process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

// const PHONE_DISPLAY = "+234 818 894 9946";
// const PHONE_LINK = "tel:+2348188949946";

// const INSTAGRAM_HANDLE = "@sydneysydbraids";
// const INSTAGRAM_URL =
//   "https://instagram.com/sydneysydbraids";

// export default function ContactSection() {
//   const whatsappUrl = WHATSAPP_NUMBER
//     ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
//         "Hi Syd, I'd like to book you for my next hairstyle."
//       )}`
//     : "#";

//   return (
//     <section className="relative overflow-hidden text-white">
//       {/* ===================================== */}
//       {/* DECORATIVE BACKGROUND                 */}
//       {/* ===================================== */}

//       <div
//         aria-hidden="true"
//         className="
//           pointer-events-none
//           absolute
//           -left-[180px]
//           top-[80px]
//           h-[420px]
//           w-[420px]
//           rounded-full
//           border
//           border-white/[0.06]

//           md:h-[580px]
//           md:w-[580px]
//         "
//       />

//       <div
//         aria-hidden="true"
//         className="
//           pointer-events-none
//           absolute
//           -right-[220px]
//           bottom-[-160px]
//           h-[500px]
//           w-[500px]
//           rounded-full
//           border
//           border-white/[0.05]
//         "
//       />

//       {/* ===================================== */}
//       {/* MAIN CONTENT                          */}
//       {/* ===================================== */}

//       <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28 lg:px-10 lg:py-32">
//         <div className="grid items-center gap-14 md:grid-cols-2 md:gap-16 lg:gap-24">

//           {/* ================================= */}
//           {/* FLOATING HAIR TOOL IMAGE          */}
//           {/* ================================= */}

//           <div className="relative order-1 md:order-none">
//             {/* shadow layer */}

//             <div
//               aria-hidden="true"
//               className="
//                 absolute
//                 left-[10%]
//                 top-[9%]
//                 h-[88%]
//                 w-[84%]
//                 rotate-[4deg]
//                 rounded-[34px]
//                 bg-[#6E1630]
//                 opacity-35
//                 blur-[1px]
//               "
//             />

//             {/* secondary layer */}

//             <div
//               aria-hidden="true"
//               className="
//                 absolute
//                 left-[5%]
//                 top-[4%]
//                 h-[92%]
//                 w-[88%]
//                 -rotate-[3deg]
//                 rounded-[34px]
//                 border
//                 border-white/[0.08]
//                 bg-[#C99B6B]/20
//               "
//             />

//             {/* actual image */}

//             <div
//               className="
//                 relative
//                 z-10
//                 mx-auto
//                 w-[88%]
//                 max-w-[480px]
//                 rotate-[1.5deg]
//                 overflow-hidden
//                 rounded-[34px]
//                 border
//                 border-white/[0.12]
//                 bg-[#2A211C]
//                 shadow-[0_35px_90px_rgba(0,0,0,0.35)]
//                 transition
//                 duration-500
//                 hover:rotate-0
//                 hover:scale-[1.01]
//               "
//             >
//               <div className="relative aspect-[4/5]">
//                 <Image
//                   src="/images/b5.jpg"
//                   alt="Hair styling tools used by Syd Braids"
//                   fill
//                   sizes="(max-width: 768px) 88vw, 480px"
//                   className="object-cover"
//                 />

//                 {/* subtle image overlay */}

//                 <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

//                 <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
//                   <div className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#E8D9C0]">
//                     Syd Braids
//                   </div>

//                   <p className="mt-1 max-w-[260px] font-display text-xl font-semibold text-white md:text-2xl">
//                     Care in every detail.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* ================================= */}
//           {/* CONTACT CONTENT                   */}
//           {/* ================================= */}

//           <div className="order-2">
//             <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#D8B07A]">
//               Contact Syd
//             </div>

//             <h2 className="mt-3 max-w-xl font-display text-[44px] font-semibold leading-[0.98] text-white sm:text-5xl md:text-6xl lg:text-7xl">
//               Let&apos;s create
//               <br />
//               your next look.
//             </h2>

//             <p className="mt-6 max-w-lg text-[13.5px] leading-6 text-white/65 md:text-base md:leading-7">
//               Ready to book? Reach Syd directly to discuss your
//               preferred style, availability, location and everything
//               needed for your appointment.
//             </p>

//             {/* ================================= */}
//             {/* CONTACT DETAILS                   */}
//             {/* ================================= */}

//             <div className="mt-9 border-y border-white/10">
//               {/* WhatsApp */}

//               <a
//                 href={whatsappUrl}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="
//                   group
//                   flex
//                   items-center
//                   justify-between
//                   gap-5
//                   border-b
//                   border-white/10
//                   py-5
//                   transition
//                   hover:px-2
//                 "
//               >
//                 <div>
//                   <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#D8B07A]">
//                     WhatsApp
//                   </div>

//                   <div className="mt-1 text-sm font-medium text-white md:text-base">
//                     Message Syd directly
//                   </div>
//                 </div>

//                 <span className="text-xl text-white/60 transition group-hover:translate-x-1 group-hover:text-white">
//                   →
//                 </span>
//               </a>

//               {/* Instagram */}

//               <a
//                 href={INSTAGRAM_URL}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="
//                   group
//                   flex
//                   items-center
//                   justify-between
//                   gap-5
//                   border-b
//                   border-white/10
//                   py-5
//                   transition
//                   hover:px-2
//                 "
//               >
//                 <div>
//                   <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#D8B07A]">
//                     Instagram
//                   </div>

//                   <div className="mt-1 text-sm font-medium text-white md:text-base">
//                     {INSTAGRAM_HANDLE}
//                   </div>
//                 </div>

//                 <span className="text-xl text-white/60 transition group-hover:translate-x-1 group-hover:text-white">
//                   →
//                 </span>
//               </a>

//               {/* Phone */}

//               <a
//                 href={PHONE_LINK}
//                 className="
//                   group
//                   flex
//                   items-center
//                   justify-between
//                   gap-5
//                   py-5
//                   transition
//                   hover:px-2
//                 "
//               >
//                 <div>
//                   <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#D8B07A]">
//                     Call
//                   </div>

//                   <div className="mt-1 text-sm font-medium text-white md:text-base">
//                     {PHONE_DISPLAY}
//                   </div>
//                 </div>

//                 <span className="text-xl text-white/60 transition group-hover:translate-x-1 group-hover:text-white">
//                   →
//                 </span>
//               </a>
//             </div>

//             {/* ================================= */}
//             {/* LOCATION / SERVICE INFORMATION    */}
//             {/* ================================= */}

//             <div className="mt-8 grid gap-5 sm:grid-cols-2">
//               <div>
//                 <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#D8B07A]">
//                   Based in
//                 </div>

//                 <p className="mt-2 text-sm leading-6 text-white/70">
//                   Makurdi,
//                   <br />
//                   Benue State.
//                 </p>
//               </div>

//               <div>
//                 <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#D8B07A]">
//                   Home service
//                 </div>

//                 <p className="mt-2 text-sm leading-6 text-white/70">
//                   Available within Makurdi.
//                   Other locations can be discussed with Syd.
//                 </p>
//               </div>
//             </div>

//             {/* ================================= */}
//             {/* RESPONSE NOTE                     */}
//             {/* ================================= */}

//             <div className="mt-7 rounded-[18px] border border-white/10 bg-white/[0.04] p-4">
//               <p className="text-[12px] leading-5 text-white/60">
//                 Syd responds as soon as possible and confirms availability
//                 directly with you before your appointment is scheduled.
//               </p>
//             </div>

//             {/* ================================= */}
//             {/* PRIMARY CTA                       */}
//             {/* ================================= */}

//             <div className="mt-8">
//               <a
//                 href={whatsappUrl}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="
//                   inline-flex
//                   items-center
//                   gap-3
//                   bg-[#F4EFE8]
//                   px-6
//                   py-4
//                   font-mono
//                   text-[11px]
//                   font-bold
//                   uppercase
//                   tracking-[0.12em]
//                   text-[#1C1410]
//                   transition
//                   hover:bg-white
//                 "
//               >
//                 Book Syd today
//                 <span>→</span>
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ===================================== */}
//       {/* BOTTOM STRIP                          */}
//       {/* ===================================== */}

//       <div className="border-t border-white/10">
//         <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-center font-mono text-[9px] uppercase tracking-[0.17em] text-white/40 md:flex-row md:items-center md:justify-between md:px-8 md:text-left lg:px-10">
//           <span>Creating sleek, lasting looks.</span>
//           <span>Makurdi · Benue State · Nigeria</span>
//         </div>
//       </div>
//     </section>
//   );
// }


import Image from "next/image";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

const PHONE_DISPLAY = "+234 818 894 9946";
const PHONE_LINK = "tel:+2348188949946";

const INSTAGRAM_HANDLE = "@sydneysydbraids";
const INSTAGRAM_URL =
  "https://instagram.com/sydneysydbraids";

export default function ContactSection() {
  const whatsappUrl = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Hi Syd, I'd like to book you for my next hairstyle."
      )}`
    : "#";

  return (
    <section className="relative overflow-hidden text-ink">
      {/* ===================================== */}
      {/* MAIN CONTENT                          */}
      {/* ===================================== */}

      <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28 lg:px-10 lg:py-32">
        <div className="grid items-center gap-14 md:grid-cols-2 md:gap-16 lg:gap-24">

          {/* ================================= */}
          {/* FLOATING HAIR TOOL IMAGE          */}
          {/* ================================= */}

          <div className="relative order-1 md:order-none">

            {/* WINE SHADOW LAYER */}

            <div
              aria-hidden="true"
              className="
                absolute
                left-[10%]
                top-[9%]
                h-[88%]
                w-[84%]
                rotate-[4deg]
                rounded-[34px]
                bg-wine/25
              "
            />

            {/* WARM SECONDARY LAYER */}

            <div
              aria-hidden="true"
              className="
                absolute
                left-[5%]
                top-[4%]
                h-[92%]
                w-[88%]
                -rotate-[3deg]
                rounded-[34px]
                border
                border-[#C99B6B]/30
                bg-[#E8D9C0]/40
              "
            />

            {/* ACTUAL IMAGE */}

            <div
              className="
                relative
                z-10
                mx-auto
                w-[88%]
                max-w-[480px]
                rotate-[1.5deg]
                overflow-hidden
                rounded-[34px]
                border
                border-black/10
                bg-canvasDeep
                shadow-[0_35px_90px_rgba(28,20,16,0.18)]
                transition
                duration-500
                hover:rotate-0
                hover:scale-[1.01]
              "
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/b5.jpg"
                  alt="Hair styling tools used by Syd Braids"
                  fill
                  sizes="(max-width: 768px) 88vw, 480px"
                  className="object-cover"
                />

                {/* IMAGE OVERLAY */}

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* IMAGE CAPTION */}

                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                  <div className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#E8D9C0]">
                    Syd Braids
                  </div>

                  <p className="mt-1 max-w-[260px] font-display text-xl font-semibold text-white md:text-2xl">
                    Care in every detail.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ================================= */}
          {/* CONTACT CONTENT                   */}
          {/* ================================= */}

          <div className="order-2">

            {/* EYEBROW */}

            <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-wine">
              Contact Syd
            </div>

            {/* HEADING */}

            <h2 className="mt-3 max-w-xl font-display text-[44px] font-semibold leading-[0.98] text-ink sm:text-5xl md:text-6xl lg:text-7xl">
              Let&apos;s create
              <br />
              your next look.
            </h2>

            {/* DESCRIPTION */}

            <p className="mt-6 max-w-lg text-[13.5px] leading-6 text-soft md:text-base md:leading-7">
              Ready to book? Reach Syd directly to discuss your
              preferred style, availability, location and everything
              needed for your appointment.
            </p>

            {/* ================================= */}
            {/* CONTACT DETAILS                   */}
            {/* ================================= */}

            <div className="mt-9 border-y border-ink/10">

              {/* WHATSAPP */}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="
                  group
                  flex
                  items-center
                  justify-between
                  gap-5
                  border-b
                  border-ink/10
                  py-5
                  transition-all
                  duration-300
                  hover:px-2
                "
              >
                <div>
                  <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
                    WhatsApp
                  </div>

                  <div className="mt-1 text-sm font-semibold text-ink md:text-base">
                    Message Syd directly
                  </div>
                </div>

                <span className="text-xl text-wine transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              {/* INSTAGRAM */}

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="
                  group
                  flex
                  items-center
                  justify-between
                  gap-5
                  border-b
                  border-ink/10
                  py-5
                  transition-all
                  duration-300
                  hover:px-2
                "
              >
                <div>
                  <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
                    Instagram
                  </div>

                  <div className="mt-1 text-sm font-semibold text-ink md:text-base">
                    {INSTAGRAM_HANDLE}
                  </div>
                </div>

                <span className="text-xl text-wine transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              {/* PHONE */}

              <a
                href={PHONE_LINK}
                className="
                  group
                  flex
                  items-center
                  justify-between
                  gap-5
                  py-5
                  transition-all
                  duration-300
                  hover:px-2
                "
              >
                <div>
                  <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
                    Call
                  </div>

                  <div className="mt-1 text-sm font-semibold text-ink md:text-base">
                    {PHONE_DISPLAY}
                  </div>
                </div>

                <span className="text-xl text-wine transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>

            {/* ================================= */}
            {/* LOCATION + HOME SERVICE           */}
            {/* ================================= */}

            <div className="mt-8 grid gap-7 sm:grid-cols-2">

              <div>
                <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
                  Based in
                </div>

                <p className="mt-2 text-sm font-medium leading-6 text-ink/75">
                  Makurdi,
                  <br />
                  Benue State.
                </p>
              </div>

              <div>
                <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
                  Home service
                </div>

                <p className="mt-2 text-sm font-medium leading-6 text-ink/75">
                  Available within Makurdi.
                  Other locations can be discussed with Syd.
                </p>
              </div>
            </div>

            {/* ================================= */}
            {/* RESPONSE NOTE                     */}
            {/* ================================= */}

            <div className="mt-7 rounded-[18px] border border-wine/15 bg-wine/[0.035] p-4">
              <p className="text-[12px] leading-5 text-ink/65">
                Syd responds as soon as possible and confirms availability
                directly with you before your appointment is scheduled.
              </p>
            </div>

            {/* ================================= */}
            {/* PRIMARY CTA                       */}
            {/* ================================= */}

            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="
                  inline-flex
                  items-center
                  gap-3
                  bg-ink
                  px-6
                  py-4
                  font-mono
                  text-[11px]
                  font-bold
                  uppercase
                  tracking-[0.12em]
                  text-canvas
                  transition
                  duration-300
                  hover:bg-wine
                "
              >
                Book Syd today
                <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================== */}
      {/* BOTTOM STRIP                          */}
      {/* ===================================== */}

      <div className="border-t border-ink/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-center font-mono text-[9px] uppercase tracking-[0.17em] text-ink/45 md:flex-row md:items-center md:justify-between md:px-8 md:text-left lg:px-10">
          <span>Creating sleek, lasting looks.</span>
          <span>Makurdi · Benue State · Nigeria</span>
        </div>
      </div>
    </section>
  );
}