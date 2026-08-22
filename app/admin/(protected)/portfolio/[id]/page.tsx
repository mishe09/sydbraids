import Link from "next/link";
import { notFound } from "next/navigation";

import {
  createClient,
  createAdminClient,
} from "@/lib/supabase/server";

import { getCurrentUser } from "@/lib/admin/auth";

import AdminHeader from "@/components/admin/AdminHeader";
import EditPortfolioForm from "@/components/admin/EditPortfolioForm";

export const dynamic = "force-dynamic";

export default async function AdminPortfolioDetailPage({
  params,
}: {
  params: {
    id: string;
  };
}) {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const supabase = createClient();
  const adminClient = createAdminClient();

  /* BUSINESS */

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
        Could not load admin membership:{" "}
        {membershipError.message}
      </div>
    );
  }

  if (!membership?.business_id) {
    return (
      <div className="p-6 text-sm text-wine">
        Could not determine admin business.
      </div>
    );
  }

  const businessId =
    membership.business_id;

  /* PORTFOLIO ITEM */

  const {
    data: item,
    error: itemError,
  } = await supabase
    .from("portfolio_items")
    .select(`
      id,
      title,
      description,
      service_id,
      cover_image_url,
      image_urls,
      is_featured,
      is_active,
      sort_order
    `)
    .eq("business_id", businessId)
    .eq("id", params.id)
    .maybeSingle();

  if (itemError) {
    console.error(
      "Portfolio item query:",
      itemError
    );
  }

  if (!item) {
    notFound();
  }

  /* SERVICES */

  const {
    data: services,
    error: servicesError,
  } = await supabase
    .from("services")
    .select("id, name")
    .eq("business_id", businessId)
    .order("name");

  if (servicesError) {
    console.error(
      "Services query:",
      servicesError
    );
  }

  const imageUrls =
    item.image_urls?.length
      ? item.image_urls
      : item.cover_image_url
        ? [item.cover_image_url]
        : [];

  return (
    <div className="min-h-screen bg-canvas">
      <AdminHeader
        pageTitle="Edit portfolio"
        subtitle="Update the look, images and linked service."
        adminEmail={user.email}
      />

      <main className="mx-auto max-w-4xl p-4 sm:p-5 md:p-8">
        <Link
          href="/admin/portfolio"
          className="font-mono text-[9px] font-bold uppercase tracking-wide text-soft transition hover:text-wine"
        >
          ← Back to portfolio
        </Link>

        <section className="mb-7 mt-5">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
            Gallery
          </p>

          <h2 className="mt-1 font-display text-2xl font-semibold text-ink md:text-3xl">
            {item.title}
          </h2>

          <p className="mt-1 text-[12.5px] leading-5 text-soft">
            Changes saved here update the
            public Syd Braids portfolio.
          </p>
        </section>

        <EditPortfolioForm
          item={{
            id: item.id,
            title: item.title,
            description:
              item.description,
            service_id:
              item.service_id,
            image_urls:
              imageUrls,
            is_featured:
              item.is_featured === true,
            is_active:
              item.is_active !== false,
            sort_order:
              Number(
                item.sort_order ?? 0
              ),
          }}
          services={services ?? []}
        />
      </main>
    </div>
  );
}