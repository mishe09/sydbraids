// import Link from "next/link";

// const LINKS = [
//   { href: "/", label: "Home" },
//   { href: "/portfolio", label: "Portfolio" },
//   { href: "/shop", label: "Shop" },
//   { href: "/reviews", label: "Review" },
//   { href: "/contact", label: "Contact" },
// ];

// const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

// export default function Header() {
//   return (
//     <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur border-b border-line">
//       <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-10 h-16 flex items-center justify-between">
//         <Link
//   href="/"
//   className="flex items-center gap-2 sm:gap-3"
// >
//   <img
//     src="/images/logo.jpeg"
//     alt="SYD Braids logo"
//     className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 object-contain rounded-full"
//   />

//   <span className="font-display font-bold text-lg sm:text-xl md:text-2xl tracking-tight whitespace-nowrap">
//     SYD <span className="text-wine italic font-medium">Braids</span>
//   </span>
// </Link>

//         {/* Desktop nav */}
//         <nav className="hidden md:flex items-center gap-8 font-mono text-[11px] uppercase tracking-wide font-semibold">
//           {LINKS.map((link) => (
//             <Link key={link.label} href={link.href} className="hover:text-wine transition-colors">
//               {link.label}
//             </Link>
//           ))}
//         </nav>

//         <div className="flex items-center gap-3">
//           <a
//             href={
//               WHATSAPP_NUMBER
//                 ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
//                     "Hi Syd, I'd like to book an appointment."
//                   )}`
//                 : "#"
//             }
//             target="_blank"
//             rel="noopener noreferrer"
//             className="hidden md:inline-flex items-center bg-ink text-canvas px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wide"
//           >
//             Book now
//           </a>
//         </div>
//       </div>
//     </header>
//   );
// }
import Link from "next/link";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/shop", label: "Shop" },
  { href: "/reviews", label: "Review" },
  { href: "/contact", label: "Contact" },
];

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

export default function Header() {
  const whatsappUrl = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        "Hi Syd, I'd like to book an appointment."
      )}`
    : "#";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-5 md:px-8 lg:px-10">

        {/* ====================================== */}
        {/* LOGO                                   */}
        {/* ====================================== */}

        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 sm:gap-3"
        >
          <img
            src="/images/logo.jpeg"
            alt="SYD Braids logo"
            className="
              h-9
              w-9
              shrink-0
              rounded-full
              object-contain

              sm:h-10
              sm:w-10

              md:h-11
              md:w-11
            "
          />

          <span
            className="
              whitespace-nowrap
              font-display
              text-[17px]
              font-bold
              tracking-tight

              sm:text-xl
              md:text-2xl
            "
          >
            SYD{" "}
            <span className="font-medium italic text-wine">
              Braids
            </span>
          </span>
        </Link>

        {/* ====================================== */}
        {/* DESKTOP NAV                            */}
        {/* ====================================== */}

        <nav className="hidden items-center gap-7 font-mono text-[10.5px] font-semibold uppercase tracking-wide md:flex lg:gap-8">
          {LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-wine"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* ====================================== */}
        {/* BOOK CTA                               */}
        {/* VISIBLE ON ALL SCREEN SIZES            */}
        {/* ====================================== */}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex
            shrink-0
            items-center
            justify-center
            bg-ink
            px-3
            py-2.5
            font-mono
            text-[9px]
            font-bold
            uppercase
            tracking-[0.08em]
            text-canvas
            transition
            hover:bg-wine

            sm:px-4
            sm:text-[10px]

            md:px-4
            md:py-2
            md:text-[11px]
            md:tracking-wide
          "
        >
          <span className="sm:hidden">
            Book Now
          </span>

          <span className="hidden sm:inline">
            Book now
          </span>
        </a>

      </div>
    </header>
  );
}