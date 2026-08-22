// "use client";

// import { useMemo, useState } from "react";
// import Image from "next/image";
// import Link from "next/link";

// export interface PortfolioItem {
//   id: string;
//   title: string;
//   slug: string;
//   description: string | null;
//   cover_image_url: string | null;
//   sort_order: number;

//   service: {
//     id: string;
//     name: string;
//     slug: string;
//     category: string | null;
//   } | null;
// }

// export default function PortfolioGallery({
//   items,
// }: {
//   items: PortfolioItem[];
// }) {
//   const [activeCategory, setActiveCategory] = useState("All");

//   /*
//    * We use the actual service names as filters:
//    * All
//    * Boho Braids
//    * French Curl Braids
//    * Spiral Braids
//    * Stitch Braids
//    * Knotless Braids
//    * Swirl Stitch Braids
//    */
//   const categories = useMemo(() => {
//     const serviceNames = items
//       .map((item) => item.service?.name)
//       .filter(Boolean) as string[];

//     return ["All", ...Array.from(new Set(serviceNames))];
//   }, [items]);

//   const filteredItems =
//     activeCategory === "All"
//       ? items
//       : items.filter((item) => item.service?.name === activeCategory);

//   if (items.length === 0) {
//     return (
//       <div className="py-24 text-center">
//         <p className="text-sm text-soft">
//           Syd&apos;s latest work will appear here soon.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div>
//       {/* ============================= */}
//       {/* STYLE FILTERS                 */}
//       {/* ============================= */}

//       <div className="mb-8 flex gap-2 overflow-x-auto pb-2 no-scrollbar md:mb-10">
//         {categories.map((category) => {
//           const active = category === activeCategory;

//           return (
//             <button
//               key={category}
//               type="button"
//               onClick={() => setActiveCategory(category)}
//               className={`flex-none rounded-full border px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition-all duration-300 ${
//                 active
//                   ? "border-ink bg-ink text-canvas"
//                   : "border-line bg-transparent text-soft hover:border-ink hover:text-ink"
//               }`}
//             >
//               {category}
//             </button>
//           );
//         })}
//       </div>

//       {/* ============================= */}
//       {/* MOBILE GALLERY                */}
//       {/* ============================= */}

//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:hidden">
//         {filteredItems.map((item, index) => (
//           <PortfolioCard
//             key={item.id}
//             item={item}
//             priority={index < 2}
//             mobile
//           />
//         ))}
//       </div>

//       {/* ============================= */}
//       {/* DESKTOP EDITORIAL GALLERY     */}
//       {/* ============================= */}

//       <div className="hidden md:grid md:grid-cols-12 md:auto-rows-[150px] md:gap-3 lg:auto-rows-[190px] xl:auto-rows-[220px]">
//         {filteredItems.map((item, index) => {
//           const pattern = index % 6;

//           let layout = "col-span-4 row-span-3";

//           // Large editorial feature image
//           if (pattern === 0) {
//             layout = "col-span-7 row-span-4";
//           }

//           // Two smaller images beside feature
//           else if (pattern === 1) {
//             layout = "col-span-5 row-span-2";
//           } else if (pattern === 2) {
//             layout = "col-span-5 row-span-2";
//           }

//           // Three balanced images beneath
//           else if (pattern === 3) {
//             layout = "col-span-4 row-span-3";
//           } else if (pattern === 4) {
//             layout = "col-span-4 row-span-3";
//           } else if (pattern === 5) {
//             layout = "col-span-4 row-span-3";
//           }

//           return (
//             <PortfolioCard
//               key={item.id}
//               item={item}
//               className={layout}
//               priority={index < 3}
//             />
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// /* ================================================= */
// /* INDIVIDUAL PORTFOLIO CARD                         */
// /* ================================================= */

// function PortfolioCard({
//   item,
//   className = "",
//   priority = false,
//   mobile = false,
// }: {
//   item: PortfolioItem;
//   className?: string;
//   priority?: boolean;
//   mobile?: boolean;
// }) {
//   return (
//     <Link
//       href={`/portfolio/${item.slug}`}
//       className={`group relative overflow-hidden bg-canvasDeep ${
//         mobile ? "aspect-[4/5]" : ""
//       } ${className}`}
//     >
//       {/* Portfolio photograph */}

//       {item.cover_image_url ? (
//         <Image
//           src={item.cover_image_url}
//           alt={item.title}
//           fill
//           priority={priority}
//           sizes={
//             mobile
//               ? "(max-width: 640px) 100vw, 50vw"
//               : "(max-width: 1024px) 60vw, 45vw"
//           }
//           className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
//         />
//       ) : (
//         <div className="absolute inset-0 bg-canvasDeep" />
//       )}

//       {/* Gradient keeps text readable without hiding the hairstyle */}

//       <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent transition-all duration-500 group-hover:from-black/90" />

//       {/* Very subtle editorial border */}

//       <div className="absolute inset-0 border border-white/5" />

//       {/* Style information */}

//       <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5 lg:p-6">
//         <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#E8D9C0]">
//           {item.service?.name ?? "Syd Braids"}
//         </div>

