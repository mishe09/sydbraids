import Link from "next/link";
import { notFound } from "next/navigation";

import {
  createClient,
  createAdminClient,
} from "@/lib/supabase/server";

import { getCurrentUser } from "@/lib/admin/auth";

import AdminHeader from "@/components/admin/AdminHeader";
import EditServiceForm from "@/components/admin/EditServiceForm";

export const dynamic = "force-dynamic";

export default async function AdminServiceDetailPage({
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

  const {
    data: membership,
  } = await adminClient
    .from("business_admins")
    .select("business_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!membership?.business_id) {
    return (
      <div className="p-6 text-sm text-wine">
        Could not determine admin business.
      </div>
    );
  }

  const {
    data: service,
    error,
  } = await supabase
    .from("services")
    .select(`
      id,
      name,
      description,
      estimated_duration_min,
      estimated_duration_max,
      available_lengths,
      home_service_available,
      is_active,
      is_featured
    `)
    .eq(
      "business_id",
      membership.business_id
    )
    .eq("id", params.id)
    .maybeSingle();

  if (error) {
    console.error(
      "Admin service query:",
      error
    );
  }

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-canvas">
      <AdminHeader
        pageTitle="Edit service"
        subtitle="Update what customers see and can request."
        adminEmail={user.email}
      />

      <main className="mx-auto max-w-4xl p-4 sm:p-5 md:p-8">
        <Link
          href="/admin/services"
          className="font-mono text-[9px] font-bold uppercase tracking-wide text-soft transition hover:text-wine"
        >
          ← Back to services
        </Link>

        <section className="mb-7 mt-5">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
            Braiding
          </p>

          <h2 className="mt-1 font-display text-2xl font-semibold text-ink md:text-3xl">
            {service.name}
          </h2>

          <p className="mt-1 text-[12.5px] leading-5 text-soft">
            Keep this service information accurate
            for customers and booking requests.
          </p>
        </section>

        <EditServiceForm
          service={service}
        />
      </main>
    </div>
  );
}