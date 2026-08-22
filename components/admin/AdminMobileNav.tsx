// // "use client";

// // import { useState } from "react";
// // import Link from "next/link";
// // import LogoutButton from "./LogoutButton";

// // const LINKS = [
// //   { href: "/admin", label: "Overview" },
// //   { href: "/admin/orders", label: "Orders" },
// //   { href: "/admin/products", label: "Products" },
// //   { href: "/admin/portfolio", label: "Portfolio" },
// //   { href: "/admin/services", label: "Services" },
// //   { href: "/admin/bookings", label: "Bookings" },
// //   { href: "/admin/reviews", label: "Reviews" },
// // ];

// // export default function AdminMobileNav() {
// //   const [open, setOpen] = useState(false);

// //   return (
// //     <>
// //       <button
// //         onClick={() => setOpen(true)}
// //         className="md:hidden w-9 h-9 flex items-center justify-center border border-line"
// //         aria-label="Open menu"
// //       >
// //         <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
// //           <path d="M3 6h18M3 12h18M3 18h18" />
// //         </svg>
// //       </button>

// //       {open && (
// //         <div className="fixed inset-0 z-50 md:hidden">
// //           <div className="absolute inset-0 bg-ink/50" onClick={() => setOpen(false)} />
// //           <div className="absolute left-0 top-0 bottom-0 w-64 bg-card flex flex-col">
// //             <div className="px-5 py-5 border-b border-line flex items-center justify-between">
// //               <div className="font-display font-bold text-lg">
// //                 SYD <span className="text-wine italic font-medium">Braids</span>
// //               </div>
// //               <button onClick={() => setOpen(false)} aria-label="Close menu">
// //                 <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
// //                   <path d="M6 6l12 12M18 6L6 18" />
// //                 </svg>
// //               </button>
// //             </div>
// //             <nav className="flex-1 py-4">
// //               {LINKS.map((link) => (
// //                 <Link
// //                   key={link.href}
// //                   href={link.href}
// //                   onClick={() => setOpen(false)}
// //                   className="block px-5 py-3 text-sm font-semibold"
// //                 >
// //                   {link.label}
// //                 </Link>
// //               ))}
// //             </nav>
// //             <div className="border-t border-line p-4 flex flex-col gap-1">
// //               <Link href="/" target="_blank" className="px-1 py-2 text-[11px] font-mono uppercase tracking-wide text-soft">
// //                 View website →
// //               </Link>
// //               <LogoutButton className="px-1 py-2 text-left text-[11px] font-mono uppercase tracking-wide text-wine font-bold" />
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </>
// //   );
// // }
// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import LogoutButton from "./LogoutButton";

// const LINKS = [
//   { href: "/admin", label: "Overview" },
//   { href: "/admin/orders", label: "Orders" },
//   { href: "/admin/products", label: "Products" },
//   { href: "/admin/portfolio", label: "Portfolio" },
//   { href: "/admin/services", label: "Services" },
//   { href: "/admin/bookings", label: "Bookings" },
//   { href: "/admin/reviews", label: "Reviews" },
// ];

// export default function AdminMobileNav() {
//   const [open, setOpen] = useState(false);
//   const pathname = usePathname();

//   function isActive(href: string) {
//     if (href === "/admin") {
//       return pathname === "/admin";
//     }

//     return pathname.startsWith(href);
//   }

//   return (
//     <>
//       {/* MENU BUTTON */}
//       <button
//         type="button"
//         onClick={() => setOpen(true)}
//         aria-label="Open admin menu"
//         className="
//           flex h-10 w-10 items-center justify-center
//           rounded-xl border border-line
//           bg-white text-ink
//           md:hidden
//         "
//       >
//         <svg
//           viewBox="0 0 24 24"
//           width="19"
//           height="19"
//           fill="none"
//           stroke="currentColor"
//           strokeWidth="1.8"
//           strokeLinecap="round"
//         >
//           <path d="M4 7h16" />
//           <path d="M4 12h16" />
//           <path d="M4 17h16" />
//         </svg>
//       </button>

//       {open && (
//         <div className="fixed inset-0 z-[9999] md:hidden">
//           {/* BACKGROUND OVERLAY */}
//           <div
//             className="absolute inset-0 z-0 bg-black/60"
//             onClick={() => setOpen(false)}
//           />

//           {/* ACTUAL SIDEBAR */}
//           <aside
//             className="
//               absolute
//               bottom-0
//               left-0
//               top-0
//               z-20
//               flex
//               w-[82%]
//               max-w-[310px]
//               flex-col
//               bg-[#17110E]
//               text-white
//               shadow-[20px_0_60px_rgba(0,0,0,0.35)]
//             "
//           >
//             {/* BRAND */}
//             <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-wine font-display text-sm font-bold text-white">
//                   SB
//                 </div>

//                 <div>
//                   <div className="font-display text-lg font-bold text-white">
//                     SYD{" "}
//                     <span className="font-medium italic text-[#D8B07A]">
//                       Braids
//                     </span>
//                   </div>

//                   <div className="mt-1 font-mono text-[8px] uppercase tracking-[0.18em] text-white/40">
//                     Admin dashboard
//                   </div>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => setOpen(false)}
//                 aria-label="Close admin menu"
//                 className="
//                   flex h-9 w-9 items-center justify-center
//                   rounded-full border border-white/10
//                   text-white/70
//                 "
//               >
//                 <svg
//                   viewBox="0 0 24 24"
//                   width="17"
//                   height="17"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="1.8"
//                   strokeLinecap="round"
//                 >
//                   <path d="M6 6l12 12" />
//                   <path d="M18 6L6 18" />
//                 </svg>
//               </button>
//             </div>

