// import AdminHeader from "@/components/admin/AdminHeader";

// export default function AdminBookingsPage() {
//   return (
//     <div>
//       <AdminHeader
//         pageTitle="Bookings"
//         subtitle="Review appointments, customer requests and booking status."
//       />

//       <main className="p-5 md:p-8">
//         <div className="rounded-2xl border border-line bg-white p-6">
//           <h2 className="font-display text-xl font-semibold text-ink">
//             Bookings
//           </h2>

//           <p className="mt-2 text-sm text-soft">
//             Booking management will appear here.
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

type BookingRow = {
  id: string;
  full_name: string;
  whatsapp_number: string;
  preferred_date: string | null;
  preferred_time: string | null;
  preferred_length: string | null;
  preferred_colour: string | null;
  service_type: string | null;
  status: string | null;
  deposit_status: string | null;
  deposit_amount: number | null;
  created_at: string | null;
};

export default async function AdminBookingsPage() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const supabase = createClient();
  const adminClient = createAdminClient();

  /* ==========================================
     ADMIN BUSINESS
  ========================================== */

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

  /* ==========================================
     BOOKINGS
  ========================================== */

  const {
    data,
    error,
  } = await supabase
    .from("bookings")
    .select(`
      id,
      full_name,
      whatsapp_number,
      preferred_date,
      preferred_time,
      preferred_length,
      preferred_colour,
      service_type,
      status,
      deposit_status,
      deposit_amount,
      created_at
    `)
    .eq(
      "business_id",
      membership.business_id
    )
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    console.error(
      "Admin bookings query:",
      error
    );
  }

  const bookings =
    (data as BookingRow[] | null) ?? [];

  /* ==========================================
     COUNTS
  ========================================== */

  const pendingCount =
    bookings.filter((booking) =>
      [
        "requested",
        "pending",
      ].includes(
        booking.status ?? ""
      )
    ).length;

  const confirmedCount =
    bookings.filter(
      (booking) =>
        booking.status ===
        "confirmed"
    ).length;

  const completedCount =
    bookings.filter(
      (booking) =>
        booking.status ===
        "completed"
    ).length;

  return (
    <div className="min-h-screen bg-canvas">
      <AdminHeader
        pageTitle="Bookings"
        subtitle="Manage appointment requests and customer visits."
        adminEmail={user.email}
      />

      <main className="mx-auto max-w-7xl p-4 sm:p-5 md:p-8">

        {/* =====================================
            HEADING
        ====================================== */}

        <section className="mb-7">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
            Appointments
          </p>

          <h2 className="mt-1 font-display text-2xl font-semibold text-ink md:text-3xl">
            Booking requests
          </h2>

          <p className="mt-1 max-w-2xl text-[12.5px] leading-5 text-soft md:text-sm">
            See who wants an
            appointment, review
            their requested date
            and manage each
            booking through to
            completion.
          </p>
        </section>

        {/* =====================================
            SUMMARY
        ====================================== */}

        <section className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <SummaryCard
            label="Total"
            value={
              bookings.length
            }
          />

          <SummaryCard
            label="Pending"
            value={
              pendingCount
            }
            attention={
              pendingCount > 0
            }
          />

          <SummaryCard
            label="Confirmed"
            value={
              confirmedCount
            }
          />

          <SummaryCard
            label="Completed"
            value={
              completedCount
            }
          />
        </section>

        {/* =====================================
            BOOKINGS
        ====================================== */}

        {bookings.length === 0 ? (
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <EmptyState message="No booking requests yet." />
          </div>
        ) : (
          <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">

            {/* DESKTOP HEADER */}

            <div className="hidden grid-cols-[1.3fr_1fr_1fr_.8fr_auto] gap-4 border-b border-line bg-canvas px-5 py-3 md:grid">
              <TableHeading>
                Customer
              </TableHeading>

              <TableHeading>
                Service
              </TableHeading>

              <TableHeading>
                Requested date
              </TableHeading>

              <TableHeading>
                Status
              </TableHeading>

              <span />
            </div>

            <div>
              {bookings.map(
                (booking) => (
                  <BookingRowItem
                    key={
                      booking.id
                    }
                    booking={
                      booking
                    }
                  />
                )
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

/* =========================================================
   BOOKING ROW
========================================================= */

function BookingRowItem({
  booking,
}: {
  booking: BookingRow;
}) {
  return (
    <Link
      href={`/admin/bookings/${booking.id}`}
      className="
        block
        border-b
        border-line
        p-5
        transition
        last:border-b-0
        hover:bg-canvas/60

        md:grid
        md:grid-cols-[1.3fr_1fr_1fr_.8fr_auto]
        md:items-center
        md:gap-4
      "
    >
      {/* CUSTOMER */}

      <div>
        <p className="text-sm font-semibold text-ink">
          {booking.full_name}
        </p>

        <p className="mt-1 text-[10.5px] text-soft">
          {
            booking.whatsapp_number
          }
        </p>
      </div>

      {/* SERVICE */}

      <div className="mt-4 md:mt-0">
        <MobileLabel>
          Service
        </MobileLabel>

        <p className="text-[12px] text-ink">
          {booking.service_type ??
            "Not specified"}
        </p>

        {booking.preferred_length && (
          <p className="mt-0.5 text-[10px] text-soft">
            {
              booking.preferred_length
            }
          </p>
        )}
      </div>

      {/* DATE */}

      <div className="mt-4 md:mt-0">
        <MobileLabel>
          Requested date
        </MobileLabel>

        <p className="text-[12px] text-ink">
          {formatDate(
            booking.preferred_date
          )}
        </p>

        {booking.preferred_time && (
          <p className="mt-0.5 text-[10px] text-soft">
            {
              booking.preferred_time
            }
          </p>
        )}
      </div>

      {/* STATUS */}

      <div className="mt-4 md:mt-0">
        <MobileLabel>
          Status
        </MobileLabel>

        <BookingStatus
          status={
            booking.status
          }
        />
      </div>

      {/* MANAGE */}

      <div className="mt-4 md:mt-0">
        <span className="font-mono text-[8px] font-bold uppercase tracking-wide text-wine">
          Manage →
        </span>
      </div>
    </Link>
  );
}

/* =========================================================
   STATUS
========================================================= */

function BookingStatus({
  status,
}: {
  status: string | null;
}) {
  const value =
    status ?? "requested";

  let styles =
    "bg-canvasDeep text-soft";

  if (
    value === "requested" ||
    value === "pending"
  ) {
    styles =
      "bg-[#D8B07A]/15 text-[#8C632E]";
  }

  if (value === "confirmed") {
    styles =
      "bg-[#3E6B4A]/10 text-[#3E6B4A]";
  }

  if (value === "completed") {
    styles =
      "bg-ink/10 text-ink";
  }

  if (
    value === "cancelled" ||
    value === "declined"
  ) {
    styles =
      "bg-wine/10 text-wine";
  }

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
        ${styles}
      `}
    >
      {value.replaceAll(
        "_",
        " "
      )}
    </span>
  );
}

/* =========================================================
   SUMMARY
========================================================= */

function SummaryCard({
  label,
  value,
  attention = false,
}: {
  label: string;
  value: number;
  attention?: boolean;
}) {
  return (
    <div
      className={`
        rounded-2xl
        border
        p-4
        shadow-sm

        ${
          attention
            ? "border-[#D8B07A]/50 bg-[#D8B07A]/5"
            : "border-line bg-white"
        }
      `}
    >
      <p className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-soft">
        {label}
      </p>

      <p className="mt-2 font-display text-2xl font-semibold text-ink">
        {value}
      </p>
    </div>
  );
}

function TableHeading({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <span className="font-mono text-[8px] font-bold uppercase tracking-[0.15em] text-soft">
      {children}
    </span>
  );
}

function MobileLabel({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <p className="mb-1 font-mono text-[8px] font-bold uppercase tracking-wide text-soft md:hidden">
      {children}
    </p>
  );
}

function formatDate(
  value: string | null
) {
  if (!value) {
    return "Not specified";
  }

  const date = new Date(
    `${value}T00:00:00`
  );

  if (
    Number.isNaN(
      date.getTime()
    )
  ) {
    return value;
  }

  return new Intl.DateTimeFormat(
    "en-NG",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  ).format(date);
}