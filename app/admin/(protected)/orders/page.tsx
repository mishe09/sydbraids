// // "use server";

// // import { createClient } from "@/lib/supabase/server";
// // import type { CreateOrderInput } from "@/types/database";

// // export async function createOrder(input: CreateOrderInput) {
// //   const supabase = createClient();

// //   const { data: order, error: orderError } = await supabase
// //     .from("orders")
// //     .insert({
// //       business_id: input.business_id,
// //       customer_name: input.customer_name,
// //       whatsapp_number: input.whatsapp_number,
// //       fulfillment_type: input.fulfillment_type,
// //       delivery_address: input.delivery_address ?? null,
// //       delivery_area: input.delivery_area ?? null,
// //       delivery_note: input.delivery_note ?? null,
// //       total_amount: input.total_amount,
// //       wants_braiding: input.wants_braiding,
// //       requested_service_id: input.requested_service_id ?? null,
// //       preferred_appointment_date: input.preferred_appointment_date ?? null,
// //       notes: input.notes ?? null,
// //       order_status: "requested",
// //       payment_status: "pending",
// //     })
// //     .select()
// //     .single();

// //   if (orderError || !order) {
// //     console.error("createOrder: failed to insert order", orderError);
// //     return { success: false as const, error: orderError?.message ?? "Could not save order" };
// //   }

// //   const itemsPayload = input.items.map((item) => ({
// //     order_id: order.id,
// //     product_id: item.product_id,
// //     product_name_snapshot: item.product_name_snapshot,
// //     unit_price: item.unit_price,
// //     quantity: item.quantity,
// //     line_total: item.line_total,
// //   }));

// //   const { error: itemsError } = await supabase.from("order_items").insert(itemsPayload);

// //   if (itemsError) {
// //     console.error("createOrder: failed to insert order_items", itemsError);
// //     return { success: false as const, error: itemsError.message };
// //   }

// //   return { success: true as const, orderId: order.id as string };
// // }


// "use server";

// import { createClient } from "@/lib/supabase/server";
// import type { CreateOrderInput } from "@/types/database";

// export async function createOrder(input: CreateOrderInput) {
//   const supabase = createClient();

//   // Generate the order ID ourselves.
//   // This means we do not need to SELECT the order after inserting it.
//   const orderId = crypto.randomUUID();

//   // -----------------------------------
//   // 1. CREATE THE ORDER
//   // -----------------------------------

//   const { error: orderError } = await supabase
//     .from("orders")
//     .insert({
//       id: orderId,

//       business_id: input.business_id,

//       customer_name: input.customer_name,

//       whatsapp_number: input.whatsapp_number,

//       fulfillment_type: input.fulfillment_type,

//       delivery_address:
//         input.delivery_address ?? null,

//       delivery_area:
//         input.delivery_area ?? null,

//       delivery_note:
//         input.delivery_note ?? null,

//       total_amount: input.total_amount,

//       // Shop purchase only.
//       // Braiding is handled separately through the booking system.
//       wants_braiding: false,

//       requested_service_id: null,

//       preferred_appointment_date: null,

//       notes: input.notes ?? null,

//       order_status: "requested",

//       payment_status: "pending",
//     });

//   if (orderError) {
//     console.error(
//       "createOrder: failed to insert order",
//       orderError
//     );

//     return {
//       success: false as const,
//       error:
//         orderError.message ??
//         "Could not save order"
//     };
//   }

//   // -----------------------------------
//   // 2. CREATE ORDER ITEMS
//   // -----------------------------------

//   const itemsPayload = input.items.map(
//     (item) => ({
//       order_id: orderId,

//       product_id: item.product_id,

//       product_name_snapshot:
//         item.product_name_snapshot,

//       unit_price: item.unit_price,

//       quantity: item.quantity,

//       line_total: item.line_total
//     })
//   );

