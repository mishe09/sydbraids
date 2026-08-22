
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "./LogoutButton";

const LINKS = [
  { href: "/admin", label: "Overview", icon: "overview" },
  { href: "/admin/orders", label: "Orders", icon: "orders" },
  { href: "/admin/products", label: "Products", icon: "products" },
  { href: "/admin/portfolio", label: "Portfolio", icon: "portfolio" },
  { href: "/admin/services", label: "Services", icon: "services" },
  { href: "/admin/bookings", label: "Bookings", icon: "bookings" },
  { href: "/admin/reviews", label: "Reviews", icon: "reviews" },
];

export default function AdminSidebar({
  businessName,
}: {
  businessName: string | null;
}) {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/admin") {
      return pathname === "/admin";
    }

    return pathname.startsWith(href);
  }

  return (
    <aside
      className="
        hidden
        min-h-screen
        w-[250px]
        flex-none
        flex-col
        border-r
        border-white/5
        bg-[#17110E]
        text-white
        md:sticky
        md:top-0
        md:flex
      "
    >
      {/* ===================================== */}
      {/* BRAND                                 */}
      {/* ===================================== */}

      <div className="border-b border-white/10 px-5 py-6">
        <div className="flex items-center gap-3">
          <div
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              bg-wine
              font-display
              text-sm
              font-bold
              text-white
            "
          >
            SB
          </div>

          <div className="min-w-0">
            <div className="font-display text-lg font-bold tracking-tight text-white">
              SYD{" "}
              <span className="font-medium italic text-[#D8B07A]">
                Braids
              </span>
            </div>

            <div className="mt-0.5 truncate font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
              {businessName ?? "Admin dashboard"}
            </div>
          </div>
        </div>
      </div>

      {/* ===================================== */}
      {/* LABEL                                 */}
      {/* ===================================== */}

      <div className="px-5 pb-2 pt-5">
        <div className="font-mono text-[8px] font-bold uppercase tracking-[0.22em] text-white/30">
          Management
        </div>
      </div>

      {/* ===================================== */}
      {/* NAVIGATION                            */}
      {/* ===================================== */}

      <nav className="flex-1 space-y-1 px-3 py-2">
        {LINKS.map((link) => {
          const active = isActive(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`
                group
                flex
                items-center
                gap-3
                rounded-xl
                px-3
                py-3
                text-[13px]
                font-semibold
                transition-all
                duration-200

                ${
                  active
                    ? "bg-white text-ink shadow-sm"
                    : "text-white/65 hover:bg-white/[0.06] hover:text-white"
                }
              `}
            >
              <div
                className={`
                  flex
                  h-8
                  w-8
                  shrink-0
                  items-center
                  justify-center
                  rounded-lg
                  transition

                  ${
                    active
                      ? "bg-wine/10 text-wine"
                      : "bg-white/[0.05] text-white/55 group-hover:text-white"
                  }
                `}
              >
                <AdminIcon name={link.icon} />
              </div>

              <span>{link.label}</span>

              {active && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-wine" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* ===================================== */}
      {/* FOOTER ACTIONS                        */}
      {/* ===================================== */}

      <div className="border-t border-white/10 p-3">
        <Link
          href="/"
          target="_blank"
          className="
            group
            flex
            items-center
            justify-between
            rounded-xl
            px-3
            py-3
            font-mono
            text-[9px]
            font-bold
            uppercase
            tracking-[0.15em]
            text-white/45
            transition
            hover:bg-white/[0.05]
            hover:text-white
          "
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
  );
}

function AdminIcon({
  name,
}: {
  name: string;
}) {
  const common = {
    width: 17,
    height: 17,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "overview":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      );

    case "orders":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M6 3h12l1 18H5L6 3Z" />
          <path d="M9 7a3 3 0 0 0 6 0" />
        </svg>
      );

    case "products":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M4 7h16v13H4z" />
          <path d="M8 7V5a4 4 0 0 1 8 0v2" />
        </svg>
      );

    case "portfolio":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="9" r="1.5" />
          <path d="M6 17l4-4 3 3 2-2 3 3" />
        </svg>
      );

    case "services":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M12 3v18" />
          <path d="M3 12h18" />
          <circle cx="12" cy="12" r="8" />
        </svg>
      );

    case "bookings":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M8 3v4M16 3v4M3 10h18" />
          <path d="M8 15l2 2 5-5" />
        </svg>
      );

    case "reviews":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M4 4h16v12H8l-4 4V4Z" />
          <path d="M8 8h8M8 12h5" />
        </svg>
      );

    default:
      return null;
  }
}