// import AdminHeader from "@/components/admin/AdminHeader";

// export default function AdminProductsPage() {
//   return (
//     <div>
//       <AdminHeader
//         pageTitle="Products"
//         subtitle="Manage extensions, prices, stock and product availability."
//       />

//       <main className="p-5 md:p-8">
//         <div className="rounded-2xl border border-line bg-white p-6">
//           <h2 className="font-display text-xl font-semibold text-ink">
//             Products
//           </h2>

//           <p className="mt-2 text-sm text-soft">
//             Product management will appear here.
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

import { formatNaira } from "@/lib/format";

export const dynamic = "force-dynamic";

type ProductMedia = {
  id: string;
  storage_path: string | null;
  alt_text: string | null;
  sort_order: number | null;
};

type ProductRow = {
  id: string;
  name: string;
  description: string | null;
  colour: string | null;
  price: number | null;
  stock_quantity: number | null;
  low_stock_threshold: number | null;
  is_active: boolean | null;
  is_featured: boolean | null;
  created_at: string | null;
  product_media: ProductMedia[] | null;
};

export default async function AdminProductsPage() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const supabase = createClient();
  const adminClient = createAdminClient();

  /* =====================================================
     BUSINESS
  ===================================================== */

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

  /* =====================================================
     PRODUCTS
  ===================================================== */

  const {
    data,
    error,
  } = await supabase
    .from("products")
    .select(`
      id,
      name,
      description,
      colour,
      price,
      stock_quantity,
      low_stock_threshold,
      is_active,
      is_featured,
      created_at,
      product_media (
        id,
        storage_path,
        alt_text,
        sort_order
      )
    `)
    .eq("business_id", businessId)
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    console.error(
      "Admin products query failed:",
      error
    );
  }

  const products =
    (data as ProductRow[] | null) ?? [];

  /* =====================================================
     SUMMARY COUNTS
  ===================================================== */

  const totalProducts = products.length;

  const outOfStock = products.filter(
    (product) =>
      Number(product.stock_quantity ?? 0) === 0
  ).length;

  const lowStock = products.filter(
    (product) => {
      const stock = Number(
        product.stock_quantity ?? 0
      );

      const threshold = Number(
        product.low_stock_threshold ?? 0
      );

      return (
        stock > 0 &&
        threshold > 0 &&
        stock <= threshold
      );
    }
  ).length;

  const inStock =
    totalProducts -
    lowStock -
    outOfStock;

  return (
    <div className="min-h-screen bg-canvas">
      <AdminHeader
        pageTitle="Products"
        subtitle="Manage extensions, prices, stock and shop visibility."
        adminEmail={user.email}
      />

      <main className="mx-auto max-w-7xl p-4 sm:p-5 md:p-8">

        {/* ============================================= */}
        {/* PAGE INTRO                                    */}
        {/* ============================================= */}

        <section className="mb-7">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
            Inventory
          </p>

          <div className="mt-1 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                Shop products
              </h2>

              <p className="mt-1 max-w-xl text-[12.5px] leading-5 text-soft md:text-sm">
                Keep prices, stock levels, images and visibility up to date.
              </p>
            </div>

            <Link
              href="/admin/products/new"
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
              + Add product
            </Link>
          </div>
        </section>

        {/* ============================================= */}
        {/* SUMMARY CARDS                                 */}
        {/* ============================================= */}

        <section className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          <SummaryCard
            label="Total products"
            value={totalProducts}
          />

          <SummaryCard
            label="In stock"
            value={inStock}
          />

          <SummaryCard
            label="Low stock"
            value={lowStock}
            tone="warning"
          />

          <SummaryCard
            label="Out of stock"
            value={outOfStock}
            tone="danger"
          />
        </section>

        {/* ============================================= */}
        {/* PRODUCT LIST                                  */}
        {/* ============================================= */}

        {products.length === 0 ? (
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <EmptyState message="No products have been added yet." />
          </div>
        ) : (
          <>
            {/* DESKTOP */}

            <div className="hidden overflow-hidden rounded-2xl border border-line bg-white shadow-sm md:block">
              <div className="grid grid-cols-[72px_1.5fr_0.9fr_0.8fr_0.8fr_0.8fr_0.8fr] items-center gap-4 border-b border-line bg-canvasDeep px-5 py-3">
                <TableHeading>
                  Image
                </TableHeading>

                <TableHeading>
                  Product
                </TableHeading>

                <TableHeading>
                  Colour
                </TableHeading>

                <TableHeading>
                  Price
                </TableHeading>

                <TableHeading>
                  Stock
                </TableHeading>

                <TableHeading>
                  Visibility
                </TableHeading>

                <TableHeading>
                  Featured
                </TableHeading>
              </div>

              <div className="divide-y divide-line">
                {products.map((product) => (
                  <ProductDesktopRow
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            </div>

            {/* MOBILE */}

            <div className="space-y-3 md:hidden">
              {products.map((product) => (
                <ProductMobileCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

/* =========================================================
   DESKTOP ROW
========================================================= */

function ProductDesktopRow({
  product,
}: {
  product: ProductRow;
}) {
  const stockState =
    getStockState(product);

  const coverImage =
    getCoverImage(product);

  return (
    <Link
      href={`/admin/products/${product.id}`}
      className="
        grid
        grid-cols-[72px_1.5fr_0.9fr_0.8fr_0.8fr_0.8fr_0.8fr]
        items-center
        gap-4
        px-5
        py-4
        transition
        hover:bg-canvasDeep
      "
    >
      {/* IMAGE */}

      <div className="h-14 w-14 overflow-hidden rounded-xl bg-canvasDeep">
        {coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={coverImage}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[9px] text-soft">
            No image
          </div>
        )}
      </div>

      {/* PRODUCT */}

      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-ink">
          {product.name}
        </p>

        <p className="mt-1 truncate text-[10.5px] text-soft">
          {product.description ??
            "No description"}
        </p>
      </div>

      {/* COLOUR */}

      <p className="text-[11.5px] text-soft">
        {product.colour ?? "—"}
      </p>

      {/* PRICE */}

      <p className="font-mono text-[12px] font-bold text-ink">
        {formatNaira(
          Number(product.price ?? 0)
        )}
      </p>

      {/* STOCK */}

      <div>
        <p className="font-mono text-[12px] font-bold text-ink">
          {product.stock_quantity ?? 0}
        </p>

        <StockBadge
          state={stockState}
        />
      </div>

      {/* ACTIVE */}

      <VisibilityBadge
        active={
          product.is_active !== false
        }
      />

      {/* FEATURED */}

      <span
        className={`
          inline-flex
          w-fit
          rounded-full
          px-2.5
          py-1
          font-mono
          text-[8px]
          font-bold
          uppercase
          tracking-wide

          ${
            product.is_featured
              ? "bg-[#D8B07A]/15 text-[#8C632E]"
              : "bg-canvasDeep text-soft"
          }
        `}
      >
        {product.is_featured
          ? "Featured"
          : "No"}
      </span>
    </Link>
  );
}

/* =========================================================
   MOBILE CARD
========================================================= */

function ProductMobileCard({
  product,
}: {
  product: ProductRow;
}) {
  const stockState =
    getStockState(product);

  const coverImage =
    getCoverImage(product);

  return (
    <Link
      href={`/admin/products/${product.id}`}
      className="block rounded-2xl border border-line bg-white p-4 shadow-sm transition active:scale-[0.99]"
    >
      <div className="flex gap-4">

        {/* IMAGE */}

        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-canvasDeep">
          {coverImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={coverImage}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[9px] text-soft">
              No image
            </div>
          )}
        </div>

        {/* MAIN INFO */}

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">
                {product.name}
              </p>

              <p className="mt-1 truncate text-[11px] text-soft">
                {product.colour ?? "No colour"}
              </p>
            </div>

            <p className="shrink-0 font-mono text-[13px] font-bold text-ink">
              {formatNaira(
                Number(product.price ?? 0)
              )}
            </p>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <StockBadge
              state={stockState}
            />

            <VisibilityBadge
              active={
                product.is_active !== false
              }
            />

            {product.is_featured && (
              <span className="rounded-full bg-[#D8B07A]/15 px-2.5 py-1 font-mono text-[8px] font-bold uppercase tracking-wide text-[#8C632E]">
                Featured
              </span>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
            <p className="font-mono text-[9px] uppercase tracking-wide text-soft">
              {product.stock_quantity ?? 0}{" "}
              in stock
            </p>

            <p className="font-mono text-[9px] font-bold uppercase tracking-wide text-wine">
              Manage →
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}

/* =========================================================
   SUMMARY CARD
========================================================= */

function SummaryCard({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: number;
  tone?:
    | "default"
    | "warning"
    | "danger";
}) {
  const toneClass =
    tone === "danger"
      ? "text-wine"
      : tone === "warning"
        ? "text-copper"
        : "text-ink";

  return (
    <div className="rounded-2xl border border-line bg-white p-4 shadow-sm">
      <p className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-soft">
        {label}
      </p>

      <p
        className={`mt-2 font-display text-2xl font-semibold ${toneClass}`}
      >
        {value}
      </p>
    </div>
  );
}

/* =========================================================
   STOCK BADGE
========================================================= */

function StockBadge({
  state,
}: {
  state:
    | "in_stock"
    | "low_stock"
    | "out_of_stock";
}) {
  const styles = {
    in_stock:
      "bg-[#3E6B4A]/10 text-[#3E6B4A]",
    low_stock:
      "bg-[#D8B07A]/15 text-[#8C632E]",
    out_of_stock:
      "bg-wine/10 text-wine",
  };

  const labels = {
    in_stock: "In stock",
    low_stock: "Low stock",
    out_of_stock: "Out of stock",
  };

  return (
    <span
      className={`
        mt-1
        inline-flex
        rounded-full
        px-2
        py-1
        font-mono
        text-[8px]
        font-bold
        uppercase
        tracking-wide
        ${styles[state]}
      `}
    >
      {labels[state]}
    </span>
  );
}

/* =========================================================
   VISIBILITY BADGE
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
        w-fit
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
        ? "Active"
        : "Hidden"}
    </span>
  );
}

/* =========================================================
   TABLE HEADING
========================================================= */

function TableHeading({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-soft">
      {children}
    </div>
  );
}

/* =========================================================
   HELPERS
========================================================= */

function getStockState(
  product: ProductRow
):
  | "in_stock"
  | "low_stock"
  | "out_of_stock" {
  const stock = Number(
    product.stock_quantity ?? 0
  );

  const threshold = Number(
    product.low_stock_threshold ?? 0
  );

  if (stock === 0) {
    return "out_of_stock";
  }

  if (
    threshold > 0 &&
    stock <= threshold
  ) {
    return "low_stock";
  }

  return "in_stock";
}

function getCoverImage(
  product: ProductRow
) {
  const sorted =
    [...(product.product_media ?? [])]
      .filter(
        (media) =>
          !!media.storage_path
      )
      .sort(
        (a, b) =>
          Number(a.sort_order ?? 0) -
          Number(b.sort_order ?? 0)
      );

  return (
    sorted[0]?.storage_path ??
    null
  );
}