// import { createClient } from "@/lib/supabase/server";
// import ThreadDivider from "@/components/ThreadDivider";

// export const revalidate = 60;

// interface PortfolioItem {
//   id: string;
//   title: string | null;
//   cover_image_path: string | null;
// }

// async function getPortfolioItems(): Promise<PortfolioItem[]> {
//   try {
//     const supabase = createClient();
//     const { data, error } = await supabase
//       .from("portfolio_items")
//       .select("id, title, cover_image_path")
//       .eq("is_published", true)
//       .order("created_at", { ascending: false });

//     if (error) {
//       // Table may not exist yet in this project, or column names differ —
//       // fail soft rather than crashing the page.
//       console.warn("Portfolio: could not load portfolio_items", error.message);
//       return [];
//     }
//     return (data as PortfolioItem[]) ?? [];
//   } catch {
//     return [];
//   }
// }

// export default async function PortfolioPage() {
//   const items = await getPortfolioItems();

//   return (
//     <div className="max-w-7xl mx-auto">
//       <ThreadDivider />
//       <div className="px-5 md:px-8 lg:px-10 pt-6 pb-1">
//         <div className="eyebrow">Portfolio</div>
//         <h1 className="font-display font-semibold text-[26px] md:text-4xl mt-1.5">Recent finishes</h1>
//         <p className="text-[13.5px] md:text-base text-soft mt-2 max-w-lg">
//           Every look Syd installs, including the hair used.
//         </p>
//       </div>

//       {items.length === 0 ? (
//         <div className="px-5 md:px-8 lg:px-10 py-16 text-center text-soft text-sm">
//           No published looks yet — this page will fill in as Syd adds portfolio items in the admin.
//         </div>
//       ) : (
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 px-5 md:px-8 lg:px-10 py-6">
//           {items.map((item) => (
//             <div key={item.id} className="relative aspect-[3/4] overflow-hidden bg-canvasDeep">
//               {item.cover_image_path && (
//                 // eslint-disable-next-line @next/next/no-img-element
//                 <img
//                   src={item.cover_image_path}
//                   alt={item.title ?? ""}
//                   className="w-full h-full object-cover"
//                 />
//               )}
//               {item.title && (
//                 <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-ink/85 to-transparent text-white text-[11.5px] font-bold">
//                   {item.title}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
import Link from "next/link";

import { createClient } from "@/lib/supabase/server";

import ThreadDivider from "@/components/ThreadDivider";
import PortfolioGallery from "@/components/PortfolioGallery";

import type { PortfolioItem } from "@/components/PortfolioGallery";

export const revalidate = 60;

const BUSINESS_ID = process.env.NEXT_PUBLIC_BUSINESS_ID!;

/* ================================================= */
/* LOAD SYD'S PORTFOLIO FROM SUPABASE                */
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
      });

    if (error) {
      console.warn(
        "Portfolio: could not load portfolio items",
        error.message
      );

      return [];
    }

    return (data ?? []) as unknown as PortfolioItem[];
  } catch (error) {
    console.warn(
      "Portfolio: unexpected load error",
      error
    );

    return [];
  }
}

/* ================================================= */
/* PORTFOLIO PAGE                                    */
/* ================================================= */

export default async function PortfolioPage() {
  const items = await getPortfolioItems();

  return (
    <main>
      {/* ========================================== */}
      {/* PAGE INTRO                                 */}
      {/* ========================================== */}

      <section className="mx-auto max-w-7xl px-5 pb-8 pt-10 md:px-8 md:pb-12 md:pt-16 lg:px-10 lg:pt-20">
        <ThreadDivider />

        <div className="mt-8 max-w-3xl md:mt-12">
          <div className="eyebrow text-wine">
            Selected work
          </div>

          <h1 className="mt-3 max-w-2xl font-display text-[44px] font-semibold leading-[0.96] sm:text-5xl md:text-6xl lg:text-7xl">
            Made by Syd.
          </h1>

          <p className="mt-5 max-w-xl text-[13.5px] leading-6 text-soft md:text-base md:leading-7">
            From soft curls and knotless finishes to precise stitch
            patterns, explore real looks created by Syd and find
            inspiration for your next style.
          </p>
        </div>
      </section>

      {/* ========================================== */}
      {/* EDITORIAL PORTFOLIO                        */}
      {/* ========================================== */}

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 lg:px-10">
        <PortfolioGallery items={items} />
      </section>

      {/* ========================================== */}
      {/* BOOKING TRANSITION                         */}
      {/* ========================================== */}

      <section className="relative overflow-hidden bg-ink text-canvas">
        {/* Decorative background */}

        <div
          className="pointer-events-none absolute left-1/2 top-[-180px] h-[520px] w-[520px] -translate-x-1/2 rounded-full border border-white/10 md:h-[720px] md:w-[720px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-20 text-center md:px-8 md:py-28 lg:px-10 lg:py-32">
          <div className="eyebrow text-gold">
            Your next look
          </div>

          <h2 className="mx-auto mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.02] text-white sm:text-5xl lg:text-6xl">
            Your inspiration.
            <br />
            Syd&apos;s hands.
            <br />
            A look made for you.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-6 text-white/65 md:text-base md:leading-7">
            Found something you love? Send Syd your preferred look
            and request an appointment. Pricing is confirmed after
            discussing your preferred length, size, hair and service
            requirements.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/book"
              className="bg-canvas px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-wide text-ink transition hover:bg-white"
            >
              Book your style →
            </Link>

            <Link
              href="/shop"
              className="border border-white/35 px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-wide text-white transition hover:bg-white hover:text-ink"
            >
              Visit shop
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}