//   const { error: itemsError } =
//     await supabase
//       .from("order_items")
//       .insert(itemsPayload);

//   if (itemsError) {
//     console.error(
//       "createOrder: failed to insert order_items",
//       itemsError
//     );

//     return {
//       success: false as const,
//       error: itemsError.message
//     };
//   }

//   // -----------------------------------
//   // 3. SUCCESS
//   // -----------------------------------

//   return {
//     success: true as const,
//     orderId
//   };
// }

// import AdminHeader from "@/components/admin/AdminHeader";

// export default function AdminOrdersPage() {
//   return (
//     <div>
//       <AdminHeader
//         pageTitle="Orders"
//         subtitle="Manage customer orders, payment status and fulfillment."
//       />

//       <div className="p-5 md:p-8">
//         <div className="rounded-2xl border border-line bg-white p-6">
//           <h2 className="font-display text-xl font-semibold text-ink">
//             Orders
//           </h2>

//           <p className="mt-2 text-sm text-soft">
//             Customer order management will appear here.
//           </p>
//         </div>
//       </div>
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
import OrderStatusBadge from "@/components/admin/OrderStatusBadge";
import PaymentStatusBadge from "@/components/admin/PaymentStatusBadge";
import EmptyState from "@/components/admin/EmptyState";

import { formatNaira } from "@/lib/format";

export const dynamic = "force-dynamic";

type SearchParams = {
  status?: string;
  payment?: string;
  fulfillment?: string;
};

