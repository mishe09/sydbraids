import Link from "next/link";
import { notFound } from "next/navigation";

import {
  createClient,
  createAdminClient,
} from "@/lib/supabase/server";

import { getCurrentUser } from "@/lib/admin/auth";

import AdminHeader from "@/components/admin/AdminHeader";
import OrderStatusBadge from "@/components/admin/OrderStatusBadge";
import PaymentStatusBadge from "@/components/admin/PaymentStatusBadge";
import OrderActions from "@/components/admin/OrderActions";

import { formatNaira } from "@/lib/format";

export const dynamic = "force-dynamic";

type OrderItem = {
  id: string;
  product_id: string | null;
  product_name_snapshot: string | null;
  unit_price: number | null;
  quantity: number | null;
  line_total: number | null;
};

type Order = {
  id: string;
  customer_name: string | null;
  whatsapp_number: string | null;

  fulfillment_type: string | null;
  delivery_address: string | null;
  delivery_area: string | null;
  delivery_note: string | null;

  total_amount: number | null;

  order_status: string | null;
  payment_status: string | null;

  notes: string | null;

  paid_at: string | null;
  created_at: string | null;
  updated_at: string | null;

  order_items: OrderItem[] | null;
};

export default async function AdminOrderDetailPage({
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

  /* =====================================================
     ADMIN BUSINESS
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

  /* =====================================================
     ORDER
  ===================================================== */

  const {
    data,
    error,
  } = await supabase
    .from("orders")
    .select(`
      id,
      customer_name,
      whatsapp_number,
      fulfillment_type,
      delivery_address,
      delivery_area,
      delivery_note,
      total_amount,
      order_status,
      payment_status,
      notes,
      paid_at,
      created_at,
      updated_at,
      order_items (
        id,
        product_id,
        product_name_snapshot,
        unit_price,
        quantity,
        line_total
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
      "Admin order detail query:",
      error
    );
  }

  if (!data) {
    notFound();
  }

  const order = data as Order;

  const whatsappUrl =
    order.whatsapp_number
      ? `https://wa.me/${cleanPhoneNumber(
        order.whatsapp_number
      )}?text=${encodeURIComponent(
        `Hi ${order.customer_name ?? ""
        }, this is Syd Braids regarding your order.`
      )}`
      : "#";

  return (
    <div className="min-h-screen bg-canvas">
      <AdminHeader
        pageTitle="Order details"
        subtitle="Review the customer order and manage its progress."
        adminEmail={user.email}
      />

      <main className="mx-auto max-w-6xl p-4 sm:p-5 md:p-8">
        {/* BACK */}

        <Link
          href="/admin/orders"
          className="inline-flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-wide text-soft transition hover:text-wine"
        >
          ← Back to orders
        </Link>

        {/* =================================================
            CUSTOMER HEADER
        ================================================= */}

        <section className="mt-5 rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-wine">
                Customer
              </p>

              <h2 className="mt-1 font-display text-2xl font-semibold text-ink md:text-3xl">
                {order.customer_name ??
                  "Customer order"}
              </h2>

              <p className="mt-2 text-sm text-soft">
                {order.whatsapp_number ??
                  "No WhatsApp number"}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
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
          </div>

          {/* WHATSAPP */}

          <div className="mt-6">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="
                inline-flex
                items-center
                gap-2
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
              "
            >
              Message customer →
            </a>
          </div>
        </section>

        {/* =================================================
            ORDER ACTIONS
        ================================================= */}

        <div className="mt-6">
          <OrderActions
            orderId={order.id}
            orderStatus={
              order.order_status ??
              "requested"
            }
            paymentStatus={
              order.payment_status ??
              "pending"
            }
            fulfillmentType={
              order.fulfillment_type ??
              "pickup"
            }
          />
        </div>

        {/* =================================================
            ITEMS ORDERED
        ================================================= */}

        <section className="mt-6 overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
          <div className="border-b border-line px-5 py-4">
            <p className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-wine">
              Order
            </p>

            <h3 className="mt-1 font-display text-xl font-semibold text-ink">
              Items ordered
            </h3>
          </div>

          <div className="divide-y divide-line">
            {!order.order_items ||
              order.order_items.length === 0 ? (
              <div className="p-5 text-sm text-soft">
                No order items were found.
              </div>
            ) : (
              order.order_items.map(
                (item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-4 p-5"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-ink">
                        {item.product_name_snapshot ??
                          "Product"}
                      </p>

                      <p className="mt-1 text-[11px] text-soft">
                        Quantity:{" "}
                        {item.quantity ?? 0}
                      </p>

                      <p className="mt-1 text-[11px] text-soft">
                        {formatNaira(
                          Number(
                            item.unit_price ??
                            0
                          )
                        )}{" "}
                        each
                      </p>
                    </div>

                    <p className="shrink-0 font-mono text-sm font-bold text-ink">
                      {formatNaira(
                        Number(
                          item.line_total ??
                          0
                        )
                      )}
                    </p>
                  </div>
                )
              )
            )}
          </div>

          <div className="flex items-center justify-between border-t border-line bg-canvasDeep px-5 py-5">
            <span className="font-mono text-[9px] font-bold uppercase tracking-wide text-soft">
              Order total
            </span>

            <span className="font-mono text-lg font-bold text-ink">
              {formatNaira(
                Number(
                  order.total_amount ?? 0
                )
              )}
            </span>
          </div>
        </section>

        {/* =================================================
            DETAILS
        ================================================= */}

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {/* FULFILLMENT */}

          <section className="rounded-2xl border border-line bg-white p-5 shadow-sm">
            <p className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-wine">
              Fulfillment
            </p>

            <h3 className="mt-1 font-display text-xl font-semibold capitalize text-ink">
              {order.fulfillment_type ??
                "Not specified"}
            </h3>

            {order.fulfillment_type ===
              "delivery" && (
                <div className="mt-5 space-y-4">
                  <DetailItem
                    label="Delivery area"
                    value={
                      order.delivery_area
                    }
                  />

                  <DetailItem
                    label="Address"
                    value={
                      order.delivery_address
                    }
                  />

                  <DetailItem
                    label="Delivery note"
                    value={
                      order.delivery_note
                    }
                  />
                </div>
              )}

            {order.fulfillment_type ===
              "pickup" && (
                <p className="mt-4 text-[12px] leading-5 text-soft">
                  Customer selected pickup.
                  Pickup details can be confirmed
                  directly through WhatsApp.
                </p>
              )}
          </section>

          {/* PAYMENT */}

          <section className="rounded-2xl border border-line bg-white p-5 shadow-sm">
            <p className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-wine">
              Payment
            </p>

            <div className="mt-2">
              <PaymentStatusBadge
                status={
                  order.payment_status ??
                  "pending"
                }
              />
            </div>

            <div className="mt-5">
              <DetailItem
                label="Paid at"
                value={
                  order.paid_at
                    ? formatDateTime(
                      order.paid_at
                    )
                    : "Not paid yet"
                }
              />
            </div>
          </section>

          {/* NOTES */}

          <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:col-span-2">
            <p className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-wine">
              Customer notes
            </p>

            <p className="mt-3 text-sm leading-6 text-ink">
              {order.notes ||
                "No notes provided."}
            </p>
          </section>
        </div>

        {/* =================================================
            ORDER RECORD
        ================================================= */}

        <section className="mt-6 border-t border-line pt-5">
          <div className="grid gap-4 text-[11px] text-soft sm:grid-cols-2">
            <div>
              <span className="font-mono text-[8px] font-bold uppercase tracking-wide">
                Created
              </span>

              <p className="mt-1 text-ink">
                {formatDateTime(
                  order.created_at
                )}
              </p>
            </div>

            <div>
              <span className="font-mono text-[8px] font-bold uppercase tracking-wide">
                Last updated
              </span>

              <p className="mt-1 text-ink">
                {formatDateTime(
                  order.updated_at
                )}
              </p>
            </div>

            <div className="sm:col-span-2">
              <span className="font-mono text-[8px] font-bold uppercase tracking-wide">
                Order ID
              </span>

              <p className="mt-1 break-all font-mono text-[10px] text-ink">
                {order.id}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

/* =========================================================
   HELPERS
========================================================= */

function DetailItem({
  label,
  value,
}: {
  label: string;
  value?: string | null;
}) {
  return (
    <div>
      <p className="font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-soft">
        {label}
      </p>

      <p className="mt-1 text-[13px] leading-5 text-ink">
        {value || "—"}
      </p>
    </div>
  );
}

function cleanPhoneNumber(
  phone: string
) {
  return phone.replace(/\D/g, "");
}

function formatDateTime(
  value: string | null
) {
  if (!value) {
    return "—";
  }

  return new Intl.DateTimeFormat(
    "en-NG",
    {
      dateStyle: "medium",
      timeStyle: "short",
    }
  ).format(new Date(value));
}