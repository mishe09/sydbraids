// import { createClient } from "@/lib/supabase/server";
// import ShopGrid from "@/components/ShopGrid";
// import ThreadDivider from "@/components/ThreadDivider";
// import type { ProductWithMedia } from "@/types/database";

// export const revalidate = 60; // re-fetch product/stock data every minute

// export default async function ShopPage() {
//   const supabase = createClient();

//   const { data: products, error } = await supabase
//     .from("products")
//     .select("*, product_media(*)")
//     .eq("is_active", true)
//     .order("is_featured", { ascending: false })
//     .order("created_at", { ascending: false });

//   if (error) {
//     console.error("ShopPage: failed to load products", error);
//   }

//   return (
//     <div className="max-w-7xl mx-auto">
//       <ThreadDivider />
//       <div className="px-5 md:px-8 lg:px-10 pt-6 pb-1">
//         <div className="eyebrow">Shop</div>
//         <h1 className="font-display font-semibold text-[26px] md:text-4xl mt-1.5">Extensions</h1>
//         <p className="text-[13.5px] md:text-base text-soft mt-2 max-w-lg">
//           Find the hair for your next look — and let Syd braid it for you too.
//         </p>
//       </div>

//       <div className="pt-5">
//         <ShopGrid products={(products as ProductWithMedia[]) ?? []} />
//       </div>

//       <footer className="text-center text-[10.5px] text-soft px-5 pt-6 pb-4">
//         Prices in Nigerian Naira (₦) · Braiding services are quoted separately by Syd
//       </footer>
//     </div>
//   );
// }


import Link from "next/link";

import { createClient } from "@/lib/supabase/server";

import ShopGrid from "@/components/ShopGrid";
import ThreadDivider from "@/components/ThreadDivider";

import type { ProductWithMedia } from "@/types/database";

export const revalidate = 60;

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

export default async function ShopPage() {
  const supabase = createClient();

  const { data: products, error } = await supabase
    .from("products")
    .select(`
      *,
      product_media(*)
    `)
    .eq("is_active", true)
    .order("is_featured", {
      ascending: false,
    })
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    console.error(
      "ShopPage: failed to load products",
      error
    );
  }

  const shopProducts =
    (products as ProductWithMedia[]) ?? [];

  const whatsappUrl = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Hi Syd, I was looking through the shop and I'd like to ask about an extension."
      )}`
    : "#";

  return (
    <main>

      {/* ========================================= */}
      {/* SHOP INTRO                                */}
      {/* ========================================= */}

      <section className="mx-auto max-w-7xl px-5 pb-10 pt-10 md:px-8 md:pb-14 md:pt-16 lg:px-10 lg:pt-20">
        <ThreadDivider />

        <div className="mt-8 max-w-3xl md:mt-12">

          <div className="eyebrow text-wine">
            Syd Braids Shop
          </div>

          <h1 className="mt-3 max-w-2xl font-display text-[44px] font-semibold leading-[0.96] text-ink sm:text-5xl md:text-6xl lg:text-7xl">
            Hair for
            <br />
            the look.
          </h1>

          <p className="mt-5 max-w-xl text-[13.5px] leading-6 text-soft md:text-base md:leading-7">
            Shop extensions selected for the styles Syd creates.
            Choose your preferred colour, check availability, and
            arrange pickup or delivery within Makurdi.
          </p>

          {/* QUICK INFO */}

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink/45">
            <span>Prices in NGN</span>
            <span>Pickup available</span>
            <span>Delivery in Makurdi</span>
          </div>

        </div>
      </section>

      {/* ========================================= */}
      {/* PRODUCT GRID                              */}
      {/* ========================================= */}

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-24 lg:px-10">
        <ShopGrid products={shopProducts} />
      </section>

      {/* ========================================= */}
      {/* DARK SHOP CLOSING SECTION                 */}
      {/* ========================================= */}

      <section className="relative overflow-hidden bg-ink text-canvas">

        {/* LARGE FADED CIRCLE — TOP LEFT */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -left-[180px]
            -top-[170px]
            h-[430px]
            w-[430px]
            rounded-full
            border
            border-white/[0.08]

            sm:h-[520px]
            sm:w-[520px]

            md:-left-[220px]
            md:-top-[210px]
            md:h-[650px]
            md:w-[650px]
          "
        />

        {/* MEDIUM FADED CIRCLE — RIGHT */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -right-[120px]
            top-[70px]
            h-[280px]
            w-[280px]
            rounded-full
            border
            border-white/[0.07]

            md:-right-[130px]
            md:top-[50px]
            md:h-[390px]
            md:w-[390px]
          "
        />

        {/* SMALL FADED CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            left-[12%]
            bottom-[40px]
            h-[90px]
            w-[90px]
            rounded-full
            border
            border-white/[0.10]

            md:left-[18%]
            md:bottom-[65px]
            md:h-[130px]
            md:w-[130px]
          "
        />

        {/* SMALLER SOLID FADE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            right-[18%]
            bottom-[55px]
            h-[55px]
            w-[55px]
            rounded-full
            bg-white/[0.04]

            md:right-[25%]
            md:h-[75px]
            md:w-[75px]
          "
        />

        {/* VERY LARGE FAINT CIRCLE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            left-1/2
            top-1/2
            h-[620px]
            w-[620px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            border
            border-white/[0.025]

            md:h-[900px]
            md:w-[900px]
          "
        />

        {/* ======================================= */}
        {/* CONTENT                                 */}
        {/* ======================================= */}

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 text-center md:px-8 md:py-28 lg:px-10 lg:py-32">

          <div className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
            Need help choosing?
          </div>

          <h2 className="mx-auto mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.02] text-white sm:text-5xl md:text-6xl">
            Not sure which extension
            <br className="hidden sm:block" />
            {" "}fits your next look?
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-6 text-white/60 md:text-base md:leading-7">
            Send Syd the style you have in mind and ask about the
            available hair, colour or quantity before placing your
            order.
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
              Ask Syd →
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

          {/* SMALL NOTE */}

          <div className="mx-auto mt-10 max-w-lg border-t border-white/10 pt-5">
            <p className="font-mono text-[8.5px] uppercase tracking-[0.17em] text-white/35">
              Payments are arranged directly with Syd after order confirmation.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}