// import Link from "next/link";

// import { createClient } from "@/lib/supabase/server";

// import PortfolioGallery from "@/components/PortfolioGallery";
// import ContactSection from "@/components/ContactSection";
// import ReviewsSection from "@/components/ReviewsSection";
// import HomepageShopSection from "@/components/HomepageShopSection";
// import ThreadDivider from "@/components/ThreadDivider";
// import Footer from "@/components/Footer";

// import type { PortfolioItem } from "@/components/PortfolioGallery";

// const WHATSAPP_NUMBER =
//   process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

// const BUSINESS_ID =
//   process.env.NEXT_PUBLIC_BUSINESS_ID!;

// export const revalidate = 60;

// /* ================================================= */
// /* LOAD PORTFOLIO ITEMS                              */
// /* ================================================= */

// async function getPortfolioItems(): Promise<PortfolioItem[]> {
//   try {
//     const supabase = createClient();

//     const { data, error } = await supabase
//       .from("portfolio_items")
//       .select(`
//         id,
//         title,
//         slug,
//         description,
//         cover_image_url,
//         sort_order,
//         service:services (
//           id,
//           name,
//           slug,
//           category
//         )
//       `)
//       .eq("business_id", BUSINESS_ID)
//       .eq("is_active", true)
//       .order("sort_order", {
//         ascending: true,
//       })
//       .limit(6);

//     if (error) {
//       console.warn(
//         "Homepage: could not load portfolio items",
//         error.message
//       );

//       return [];
//     }

//     return (data ?? []) as unknown as PortfolioItem[];
//   } catch (error) {
//     console.warn(
//       "Homepage: unexpected portfolio error",
//       error
//     );

//     return [];
//   }
// }

// /* ================================================= */
// /* HOMEPAGE                                          */
// /* ================================================= */

// export default async function HomePage() {
//   const portfolioItems = await getPortfolioItems();

//   return (
//     <div>

//       {/* ================================================= */}
//       {/* HERO                                              */}
//       {/* ================================================= */}

//       <section className="relative min-h-[100svh] w-full overflow-hidden bg-black">

//         {/* Background video */}

//         <video
//           autoPlay
//           muted
//           loop
//           playsInline
//           preload="auto"
//           className="absolute inset-0 h-full w-full object-cover"
//         >
//           <source
//             src="/videos/syd-hero.mp4"
//             type="video/mp4"
//           />
//         </video>

//         {/* Left readability gradient */}

//         <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

//         {/* Bottom mobile readability gradient */}

//         <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

//         {/* Hero content */}

//         <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl items-center px-5 py-24 md:px-8 lg:px-10">

//           <div className="max-w-xl text-white">

//             <div className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#E8D9C0]">
//               Makurdi · By appointment
//             </div>

//             <h1 className="font-display text-[42px] font-semibold leading-[0.98] sm:text-5xl md:text-6xl lg:text-7xl">
//               Sleek, lasting looks crafted by Syd.
//             </h1>

//             <p className="mt-5 max-w-md text-sm leading-6 text-white/80 sm:text-base">
//               Modern African braiding shaped with care,
//               precision and detail. Explore Syd&apos;s
//               work and find the look that feels like you.
//             </p>

//             <div className="mt-7 flex flex-wrap gap-3">

//               <Link
//                 href="/portfolio"
//                 className="inline-flex items-center bg-[#F5EDE3] px-5 py-3 font-mono text-[11.5px] font-bold uppercase tracking-wide text-[#1A1512] transition hover:bg-white"
//               >
//                 Explore Styles →
//               </Link>

//               <a
//                 href={
//                   WHATSAPP_NUMBER
//                     ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
//                         "Hi Syd, I'd like to book an appointment."
//                       )}`
//                     : "#"
//                 }
//                 className="inline-flex items-center border border-white/70 bg-black/20 px-5 py-3 font-mono text-[11.5px] font-bold uppercase tracking-wide text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
//               >
//                 Book with Syd
//               </a>

//             </div>

//             <p className="mt-4 text-[11px] text-white/65">
//               Home service available within Makurdi.
//             </p>

//           </div>
//         </div>
//       </section>

//       {/* ================================================= */}
//       {/* DIVIDER                                           */}
//       {/* ================================================= */}

//       <div className="mx-auto max-w-7xl">
//         <ThreadDivider />
//       </div>

//       {/* ================================================= */}
//       {/* SELECTED WORK                                     */}
//       {/* ================================================= */}

//       <section className="mx-auto max-w-7xl px-5 pb-20 pt-12 md:px-8 md:pb-24 md:pt-16 lg:px-10">

//         <div className="mb-8 max-w-2xl md:mb-12">

//           <div className="eyebrow text-wine">
//             Selected work
//           </div>

//           <h2 className="mt-2 font-display text-4xl font-semibold leading-[1] sm:text-5xl md:text-6xl">
//             Made by Syd.
//           </h2>