//         <h2 className="mt-1 font-display text-2xl font-semibold leading-none text-white lg:text-3xl">
//           {item.title}
//         </h2>

//         <div className="mt-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em] text-white/80 transition-all duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
//           View style
//           <span>→</span>
//         </div>
//       </div>
//     </Link>
//   );
// }


"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export interface PortfolioItem {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  cover_image_url: string | null;
  sort_order: number;

  service: {
    id: string;
    name: string;
    slug: string;
    category: string | null;
  } | null;
}

export default function PortfolioGallery({
  items = [],
}: {
  items?: PortfolioItem[];
}) {
  const validItems = useMemo(
    () =>
      items.filter(
        (item) =>
          item.cover_image_url &&
          (item.cover_image_url.startsWith("https://") ||
            item.cover_image_url.startsWith("http://") ||
            item.cover_image_url.startsWith("/"))
      ),
    [items]
  );

  const [activeIndex, setActiveIndex] = useState(0);

  /*
   * If filtering/data changes and the currently selected
   * index no longer exists, return to the first item.
   */
  useEffect(() => {
    if (activeIndex >= validItems.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, validItems.length]);

  if (validItems.length === 0) {
    return (
      <section className="px-5 py-20 text-center md:px-8">
        <p className="text-sm text-soft">
          Syd&apos;s latest work will appear here soon.
        </p>
      </section>
    );
  }

  const activeItem = validItems[activeIndex];

  function getCircularIndex(index: number) {
    return (index + validItems.length) % validItems.length;
  }

  function previous() {
    setActiveIndex((current) =>
      getCircularIndex(current - 1)
    );
  }

  function next() {
    setActiveIndex((current) =>
      getCircularIndex(current + 1)
    );
  }

  function selectItem(index: number) {
    setActiveIndex(getCircularIndex(index));
  }

  /*
   * We display five positions:
   *
   * far left
   * left
   * CENTER
   * right
   * far right
   *
   * With six portfolio images, the remaining image appears
   * as the user navigates through the carousel.
   */
  const positions = [-2, -1, 0, 1, 2];

  return (
    <section className="relative overflow-hidden py-16 sm:py-20 md:py-24">

      {/* ================================================= */}
      {/* HEADING                                           */}
      {/* ================================================= */}

      <div className="mx-auto max-w-7xl px-5 text-center md:px-8 lg:px-10">

        <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-wine">
          Syd&apos;s latest work
        </div>

        <h2 className="mx-auto mt-3 max-w-3xl font-display text-[38px] font-semibold leading-[0.98] text-ink sm:text-5xl md:text-6xl">
          Find the look that
          <br className="hidden sm:block" />
          {" "}feels like you.
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-[13px] leading-6 text-soft sm:text-sm md:text-base">
          Explore real styles created by Syd. Choose a look
          you love, or use it as inspiration for something
          made especially for you.
        </p>

      </div>

      {/* ================================================= */}
      {/* CAROUSEL STAGE                                    */}
      {/* ================================================= */}

      <div className="relative mx-auto mt-10 h-[430px] w-full sm:mt-12 sm:h-[520px] md:h-[600px] lg:h-[640px]">

        {/* LEFT FADE */}

        <div className="pointer-events-none absolute inset-y-0 left-0 z-30 w-[8%] bg-gradient-to-r from-[#F5F0E9] to-transparent sm:w-[12%]" />

        {/* RIGHT FADE */}

        <div className="pointer-events-none absolute inset-y-0 right-0 z-30 w-[8%] bg-gradient-to-l from-[#F5F0E9] to-transparent sm:w-[12%]" />

        {/* ================================================= */}
        {/* IMAGE CARDS                                       */}
        {/* ================================================= */}

        {positions.map((offset) => {
          const itemIndex = getCircularIndex(
            activeIndex + offset
          );

          const item = validItems[itemIndex];

          const isActive = offset === 0;

          return (
            <button
              key={`${item.id}-${offset}`}
              type="button"
              onClick={() => selectItem(itemIndex)}
              aria-label={`View ${item.title}`}
              className={`
                absolute
                left-1/2
                top-1/2
                overflow-hidden
                rounded-[22px]
                bg-[#DED5CA]
                shadow-[0_25px_70px_rgba(28,20,16,0.12)]
                transition-all
                duration-700
                ease-out

                ${
                  offset === -2
                    ? `
                      z-[5]
                      h-[250px]
                      w-[170px]
                      -translate-x-[205%]
                      -translate-y-[45%]
                      -rotate-[10deg]
                      opacity-60

                      sm:h-[330px]
                      sm:w-[220px]
                      sm:-translate-x-[230%]

                      md:h-[390px]
                      md:w-[260px]
                      md:-translate-x-[240%]
                    `
                    : ""
                }

                ${
                  offset === -1
                    ? `
                      z-10
                      h-[320px]
                      w-[215px]
                      -translate-x-[125%]
                      -translate-y-[48%]
                      -rotate-[5deg]
                      opacity-90

                      sm:h-[410px]
                      sm:w-[275px]
                      sm:-translate-x-[135%]

                      md:h-[490px]
                      md:w-[325px]
                      md:-translate-x-[140%]
                    `
                    : ""
                }

                ${
                  offset === 0
                    ? `
                      z-20
                      h-[390px]
                      w-[260px]
                      -translate-x-1/2
                      -translate-y-1/2
                      rotate-0
                      opacity-100

                      sm:h-[480px]
                      sm:w-[320px]

                      md:h-[560px]
                      md:w-[375px]

                      lg:h-[600px]
                      lg:w-[405px]
                    `
                    : ""
                }

                ${
                  offset === 1
                    ? `
                      z-10
                      h-[320px]
                      w-[215px]
                      translate-x-[25%]
                      -translate-y-[48%]
                      rotate-[5deg]
                      opacity-90

                      sm:h-[410px]
                      sm:w-[275px]
                      sm:translate-x-[35%]

                      md:h-[490px]
                      md:w-[325px]
                      md:translate-x-[40%]
                    `
                    : ""
                }

                ${
                  offset === 2
                    ? `
                      z-[5]
                      h-[250px]
                      w-[170px]
                      translate-x-[105%]
                      -translate-y-[45%]
                      rotate-[10deg]
                      opacity-60

                      sm:h-[330px]
                      sm:w-[220px]
                      sm:translate-x-[130%]

                      md:h-[390px]
                      md:w-[260px]
                      md:translate-x-[140%]
                    `
                    : ""
                }

                ${isActive ? "cursor-default" : "cursor-pointer hover:opacity-100"}
              `}
            >
              <Image
                src={item.cover_image_url!}
                alt={item.title}
                fill
                priority={isActive}
                sizes={
                  isActive
                    ? "(max-width: 640px) 260px, (max-width: 1024px) 375px, 405px"
                    : "(max-width: 640px) 215px, 325px"
                }
                className="object-cover"
              />

              {/* subtle image gradient */}

              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

              {/* active image label */}

              {isActive && (
                <div className="absolute inset-x-0 bottom-0 p-5 text-left sm:p-6">

                  <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#F0DCC1]">
                    {item.service?.name ?? "Syd Braids"}
                  </div>

                  <div className="mt-1 font-display text-2xl font-semibold leading-none text-white sm:text-3xl">
                    {item.title}
                  </div>

                </div>
              )}

            </button>
          );
        })}

        {/* ================================================= */}
        {/* PREVIOUS BUTTON                                   */}
        {/* ================================================= */}

        {validItems.length > 1 && (
          <button
            type="button"
            onClick={previous}
            aria-label="Previous style"
            className="absolute left-4 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/90 text-xl text-ink shadow-sm backdrop-blur transition hover:scale-105 hover:bg-white sm:left-8 md:left-12"
          >
            ←
          </button>
        )}

        {/* ================================================= */}
        {/* NEXT BUTTON                                       */}
        {/* ================================================= */}

        {validItems.length > 1 && (
          <button
            type="button"
            onClick={next}
            aria-label="Next style"
            className="absolute right-4 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/90 text-xl text-ink shadow-sm backdrop-blur transition hover:scale-105 hover:bg-white sm:right-8 md:right-12"
          >
            →
          </button>
        )}

      </div>

      {/* ================================================= */}
      {/* ACTIVE STYLE INFORMATION                          */}
      {/* ================================================= */}

      <div className="mx-auto mt-4 max-w-xl px-5 text-center md:mt-6">

        <div className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-wine">
          {activeItem.service?.name ?? "Syd Braids"}
        </div>

        <h3 className="mt-2 font-display text-3xl font-semibold text-ink md:text-4xl">
          {activeItem.title}
        </h3>

        {activeItem.description && (
          <p className="mx-auto mt-3 max-w-md text-[13px] leading-6 text-soft md:text-sm">
            {activeItem.description}
          </p>
        )}

        {/* ================================================= */}
        {/* DOT NAVIGATION                                    */}
        {/* ================================================= */}

        {validItems.length > 1 && (
          <div className="mt-5 flex items-center justify-center gap-2">

            {validItems.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectItem(index)}
                aria-label={`View ${item.title}`}
                className={`h-[5px] rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-8 bg-wine"
                    : "w-[5px] bg-ink/25 hover:bg-ink/50"
                }`}
              />
            ))}

          </div>
        )}

        {/* ================================================= */}
        {/* CTA                                               */}
        {/* ================================================= */}

        <div className="mt-7 flex flex-wrap justify-center gap-3">

          <Link
            href={`/portfolio/${activeItem.slug}`}
            className="inline-flex items-center bg-ink px-5 py-3 font-mono text-[10.5px] font-bold uppercase tracking-wide text-canvas transition hover:bg-wine"
          >
            View this style →
          </Link>

          <Link
            href="/portfolio"
            className="inline-flex items-center border border-ink/25 px-5 py-3 font-mono text-[10.5px] font-bold uppercase tracking-wide text-ink transition hover:border-ink"
          >
            See all styles
          </Link>

        </div>

      </div>

    </section>
  );
}