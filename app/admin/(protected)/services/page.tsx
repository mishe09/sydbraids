// import AdminHeader from "@/components/admin/AdminHeader";

// export default function AdminServicesPage() {
//   return (
//     <div>
//       <AdminHeader
//         pageTitle="Services"
//         subtitle="Manage braiding services and the styles available to customers."
//       />

//       <main className="p-5 md:p-8">
//         <div className="rounded-2xl border border-line bg-white p-6">
//           <h2 className="font-display text-xl font-semibold text-ink">
//             Services
//           </h2>

//           <p className="mt-2 text-sm text-soft">
//             Service management will appear here.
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

type ServiceRow = {
  id: string;
  name: string;
  description: string | null;
  estimated_duration_min: number | null;
  estimated_duration_max: number | null;
  available_lengths: string[] | null;
  home_service_available: boolean | null;
  is_active: boolean | null;
  is_featured: boolean | null;
  created_at: string | null;
};

export default async function AdminServicesPage() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const supabase = createClient();
  const adminClient = createAdminClient();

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
        Could not determine admin business.
      </div>
    );
  }

  const businessId = membership.business_id;

  const {
    data,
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
      is_featured,
      created_at
    `)
    .eq("business_id", businessId)
    .order("name");

  if (error) {
    console.error(
      "Admin services query:",
      error
    );
  }

  const services =
    (data as ServiceRow[] | null) ?? [];

  const activeCount =
    services.filter(
      (service) => service.is_active !== false
    ).length;

  const featuredCount =
    services.filter(
      (service) => service.is_featured === true
    ).length;

  return (
    <div className="min-h-screen bg-canvas">
      <AdminHeader
        pageTitle="Services"
        subtitle="Manage the braiding services customers can request."
        adminEmail={user.email}
      />

      <main className="mx-auto max-w-7xl p-4 sm:p-5 md:p-8">

        <section className="mb-7">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
            Braiding
          </p>

          <h2 className="mt-1 font-display text-2xl font-semibold text-ink md:text-3xl">
            Services
          </h2>

          <p className="mt-1 max-w-xl text-[12.5px] leading-5 text-soft md:text-sm">
            Update service descriptions, duration,
            availability and what customers can book.
          </p>
        </section>

        <section className="mb-8 grid grid-cols-3 gap-3">
          <SummaryCard
            label="Total services"
            value={services.length}
          />

          <SummaryCard
            label="Active"
            value={activeCount}
          />

          <SummaryCard
            label="Featured"
            value={featuredCount}
          />
        </section>

        {services.length === 0 ? (
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <EmptyState message="No services have been added yet." />
          </div>
        ) : (
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
              />
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

function ServiceCard({
  service,
}: {
  service: ServiceRow;
}) {
  const duration =
    service.estimated_duration_min &&
    service.estimated_duration_max
      ? `${service.estimated_duration_min}–${service.estimated_duration_max} min`
      : service.estimated_duration_min
        ? `${service.estimated_duration_min} min`
        : "Duration not set";

  return (
    <Link
      href={`/admin/services/${service.id}`}
      className="rounded-2xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display text-xl font-semibold text-ink">
            {service.name}
          </p>

          <p className="mt-2 line-clamp-3 text-[11.5px] leading-5 text-soft">
            {service.description ??
              "No description added yet."}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-3 text-[11px]">
        <DetailRow
          label="Duration"
          value={duration}
        />

        <DetailRow
          label="Lengths"
          value={
            service.available_lengths?.length
              ? service.available_lengths.join(", ")
              : "Not specified"
          }
        />

        <DetailRow
          label="Home service"
          value={
            service.home_service_available
              ? "Available"
              : "Not available"
          }
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <StatusBadge
          active={service.is_active !== false}
          activeLabel="Active"
          inactiveLabel="Hidden"
        />

        {service.is_featured && (
          <span className="rounded-full bg-[#D8B07A]/15 px-2.5 py-1 font-mono text-[8px] font-bold uppercase tracking-wide text-[#8C632E]">
            Featured
          </span>
        )}
      </div>

      <div className="mt-5 border-t border-line pt-3">
        <span className="font-mono text-[9px] font-bold uppercase tracking-wide text-wine">
          Edit service →
        </span>
      </div>
    </Link>
  );
}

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

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="font-mono text-[8px] font-bold uppercase tracking-wide text-soft">
        {label}
      </span>

      <span className="text-right text-[11px] text-ink">
        {value}
      </span>
    </div>
  );
}

function StatusBadge({
  active,
  activeLabel,
  inactiveLabel,
}: {
  active: boolean;
  activeLabel: string;
  inactiveLabel: string;
}) {
  return (
    <span
      className={`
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
        ? activeLabel
        : inactiveLabel}
    </span>
  );
}