//           <p className="mt-4 max-w-lg text-sm leading-6 text-soft md:text-base">
//             Real styles. Real finishes. Explore some of
//             Syd&apos;s latest work and find inspiration
//             for your next look.
//           </p>

//         </div>

//         <PortfolioGallery
//           items={portfolioItems}
//         />

//          {/* ================================================= */}
//       {/* HOW IT WORKS                                      */}
//       {/* ================================================= */}


        
//       <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 pb-14 pt-16 md:grid-cols-3 md:px-8 lg:px-10">

//         <div>

//           <div className="font-mono text-[11px] font-bold text-wine">
//             01
//           </div>

//           <h3 className="mt-2 font-display text-xl font-semibold">
//             Find your look.
//           </h3>

//           <p className="mt-2 text-[13px] leading-relaxed text-soft">
//             Explore Syd&apos;s portfolio and choose the
//             style or inspiration that feels right for you.
//           </p>

//         </div>

//         <div>

//           <div className="font-mono text-[11px] font-bold text-wine">
//             02
//           </div>

//           <h3 className="mt-2 font-display text-xl font-semibold">
//             Request your appointment.
//           </h3>

//           <p className="mt-2 text-[13px] leading-relaxed text-soft">
//             Send Syd your preferred date and details.
//             Availability and pricing are confirmed directly
//             with you.
//           </p>

//         </div>

//         <div>

//           <div className="font-mono text-[11px] font-bold text-wine">
//             03
//           </div>

//           <h3 className="mt-2 font-display text-xl font-semibold">
//             Need the hair too?
//           </h3>

//           <p className="mt-2 text-[13px] leading-relaxed text-soft">
//             Shop available extensions separately, with
//             pickup or delivery available within Makurdi.
//           </p>

//         </div>

//       </section>



//       </section>

//       {/* ================================================= */}
//       {/* SHOP                                              */}
//       {/* ================================================= */}

//       <div className="mx-auto max-w-7xl">
//         <HomepageShopSection />
//       </div>

//        <div className="mx-auto max-w-7xl">
//        <ReviewsSection />
//       </div>

//       {/* ================================================= */}
//       {/* FINAL CTA                                         */}
//       {/* ================================================= */}

//       <section className="bg-ink text-white">

//         <div className="mx-auto max-w-7xl px-5 py-20 text-center md:px-8 md:py-24 lg:px-10">

//           <div className="eyebrow text-gold">
//             Ready when you are
//           </div>

//           <h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl font-semibold leading-[1.02] sm:text-5xl md:text-6xl">
//             Found your next look?
//           </h2>

//           <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-white/65 md:text-base">
//             Share your preferred style with Syd and start
//             planning your appointment.
//           </p>

//           <a
//             href={
//               WHATSAPP_NUMBER
//                 ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
//                     "Hi Syd, I've been looking through your work and I'd like to book an appointment."
//                   )}`
//                 : "#"
//             }
//             className="mt-7 inline-flex bg-[#F5EDE3] px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wide text-[#1A1512]"
//           >
//             Book with Syd →
//           </a>

//         </div>

//       </section>

//       <div className="mx-auto max-w-7xl">
//        <ContactSection />
//       </div>

     
//     </div>
//   );
// }
import Link from "next/link";

import { createClient } from "@/lib/supabase/server";

import PortfolioGallery from "@/components/PortfolioGallery";
import ContactSection from "@/components/ContactSection";
import ReviewsSection from "@/components/ReviewsSection";
import HomepageShopSection from "@/components/HomepageShopSection";
import ThreadDivider from "@/components/ThreadDivider";
import Footer from "@/components/Footer";

import type { PortfolioItem } from "@/components/PortfolioGallery";

const BUSINESS_ID =
  process.env.NEXT_PUBLIC_BUSINESS_ID!;

export const revalidate = 60;

/* ================================================= */
/* LOAD PORTFOLIO ITEMS                              */
/* ================================================= */

async function getPortfolioItems(): Promise<PortfolioItem[]> {
  try {
    const supabase = createClient();

    const { data, error } = await supabase
      .from("portfolio_items")
      .select(`
        id,
        title,
        slug,
        description,
        cover_image_url,
        sort_order,
        service:services (
          id,
          name,
          slug,
          category
        )
      `)
      .eq("business_id", BUSINESS_ID)
      .eq("is_active", true)
      .order("sort_order", {
        ascending: true,
      })
      .limit(6);

    if (error) {
      console.warn(
        "Homepage: could not load portfolio items",
        error.message
      );

      return [];
    }

    return (data ?? []) as unknown as PortfolioItem[];
  } catch (error) {
    console.warn(
      "Homepage: unexpected portfolio error",
      error
    );

    return [];
  }
}

/* ================================================= */
/* HOMEPAGE                                          */
/* ================================================= */

