// import Link from "next/link";
// import { createClient } from "@/lib/supabase/server";
// import ProductCard from "./ProductCard";
// import type { ProductWithMedia } from "@/types/database";

// // Drop <HomepageShopSection /> into your existing homepage,
// // after Portfolio or near the booking-reassurance section (§19).
// export default async function HomepageShopSection() {
//   const supabase = createClient();

//   const { data: products } = await supabase
//     .from("products")
//     .select("*, product_media(*)")
//     .eq("is_active", true)
//     .eq("is_featured", true)
//     .order("created_at", { ascending: false })
//     .limit(4);

//   const featured = (products as ProductWithMedia[]) ?? [];
//   if (featured.length === 0) return null;

//   return (
//     <section className="pt-8">
//       <div className="px-5 md:px-8 lg:px-10 flex items-end justify-between mb-4">
//         <div>
//           <div className="eyebrow">Shop</div>
//           <h2 className="font-display font-semibold text-[22px] md:text-3xl mt-1">Complete the look</h2>
//         </div>
//         <Link
//           href="/shop"
//           className="font-mono text-[10.5px] uppercase tracking-wide text-wine border-b border-wine pb-0.5 whitespace-nowrap"
//         >
//           Visit shop →
//         </Link>
//       </div>
//       <p className="px-5 md:px-8 lg:px-10 text-[13.5px] md:text-base text-soft max-w-[34ch] mb-4">
//         Extensions selected for the styles Syd creates.
//       </p>
//       <div className="flex gap-3 md:gap-4 overflow-x-auto no-scrollbar px-5 md:px-8 lg:px-10 pb-2">
//         {featured.map((product) => (
//           <div key={product.id} className="flex-none w-[160px] md:w-[220px]">
//             <ProductCard product={product} />
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

import Link from "next/link";
import Image from "next/image";

import { createClient } from "@/lib/supabase/server";
import { formatNaira } from "@/lib/format";

import type { ProductWithMedia } from "@/types/database";