//             {/* LABEL */}
//             <div className="px-5 pb-2 pt-5">
//               <div className="font-mono text-[8px] font-bold uppercase tracking-[0.22em] text-white/30">
//                 Management
//               </div>
//             </div>

//             {/* LINKS */}
//             <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
//               {LINKS.map((link) => {
//                 const active = isActive(link.href);

//                 return (
//                   <Link
//                     key={link.href}
//                     href={link.href}
//                     onClick={() => setOpen(false)}
//                     className={`
//                       flex items-center rounded-xl px-4 py-3.5
//                       text-[13px] font-semibold
//                       transition

//                       ${
//                         active
//                           ? "bg-white text-[#17110E]"
//                           : "text-white/70 hover:bg-white/10 hover:text-white"
//                       }
//                     `}
//                   >
//                     {link.label}

//                     {active && (
//                       <span className="ml-auto h-2 w-2 rounded-full bg-wine" />
//                     )}
//                   </Link>
//                 );
//               })}
//             </nav>

//             {/* BOTTOM */}
//             <div className="border-t border-white/10 p-4">
//               <Link
//                 href="/"
//                 target="_blank"
//                 onClick={() => setOpen(false)}
//                 className="
//                   flex items-center justify-between
//                   rounded-xl px-3 py-3
//                   font-mono text-[9px] font-bold uppercase
//                   tracking-[0.15em] text-white/50
//                   hover:bg-white/5 hover:text-white
//                 "
//               >
//                 View website
//                 <span>↗</span>
//               </Link>

//               <LogoutButton
//                 className="
//                   mt-1 w-full rounded-xl
//                   px-3 py-3 text-left
//                   font-mono text-[9px] font-bold uppercase
//                   tracking-[0.15em]
//                   text-[#D8B07A]
//                   hover:bg-white/5
//                   hover:text-white
//                 "
//               />
//             </div>
//           </aside>
//         </div>
//       )}
//     </>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "./LogoutButton";

const LINKS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/portfolio", label: "Portfolio" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/bookings", label: "Bookings" },
  { href: "/admin/reviews", label: "Reviews" },
];

export default function AdminMobileNav() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function isActive(href: string) {
    if (href === "/admin") {
      return pathname === "/admin";
    }

    return pathname.startsWith(href);
  }

  const drawer =
    mounted && open
      ? createPortal(
          <div className="fixed inset-0 z-[99999] md:hidden">
            {/* BACKDROP */}
            <button
              type="button"
              aria-label="Close admin menu"
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-black/60"
            />

            {/* DRAWER */}
            <aside
              className="
                absolute
                left-0
                top-0
                z-10
                flex
                h-[100dvh]
                w-[84%]
                max-w-[310px]
                flex-col
                bg-[#17110E]
                text-white
                shadow-[20px_0_70px_rgba(0,0,0,0.45)]
              "
            >
              {/* BRAND */}
              <div className="border-b border-white/10 px-5 py-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6E1630] font-display text-sm font-bold text-white">
                      SB
                    </div>

                    <div className="min-w-0">
                      <div className="font-display text-lg font-bold tracking-tight">
                        SYD{" "}
                        <span className="font-medium italic text-[#D8B07A]">
                          Braids
                        </span>
                      </div>

                      <div className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.18em] text-white/40">
                        Admin dashboard
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close admin menu"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:bg-white/10 hover:text-white"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="17"
                      height="17"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    >
                      <path d="M6 6l12 12" />
                      <path d="M18 6L6 18" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* LABEL */}
              <div className="px-5 pb-2 pt-5">
                <div className="font-mono text-[8px] font-bold uppercase tracking-[0.22em] text-white/30">
                  Management
                </div>
              </div>

              {/* NAVIGATION */}
              <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
                {LINKS.map((link) => {
                  const active = isActive(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`
                        flex
                        items-center
                        justify-between
                        rounded-xl
                        px-4
                        py-3.5
                        text-[13px]
                        font-semibold
                        transition-all
                        duration-200
                        ${
                          active
                            ? "bg-white text-[#17110E]"
                            : "text-white/65 hover:bg-white/[0.06] hover:text-white"
                        }
                      `}
                    >
                      <span>{link.label}</span>

                      {active && (
                        <span className="h-2 w-2 rounded-full bg-[#6E1630]" />
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* BOTTOM ACTIONS */}
              <div className="border-t border-white/10 p-3">
                <Link
                  href="/"
                  target="_blank"
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between rounded-xl px-3 py-3 font-mono text-[9px] font-bold uppercase tracking-[0.15em] text-white/45 transition hover:bg-white/[0.05] hover:text-white"
                >
                  <span>View website</span>
                  <span className="transition-transform group-hover:translate-x-1">
                    ↗
                  </span>
                </Link>

                <LogoutButton
                  className="
                    mt-1
                    w-full
                    rounded-xl
                    px-3
                    py-3
                    text-left
                    font-mono
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.15em]
                    text-[#D8B07A]
                    transition
                    hover:bg-white/[0.05]
                    hover:text-white
                  "
                />
              </div>
            </aside>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      {/* MOBILE MENU BUTTON */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open admin menu"
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-xl
          border
          border-line
          bg-white
          text-ink
          transition
          hover:bg-canvasDeep
          md:hidden
        "
      >
        <svg
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </svg>
      </button>

      {drawer}
    </>
  );
}