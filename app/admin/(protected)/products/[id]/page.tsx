import Link from "next/link";
import { notFound } from "next/navigation";

import {
  createClient,
  createAdminClient,
} from "@/lib/supabase/server";

import { getCurrentUser } from "@/lib/admin/auth";

import AdminHeader from "@/components/admin/AdminHeader";
import EditProductForm from "@/components/admin/EditProductForm";

export const dynamic =
  "force-dynamic";

export default async function AdminProductDetailPage({
  params,
}: {
  params: {
    id: string;
  };
}) {
  const user =
    await getCurrentUser();

  if (!user) {
    return null;
  }

  const supabase =
    createClient();

  const adminClient =
    createAdminClient();

  /* BUSINESS */

  const {
    data: membership,
  } = await adminClient
    .from("business_admins")
    .select("business_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (
    !membership?.business_id
  ) {
    return (
      <div className="p-6 text-sm text-wine">
        Could not determine
        the admin business.
      </div>
    );
  }

  /* PRODUCT */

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

      product_media (
        id,
        storage_path,
        sort_order
      )
    `)
    .eq(
      "business_id",
      membership.business_id
    )
    .eq("id", params.id)
    .maybeSingle();

  if (error) {
    console.error(
      "Admin product query:",
      error
    );
  }

  if (!data) {
    notFound();
  }

  const media =
    [...(data.product_media ??
      [])].sort(
      (a, b) =>
        Number(
          a.sort_order ?? 0
        ) -
        Number(
          b.sort_order ?? 0
        )
    );

  const imageUrl =
    media[0]
      ?.storage_path ??
    null;

  return (
    <div className="min-h-screen bg-canvas">
      <AdminHeader
        pageTitle="Edit product"
        subtitle="Update product details, pricing, stock and visibility."
        adminEmail={user.email}
      />

      <main className="mx-auto max-w-4xl p-4 sm:p-5 md:p-8">

        <Link
          href="/admin/products"
          className="font-mono text-[9px] font-bold uppercase tracking-wide text-soft transition hover:text-wine"
        >
          ← Back to products
        </Link>

        <section className="mb-7 mt-5">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
            Inventory
          </p>

          <h2 className="mt-1 font-display text-2xl font-semibold text-ink md:text-3xl">
            {data.name}
          </h2>

          <p className="mt-1 text-[12.5px] leading-5 text-soft">
            Changes saved here
            update Syd&apos;s shop
            inventory.
          </p>
        </section>

        <EditProductForm
          product={{
            id: data.id,

            name:
              data.name,

            description:
              data.description,

            colour:
              data.colour,

            price:
              data.price,

            stock_quantity:
              data.stock_quantity,

            low_stock_threshold:
              data.low_stock_threshold,

            is_active:
              data.is_active,

            is_featured:
              data.is_featured,

            image_url:
              imageUrl,
          }}
        />
      </main>
    </div>
  );
}