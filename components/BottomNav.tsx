// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";

// const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

// const NAV_ITEMS = [
//   { href: "/", label: "Home" },
//   { href: "/portfolio", label: "Styles" },
//   { href: "/shop", label: "Shop" },
// ];

// export default function BottomNav() {
//   const pathname = usePathname();

//   return (
//     <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 z-50 w-full max-w-app bg-white border-t border-line flex px-2 pt-2 pb-[calc(env(safe-area-inset-bottom,0px)+9px)]">
//       {NAV_ITEMS.map((item) => {
//         const active = pathname === item.href;
//         return (
//           <Link
//             key={item.href}
//             href={item.href}
//             className={`flex-1 flex flex-col items-center gap-1 text-[9.5px] font-bold uppercase tracking-wide ${
//               active ? "text-ink" : "text-soft"
//             }`}
//           >
//             <NavIcon label={item.label} active={active} />
//             {item.label}
//           </Link>
//         );
//       })}
//       <a
//         href={
//           WHATSAPP_NUMBER
//             ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
//                 "Hi Syd, I'd like to book an appointment."
//               )}`
//             : "#"
//         }
//         target="_blank"
//         rel="noopener noreferrer"
//         className="flex-1 flex flex-col items-center gap-1 text-[9.5px] font-bold uppercase tracking-wide text-soft"
//       >
//         <NavIcon label="Book" active={false} />
//         Book
//       </a>
//     </nav>
//   );
// }

// function NavIcon({ label, active }: { label: string; active: boolean }) {
//   const stroke = active ? "#6E1630" : "#5B4C41";
//   switch (label) {
//     case "Home":
//       return (
//         <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke={stroke} strokeWidth="1.7">
//           <path d="M3 10.5L12 4l9 6.5" />
//           <path d="M5 9.5V20h14V9.5" />
//         </svg>
//       );
//     case "Styles":
//       return (
//         <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke={stroke} strokeWidth="1.7">
//           <rect x="3" y="3" width="7" height="7" />
//           <rect x="14" y="3" width="7" height="7" />
//           <rect x="3" y="14" width="7" height="7" />
//           <rect x="14" y="14" width="7" height="7" />
//         </svg>
//       );
//     case "Shop":
//       return (
//         <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke={stroke} strokeWidth="1.7">
//           <path d="M3 6h2l2.4 12.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 8H6" />
//           <circle cx="9" cy="21" r="1" />
//           <circle cx="18" cy="21" r="1" />
//         </svg>
//       );
//     default:
//       return (
//         <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke={stroke} strokeWidth="1.7">
//           <rect x="3" y="4" width="18" height="17" rx="1" />
//           <path d="M3 9h18M8 2v4M16 2v4" />
//         </svg>
//       );
//   }
// }

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";


const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
];

export default function BottomNav() {
  const pathname = usePathname();



  return (
    <nav
      className="
        fixed
        bottom-0
        left-1/2
        z-50
        flex
        w-full
        -translate-x-1/2
        border-t
        border-line
        bg-white
        px-1
        pb-[calc(env(safe-area-inset-bottom,0px)+9px)]
        pt-2
        md:hidden
      "
    >
      {NAV_ITEMS.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`
              flex
              flex-1
              flex-col
              items-center
              gap-1
              px-1
              text-[8.5px]
              font-bold
              uppercase
              tracking-wide
              transition
              ${
                active
                  ? "text-wine"
                  : "text-soft"
              }
            `}
          >
            <NavIcon
              label={item.label}
              active={active}
            />

            {item.label}
          </Link>
        );
      })}

    </nav>
  );
}

function NavIcon({
  label,
  active,
}: {
  label: string;
  active: boolean;
}) {
  const stroke = active
    ? "#6E1630"
    : "#5B4C41";

  switch (label) {
    case "Home":
      return (
        <svg
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="none"
          stroke={stroke}
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 10.5L12 4l9 6.5" />
          <path d="M5 9.5V20h14V9.5" />
        </svg>
      );

    case "Portfolio":
      return (
        <svg
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="none"
          stroke={stroke}
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect
            x="3"
            y="4"
            width="18"
            height="16"
            rx="2"
          />

          <path d="M7 16l3.5-4 2.5 3 2-2 3 3" />

          <circle
            cx="9"
            cy="9"
            r="1.5"
          />
        </svg>
      );

    case "Shop":
      return (
        <svg
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="none"
          stroke={stroke}
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 6h2l2.4 12.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 8H6" />

          <circle
            cx="9"
            cy="21"
            r="1"
          />

          <circle
            cx="18"
            cy="21"
            r="1"
          />
        </svg>
      );

    case "Contact":
      return (
        <svg
          viewBox="0 0 24 24"
          width="19"
          height="19"
          fill="none"
          stroke={stroke}
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 5h16v14H4z" />

          <path d="M4 7l8 6 8-6" />
        </svg>
      );

    default:
      return null;
  }
}

function BookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="19"
      height="19"
      fill="none"
      stroke="#6E1630"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="16"
        rx="2"
      />

      <path d="M8 3v4M16 3v4M3 10h18" />

      <path d="M8 15l2.2 2.2L16 12.5" />
    </svg>
  );
}