type OrderRow = {
  id: string;
  customer_name: string | null;
  whatsapp_number: string | null;
  total_amount: number | null;
  fulfillment_type: string | null;
  order_status: string | null;
  payment_status: string | null;
  created_at: string | null;
  order_items:
    | {
        product_name_snapshot: string | null;
        quantity: number | null;
      }[]
    | null;
};

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const supabase = createClient();
  const adminClient = createAdminClient();

  /* =============================================
     ADMIN BUSINESS
  ============================================== */

  const { data: membership } = await adminClient
    .from("business_admins")
    .select("business_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!membership?.business_id) {
    return (
      <div className="p-6 text-sm text-wine">
        Could not determine the admin business.
      </div>
    );
  }

  const businessId = membership.business_id;

  /* =============================================
     FILTERS
  ============================================== */

  const statusFilter = searchParams.status ?? "all";
  const paymentFilter = searchParams.payment ?? "all";
  const fulfillmentFilter =
    searchParams.fulfillment ?? "all";

  let query = supabase
    .from("orders")
    .select(`
      id,
      customer_name,
      whatsapp_number,
      total_amount,
      fulfillment_type,
      order_status,
      payment_status,
      created_at,
      order_items (
        product_name_snapshot,
        quantity
      )
    `)
    .eq("business_id", businessId)
    .order("created_at", {
      ascending: false,
    });

  if (statusFilter !== "all") {
    query = query.eq(
      "order_status",
      statusFilter
    );
  }

  if (paymentFilter !== "all") {
    query = query.eq(
      "payment_status",
      paymentFilter
    );
  }

  if (fulfillmentFilter !== "all") {
    query = query.eq(
      "fulfillment_type",
      fulfillmentFilter
    );
  }

  const { data, error } = await query;

  if (error) {
    console.error(
      "Admin orders query failed:",
      error
    );
  }

  const orders =
    (data as OrderRow[] | null) ?? [];

  return (
    <div className="min-h-screen bg-canvas">
      <AdminHeader
        pageTitle="Orders"
        subtitle="Review customer orders, payments and fulfillment."
        adminEmail={user.email}
      />

      <main className="mx-auto max-w-7xl p-4 sm:p-5 md:p-8">

        {/* =========================================
            PAGE INTRO
        ========================================== */}

        <section className="mb-7">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
            Sales
          </p>

          <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                Customer orders
              </h2>

              <p className="mt-1 text-[12.5px] leading-5 text-soft md:text-sm">
                Review new orders, confirm payments
                and follow each order through to
                completion.
              </p>
            </div>

            <div className="font-mono text-[10px] font-bold uppercase tracking-wide text-soft">
              {orders.length}{" "}
              {orders.length === 1
                ? "order"
                : "orders"}
            </div>
          </div>
        </section>

        {/* =========================================
            ORDER STATUS FILTERS
        ========================================== */}

        <section className="mb-4">
          <p className="mb-2 font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-soft">
            Order status
          </p>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {[
              ["all", "All"],
              ["requested", "Requested"],
              ["confirmed", "Confirmed"],
              ["ready", "Ready"],
              ["completed", "Completed"],
              ["cancelled", "Cancelled"],
            ].map(([value, label]) => (
              <FilterLink
                key={value}
                label={label}
                active={
                  statusFilter === value
                }
                href={buildFilterUrl({
                  status: value,
                  payment: paymentFilter,
                  fulfillment:
                    fulfillmentFilter,
                })}
              />
            ))}
          </div>
        </section>

        {/* =========================================
            PAYMENT + FULFILLMENT FILTERS
        ========================================== */}

        <section className="mb-7 flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-soft">
              Payment
            </p>

            <div className="flex gap-2">
              {[
                ["all", "All"],
                ["pending", "Pending"],
                ["paid", "Paid"],
              ].map(([value, label]) => (
                <FilterLink
                  key={value}
                  label={label}
                  active={
                    paymentFilter === value
                  }
                  href={buildFilterUrl({
                    status: statusFilter,
                    payment: value,
                    fulfillment:
                      fulfillmentFilter,
                  })}
                />
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-soft">
              Fulfillment
            </p>

            <div className="flex gap-2">
              {[
                ["all", "All"],
                ["pickup", "Pickup"],
                ["delivery", "Delivery"],
              ].map(([value, label]) => (
                <FilterLink
                  key={value}
                  label={label}
                  active={
                    fulfillmentFilter ===
                    value
                  }
                  href={buildFilterUrl({
                    status: statusFilter,
                    payment: paymentFilter,
                    fulfillment: value,
                  })}
                />
              ))}
            </div>
          </div>
        </section>

        {/* =========================================
            ORDERS
        ========================================== */}

        {orders.length === 0 ? (
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <EmptyState message="No orders match these filters." />
          </div>
        ) : (
          <>
            {/* =====================================
                DESKTOP TABLE
            ====================================== */}

            <div className="hidden overflow-hidden rounded-2xl border border-line bg-white shadow-sm md:block">
              <div className="grid grid-cols-[1.4fr_1fr_0.8fr_0.9fr_0.9fr_0.8fr] gap-4 border-b border-line bg-canvasDeep px-5 py-3">
                <TableHeading>
                  Customer
                </TableHeading>

                <TableHeading>
                  Order
                </TableHeading>

                <TableHeading>
                  Total
                </TableHeading>

                <TableHeading>
                  Fulfillment
                </TableHeading>

                <TableHeading>
                  Status
                </TableHeading>

                <TableHeading>
                  Payment
                </TableHeading>
              </div>

              <div className="divide-y divide-line">
                {orders.map((order) => (
                  <OrderDesktopRow
                    key={order.id}
                    order={order}
                  />
                ))}
              </div>
            </div>

            {/* =====================================
                MOBILE CARDS
            ====================================== */}

            <div className="space-y-3 md:hidden">
              {orders.map((order) => (
                <OrderMobileCard
                  key={order.id}
                  order={order}
                />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

/* =================================================
   ORDER ROW
================================================= */

function OrderDesktopRow({
  order,
}: {
  order: OrderRow;
}) {
  const firstItem =
    order.order_items?.[0];

  const additional =
    Math.max(
      (order.order_items?.length ?? 0) - 1,
      0
    );

  return (
    <Link
      href={`/admin/orders/${order.id}`}
      className="grid grid-cols-[1.4fr_1fr_0.8fr_0.9fr_0.9fr_0.8fr] items-center gap-4 px-5 py-4 transition hover:bg-canvasDeep"
    >
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-ink">
          {order.customer_name ??
            "Customer"}
        </p>

        <p className="mt-1 truncate text-[10.5px] text-soft">
          {order.whatsapp_number ??
            "No WhatsApp number"}
        </p>
      </div>

      <div className="min-w-0">
        <p className="truncate text-[12px] font-medium text-ink">
          {firstItem?.product_name_snapshot ??
            "Order"}
        </p>

        {additional > 0 && (
          <p className="mt-1 text-[10px] text-soft">
            +{additional} more
          </p>
        )}
      </div>

      <p className="font-mono text-[12px] font-bold text-ink">
        {formatNaira(
          Number(order.total_amount ?? 0)
        )}
      </p>

      <p className="text-[11px] capitalize text-soft">
        {order.fulfillment_type ?? "—"}
      </p>

      <div>
        <OrderStatusBadge
          status={
            order.order_status ??
            "requested"
          }
        />
      </div>

      <div>
        <PaymentStatusBadge
          status={
            order.payment_status ??
            "pending"
          }
        />
      </div>
    </Link>
  );
}

/* =================================================
   MOBILE CARD
================================================= */

function OrderMobileCard({
  order,
}: {
  order: OrderRow;
}) {
  const firstItem =
    order.order_items?.[0];

  const additional =
    Math.max(
      (order.order_items?.length ?? 0) - 1,
      0
    );

  return (
    <Link
      href={`/admin/orders/${order.id}`}
      className="block rounded-2xl border border-line bg-white p-4 shadow-sm transition active:scale-[0.99]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">
            {order.customer_name ??
              "Customer"}
          </p>

          <p className="mt-1 truncate text-[11px] text-soft">
            {firstItem?.product_name_snapshot ??
              "Order"}

            {additional > 0
              ? ` +${additional} more`
              : ""}
          </p>
        </div>

        <p className="shrink-0 font-mono text-[13px] font-bold text-ink">
          {formatNaira(
            Number(order.total_amount ?? 0)
          )}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <OrderStatusBadge
          status={
            order.order_status ??
            "requested"
          }
        />

        <PaymentStatusBadge
          status={
            order.payment_status ??
            "pending"
          }
        />
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
        <span className="font-mono text-[9px] uppercase tracking-wide text-soft">
          {order.fulfillment_type ??
            "—"}
        </span>

        <span className="font-mono text-[9px] font-bold uppercase tracking-wide text-wine">
          Open order →
        </span>
      </div>
    </Link>
  );
}

/* =================================================
   FILTER
================================================= */

function FilterLink({
  label,
  href,
  active,
}: {
  label: string;
  href: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`
        shrink-0
        rounded-full
        border
        px-3
        py-2
        font-mono
        text-[9px]
        font-bold
        uppercase
        tracking-wide
        transition

        ${
          active
            ? "border-ink bg-ink text-white"
            : "border-line bg-white text-soft hover:border-ink/30 hover:text-ink"
        }
      `}
    >
      {label}
    </Link>
  );
}

/* =================================================
   TABLE HEADING
================================================= */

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

/* =================================================
   FILTER URL
================================================= */

function buildFilterUrl({
  status,
  payment,
  fulfillment,
}: {
  status: string;
  payment: string;
  fulfillment: string;
}) {
  const params =
    new URLSearchParams();

  if (status !== "all") {
    params.set("status", status);
  }

  if (payment !== "all") {
    params.set("payment", payment);
  }

  if (fulfillment !== "all") {
    params.set(
      "fulfillment",
      fulfillment
    );
  }

  const query = params.toString();

  return query
    ? `/admin/orders?${query}`
    : "/admin/orders";
}