export default async function HomePage() {
  const portfolioItems = await getPortfolioItems();

  return (
    <div>
      {/* ================================================= */}
      {/* HERO                                              */}
      {/* ================================================= */}

      <section className="relative min-h-[100svh] w-full overflow-hidden bg-black">
        {/* Background video */}

        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source
            src="/videos/syd-hero.mp4"
            type="video/mp4"
          />
        </video>

        {/* Left readability gradient */}

        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

        {/* Bottom mobile readability gradient */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

        {/* Hero content */}

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl items-center px-5 py-24 md:px-8 lg:px-10">
          <div className="max-w-xl text-white">
            <div className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#E8D9C0]">
              Makurdi · By appointment
            </div>

            <h1 className="font-display text-[42px] font-semibold leading-[0.98] sm:text-5xl md:text-6xl lg:text-7xl">
              Sleek, lasting looks crafted by Syd.
            </h1>

            <p className="mt-5 max-w-md text-sm leading-6 text-white/80 sm:text-base">
              Modern African braiding shaped with care,
              precision and detail. Explore Syd&apos;s
              work and find the look that feels like you.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/portfolio"
                className="inline-flex items-center bg-[#F5EDE3] px-5 py-3 font-mono text-[11.5px] font-bold uppercase tracking-wide text-[#1A1512] transition hover:bg-white"
              >
                Explore Styles →
              </Link>

              <Link
                href="/book"
                className="inline-flex items-center border border-white/70 bg-black/20 px-5 py-3 font-mono text-[11.5px] font-bold uppercase tracking-wide text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
              >
                Book with Syd
              </Link>
            </div>

            <p className="mt-4 text-[11px] text-white/65">
              Home service available within Makurdi.
            </p>
          </div>
        </div>
      </section>

      {/* ================================================= */}
      {/* DIVIDER                                           */}
      {/* ================================================= */}

      <div className="mx-auto max-w-7xl">
        <ThreadDivider />
      </div>

      {/* ================================================= */}
      {/* SELECTED WORK                                     */}
      {/* ================================================= */}

      <section className="mx-auto max-w-7xl px-5 pb-20 pt-12 md:px-8 md:pb-24 md:pt-16 lg:px-10">
        <div className="mb-8 max-w-2xl md:mb-12">
          <div className="eyebrow text-wine">
            Selected work
          </div>

          <h2 className="mt-2 font-display text-4xl font-semibold leading-[1] sm:text-5xl md:text-6xl">
            Made by Syd.
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-6 text-soft md:text-base">
            Real styles. Real finishes. Explore some of
            Syd&apos;s latest work and find inspiration
            for your next look.
          </p>
        </div>

        <PortfolioGallery
          items={portfolioItems}
        />

        {/* ================================================= */}
        {/* HOW IT WORKS                                      */}
        {/* ================================================= */}

        <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 pb-14 pt-16 md:grid-cols-3 md:px-8 lg:px-10">
          <div>
            <div className="font-mono text-[11px] font-bold text-wine">
              01
            </div>

            <h3 className="mt-2 font-display text-xl font-semibold">
              Find your look.
            </h3>

            <p className="mt-2 text-[13px] leading-relaxed text-soft">
              Explore Syd&apos;s portfolio and choose the
              style or inspiration that feels right for you.
            </p>
          </div>

          <div>
            <div className="font-mono text-[11px] font-bold text-wine">
              02
            </div>

            <h3 className="mt-2 font-display text-xl font-semibold">
              Request your appointment.
            </h3>

            <p className="mt-2 text-[13px] leading-relaxed text-soft">
              Send Syd your preferred date and details.
              Availability and pricing are confirmed directly
              with you.
            </p>
          </div>

          <div>
            <div className="font-mono text-[11px] font-bold text-wine">
              03
            </div>

            <h3 className="mt-2 font-display text-xl font-semibold">
              Need the hair too?
            </h3>

            <p className="mt-2 text-[13px] leading-relaxed text-soft">
              Shop available extensions separately, with
              pickup or delivery available within Makurdi.
            </p>
          </div>
        </section>
      </section>

      {/* ================================================= */}
      {/* SHOP                                              */}
      {/* ================================================= */}

      <div className="mx-auto max-w-7xl">
        <HomepageShopSection />
      </div>

      {/* ================================================= */}
      {/* REVIEWS                                           */}
      {/* ================================================= */}

      <div className="mx-auto max-w-7xl">
        <ReviewsSection />
      </div>

      {/* ================================================= */}
      {/* FINAL CTA                                         */}
      {/* ================================================= */}

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 text-center md:px-8 md:py-24 lg:px-10">
          <div className="eyebrow text-gold">
            Ready when you are
          </div>

          <h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl font-semibold leading-[1.02] sm:text-5xl md:text-6xl">
            Found your next look?
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-white/65 md:text-base">
            Share your preferred style with Syd and start
            planning your appointment.
          </p>

          <Link
            href="/book"
            className="mt-7 inline-flex bg-[#F5EDE3] px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wide text-[#1A1512] transition hover:bg-white"
          >
            Book with Syd →
          </Link>
        </div>
      </section>

      {/* ================================================= */}
      {/* CONTACT                                           */}
      {/* ================================================= */}

      <div className="mx-auto max-w-7xl">
        <ContactSection />
      </div>
    </div>
  );
}