export default async function HomepageShopSection() {
  const supabase = createClient();

  const { data: products } = await supabase
    .from("products")
    .select(`
      *,
      product_media(*)
    `)
    .eq("is_active", true)
    .eq("is_featured", true)
    .order("created_at", {
      ascending: false,
    })
    .limit(5);

  const featured =
    (products as ProductWithMedia[]) ?? [];

  if (featured.length === 0) {
    return null;
  }

  /*
   * First product becomes the hero product.
   * Remaining products become supporting cards.
   */
  const heroProduct = featured[0];

  const supportingProducts =
    featured.slice(1);

  const heroImage =
    heroProduct.product_media
      ?.sort(
        (a, b) =>
          (a.sort_order ?? 0) -
          (b.sort_order ?? 0)
      )
      .find((media) => media.is_cover)
      ?.storage_path ??
    heroProduct.product_media?.[0]
      ?.storage_path;

  return (
    <section className="relative overflow-hidden bg-[#F3EEE7] py-20 md:py-28">

      {/* ================================================= */}
      {/* SECTION INTRO                                     */}
      {/* ================================================= */}

      <div className="mx-auto max-w-7xl px-5 text-center md:px-8 lg:px-10">

        <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-wine">
          The Syd Edit
        </div>

        <h2 className="mx-auto mt-3 max-w-3xl font-display text-[40px] font-semibold leading-[0.98] text-ink sm:text-5xl md:text-6xl">
          Complete the look.
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-[13px] leading-6 text-soft md:text-base">
          Extensions selected for the
          styles Syd creates — available
          for pickup or delivery within
          Makurdi.
        </p>

      </div>

      {/* ================================================= */}
      {/* PRODUCT SHOWCASE                                  */}
      {/* ================================================= */}

      <div className="relative mx-auto mt-12 max-w-7xl px-5 md:mt-16 md:px-8 lg:px-10">

        <div className="relative min-h-[620px] md:min-h-[680px]">

          {/* ============================================= */}
          {/* HERO PRODUCT                                 */}
          {/* ============================================= */}

          <Link
            href={`/shop/${heroProduct.slug}`}
            className="group absolute left-1/2 top-1/2 z-20 w-[72%] max-w-[430px] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-white shadow-[0_35px_90px_rgba(28,20,16,0.13)]">

              {heroImage ? (
                <Image
                  src={heroImage}
                  alt={heroProduct.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 72vw, 430px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="absolute inset-0 bg-canvasDeep" />
              )}

              {/* Subtle bottom overlay */}

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Hero product information */}

              <div className="absolute inset-x-0 bottom-0 p-5 text-left md:p-6">

                <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#F0DCC1]">
                  Featured extension
                </div>

                <h3 className="mt-1 font-display text-2xl font-semibold text-white md:text-3xl">
                  {heroProduct.name}
                </h3>

                <div className="mt-2 flex items-center justify-between gap-3">

                  <span className="font-mono text-sm font-bold text-white">
                    {formatNaira(
                      heroProduct.price
                    )}
                  </span>

                  <span className="font-mono text-[9px] font-bold uppercase tracking-wide text-white/80">
                    Shop now →
                  </span>

                </div>

              </div>

            </div>
          </Link>

          {/* ============================================= */}
          {/* SUPPORTING PRODUCT 1                          */}
          {/* ============================================= */}

          {supportingProducts[0] && (
            <FloatingProduct
              product={
                supportingProducts[0]
              }
              className="
                left-[-7%]
                top-[5%]
                rotate-[-9deg]

                sm:left-[0%]

                md:left-[4%]
                md:top-[7%]
              "
            />
          )}

          {/* ============================================= */}
          {/* SUPPORTING PRODUCT 2                          */}
          {/* ============================================= */}

          {supportingProducts[1] && (
            <FloatingProduct
              product={
                supportingProducts[1]
              }
              className="
                right-[-9%]
                top-[10%]
                rotate-[9deg]

                sm:right-[0%]

                md:right-[5%]
                md:top-[8%]
              "
            />
          )}

          {/* ============================================= */}
          {/* SUPPORTING PRODUCT 3                          */}
          {/* ============================================= */}

          {supportingProducts[2] && (
            <FloatingProduct
              product={
                supportingProducts[2]
              }
              className="
                bottom-[1%]
                left-[-5%]
                rotate-[7deg]

                sm:left-[2%]

                md:bottom-[2%]
                md:left-[9%]
              "
            />
          )}

          {/* ============================================= */}
          {/* SUPPORTING PRODUCT 4                          */}
          {/* ============================================= */}

          {supportingProducts[3] && (
            <FloatingProduct
              product={
                supportingProducts[3]
              }
              className="
                bottom-[3%]
                right-[-7%]
                rotate-[-8deg]

                sm:right-[1%]

                md:bottom-[4%]
                md:right-[9%]
              "
            />
          )}

        </div>

      </div>

      {/* ================================================= */}
      {/* SHOP CTA                                          */}
      {/* ================================================= */}

      <div className="mx-auto mt-4 flex max-w-7xl flex-col items-center px-5 text-center md:mt-8 md:px-8 lg:px-10">

        <p className="max-w-md text-[12px] leading-5 text-soft">
          See available colours, stock
          and extension options in the
          full Syd Braids shop.
        </p>

        <Link
          href="/shop"
          className="mt-5 inline-flex items-center bg-ink px-6 py-3.5 font-mono text-[10.5px] font-bold uppercase tracking-wide text-canvas transition hover:bg-wine"
        >
          Explore the shop →
        </Link>

      </div>

    </section>
  );
}

/* ================================================= */
/* SUPPORTING PRODUCT CARD                           */
/* ================================================= */

function FloatingProduct({
  product,
  className = "",
}: {
  product: ProductWithMedia;
  className?: string;
}) {
  const media =
    product.product_media
      ?.sort(
        (a, b) =>
          (a.sort_order ?? 0) -
          (b.sort_order ?? 0)
      );

  const image =
    media?.find(
      (item) => item.is_cover
    )?.storage_path ??
    media?.[0]?.storage_path;

  return (
    <Link
      href={`/shop/${product.slug}`}
      className={`
        group
        absolute
        z-10
        w-[130px]
        transition
        duration-500
        hover:z-30
        hover:rotate-0
        hover:scale-[1.05]

        sm:w-[155px]
        md:w-[190px]
        lg:w-[215px]

        ${className}
      `}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] bg-white shadow-[0_24px_55px_rgba(28,20,16,0.12)]">

        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            sizes="220px"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 bg-canvasDeep" />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-3.5">

          <div className="font-display text-[16px] font-semibold leading-tight text-white md:text-lg">
            {product.name}
          </div>

          <div className="mt-1 font-mono text-[9px] font-bold text-white/80">
            {formatNaira(
              product.price
            )}
          </div>

        </div>

      </div>
    </Link>
  );
}