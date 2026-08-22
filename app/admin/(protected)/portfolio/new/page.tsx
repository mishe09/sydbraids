import {
  createAdminClient,
} from "@/lib/supabase/server";

import { getCurrentUser } from "@/lib/admin/auth";

import NewPortfolioForm from "@/components/admin/NewPortfolioForm";

export const dynamic = "force-dynamic";

export default async function NewPortfolioPage() {
  const user = await getCurrentUser();

  if (!user) return null;

  const adminClient = createAdminClient();

  const { data: membership } = await adminClient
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

  const { data: services } = await adminClient
    .from("services")
    .select("id, name")
    .eq("business_id", membership.business_id)
    .eq("is_active", true)
    .order("name");

  return (
    <NewPortfolioForm
      services={services ?? []}
      adminEmail={user.email}
    />
  );
}