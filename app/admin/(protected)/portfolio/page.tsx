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
// import AdminHeader from "@/components/admin/AdminHeader";

// export default function AdminPortfolioPage() {
//   return (
//     <div>
//       <AdminHeader
//         pageTitle="Portfolio"
//         subtitle="Manage the styles and images displayed on the Syd Braids portfolio."
//       />

//       <main className="p-5 md:p-8">
//         <div className="rounded-2xl border border-line bg-white p-6">
//           <h2 className="font-display text-xl font-semibold text-ink">
//             Portfolio
//           </h2>

//           <p className="mt-2 text-sm text-soft">
//             Portfolio management will appear here.
//           </p>
//         </div>
//       </main>
//     </div>
//   );
// }

import Link from "next/link";

import {
  createClient,
  createAdminClient,
} from "@/lib/supabase/server";

import { getCurrentUser } from "@/lib/admin/auth";

import AdminHeader from "@/components/admin/AdminHeader";
import EmptyState from "@/components/admin/EmptyState";

export const dynamic = "force-dynamic";

type PortfolioRow = {
  id: string;
  title: string;
  description: string | null;
  cover_image_url: string | null;
  image_urls: string[] | null;
  service_id: string | null;
  is_featured: boolean | null;
  is_active: boolean | null;
  sort_order: number | null;
  created_at: string | null;

  services:
    | {
        id: string;
        name: string;
      }
    | null;
};

export default async function AdminPortfolioPage() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const supabase = createClient();
  const adminClient = createAdminClient();

  /* =============================================
     BUSINESS
  ============================================== */

  const {
    data: membership,
    error: membershipError,
  } = await adminClient
    .from("business_admins")
    .select("business_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (membershipError) {
    return (
      <div className="p-6 text-sm text-wine">
        Could not load admin membership: {membershipError.message}
      </div>
    );
  }

  if (!membership?.business_id) {
    return (
      <div className="p-6 text-sm text-wine">
        Could not determine the admin business.
      </div>
    );
  }

  const businessId = membership.business_id;

  /* =============================================
     PORTFOLIO
  ============================================== */

  const {
    data,
    error,
  } = await supabase
    .from("portfolio_items")
    .select(`
      id,
      title,
      description,
      cover_image_url,
      image_urls,
      service_id,
      is_featured,
      is_active,
      sort_order,
      created_at,
      services (
        id,
        name
      )
    `)
    .eq("business_id", businessId)
    .order("sort_order", {
      ascending: true,
    })
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    console.error(
      "Admin portfolio query failed:",
      error
    );
  }

  const items =
    (data as PortfolioRow[] | null) ?? [];

  const activeCount =
    items.filter(
      (item) =>
        item.is_active !== false
    ).length;

  const featuredCount =
    items.filter(
      (item) =>
        item.is_featured === true
    ).length;

  return (
    <div className="min-h-screen bg-canvas">
      <AdminHeader
        pageTitle="Portfolio"
        subtitle="Manage Syd's hairstyle gallery and what customers see."
        adminEmail={user.email}
      />

      <main className="mx-auto max-w-7xl p-4 sm:p-5 md:p-8">

        {/* INTRO */}

        <section className="mb-7">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
            Gallery
          </p>

          <div className="mt-1 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                Portfolio work
              </h2>

              <p className="mt-1 max-w-xl text-[12.5px] leading-5 text-soft md:text-sm">
                Upload finished looks, link them
                to services and control what appears
                on the public portfolio.
              </p>
            </div>

            <Link
              href="/admin/portfolio/new"
              className="
                inline-flex
                items-center
                justify-center
                rounded-xl
                bg-ink
                px-4
                py-3
                font-mono
                text-[9px]
                font-bold
                uppercase
                tracking-wide
                text-white
                transition
                hover:bg-wine
                sm:text-[10px]
              "
            >
              + Add portfolio work
            </Link>
          </div>
        </section>

        {/* SUMMARY */}

        <section className="mb-8 grid grid-cols-3 gap-3">
          <SummaryCard
            label="Total looks"
            value={items.length}
          />

          <SummaryCard
            label="Visible"
            value={activeCount}
          />

          <SummaryCard
            label="Featured"
            value={featuredCount}
          />
        </section>

        {/* GRID */}

        {items.length === 0 ? (
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <EmptyState message="No portfolio work has been added yet." />
          </div>
        ) : (
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <PortfolioCard
                key={item.id}
                item={item}
              />
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

/* =========================================================
   PORTFOLIO CARD
========================================================= */

function PortfolioCard({
  item,
}: {
  item: PortfolioRow;
}) {
  const image =
    item.cover_image_url ??
    item.image_urls?.[0] ??
    null;

  return (
    <Link
      href={`/admin/portfolio/${item.id}`}
      className="
        group
        overflow-hidden
        rounded-2xl
        border
        border-line
        bg-white
        shadow-sm
        transition
        hover:-translate-y-0.5
        hover:shadow-md
      "
    >
      {/* IMAGE */}

      <div className="aspect-[4/5] overflow-hidden bg-canvasDeep">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={item.title}
            className="
              h-full
              w-full
              object-cover
              transition
              duration-300
              group-hover:scale-[1.02]
            "
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-soft">
            No image
          </div>
        )}
      </div>

      {/* CONTENT */}

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-display text-lg font-semibold text-ink">
              {item.title}
            </h3>

            <p className="mt-1 truncate text-[11px] text-soft">
              {item.services?.name ??
                "No service linked"}
            </p>
          </div>

          <span className="font-mono text-[9px] text-soft">
            #{item.sort_order ?? 0}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <VisibilityBadge
            active={
              item.is_active !== false
            }
          />

          {item.is_featured && (
            <span className="rounded-full bg-[#D8B07A]/15 px-2.5 py-1 font-mono text-[8px] font-bold uppercase tracking-wide text-[#8C632E]">
              Featured
            </span>
          )}
        </div>

        <div className="mt-4 border-t border-line pt-3">
          <span className="font-mono text-[9px] font-bold uppercase tracking-wide text-wine">
            Manage look →
          </span>
        </div>
      </div>
    </Link>
  );
}

/* =========================================================
   SUMMARY
========================================================= */

function SummaryCard({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4 shadow-sm">
      <p className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-soft">
        {label}
      </p>

      <p className="mt-2 font-display text-2xl font-semibold text-ink">
        {value}
      </p>
    </div>
  );
}

/* =========================================================
   VISIBILITY
========================================================= */

function VisibilityBadge({
  active,
}: {
  active: boolean;
}) {
  return (
    <span
      className={`
        inline-flex
        rounded-full
        px-2.5
        py-1
        font-mono
        text-[8px]
        font-bold
        uppercase
        tracking-wide
        ${
          active
            ? "bg-[#3E6B4A]/10 text-[#3E6B4A]"
            : "bg-canvasDeep text-soft"
        }
      `}
    >
      {active
        ? "Visible"
        : "Hidden"}
    </span>
  );
}