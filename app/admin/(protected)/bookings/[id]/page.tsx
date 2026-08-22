// import Link from "next/link";
// import { notFound } from "next/navigation";
// import ReviewRequestButton from "@/components/admin/ReviewRequestButton";

// import {
//   createClient,
//   createAdminClient,
// } from "@/lib/supabase/server";

// import { getCurrentUser } from "@/lib/admin/auth";

// import AdminHeader from "@/components/admin/AdminHeader";
// import BookingActions from "@/components/admin/BookingActions";

// import { formatNaira } from "@/lib/format";

// export const dynamic =
//   "force-dynamic";

// export default async function AdminBookingDetailPage({
//   params,
// }: {
//   params: {
//     id: string;
//   };
// }) {
//   const user =
//     await getCurrentUser();

//   if (!user) {
//     return null;
//   }

//   const supabase =
//     createClient();

//   const adminClient =
//     createAdminClient();

//   const {
//     data: membership,
//   } = await adminClient
//     .from("business_admins")
//     .select("business_id")
//     .eq("user_id", user.id)
//     .maybeSingle();

//   if (
//     !membership?.business_id
//   ) {
//     return (
//       <div className="p-6 text-sm text-wine">
//         Could not determine
//         admin business.
//       </div>
//     );
//   }

//   const {
//     data: booking,
//     error,
//   } = await supabase
//     .from("bookings")
//     .select(`
//       id,
//       full_name,
//       whatsapp_number,
//       preferred_date,
//       preferred_time,
//       preferred_length,
//       preferred_colour,
//       service_type,
//       address,
//       product_option,
//       reference_image_path,
//       notes,
//       status,
//       admin_notes,
//       rescheduled_date,
//       rescheduled_time,
//       deposit_required,
//       deposit_amount,
//       deposit_status,
//       deposit_reference,
//       service_amount,
//       created_at
//     `)
//     .eq(
//       "business_id",
//       membership.business_id
//     )
//     .eq("id", params.id)
//     .maybeSingle();

//   if (error) {
//     console.error(
//       "Booking detail query:",
//       error
//     );
//   }

//   if (!booking) {
//     notFound();
//   }

//   const whatsappUrl =
//     booking.whatsapp_number
//       ? `https://wa.me/${cleanPhone(
//           booking.whatsapp_number
//         )}?text=${encodeURIComponent(
//           `Hi ${
//             booking.full_name ?? ""
//           }, this is Syd Braids regarding your booking request.`
//         )}`
//       : "#";

//   return (
//     <div className="min-h-screen bg-canvas">
//       <AdminHeader
//         pageTitle="Booking details"
//         subtitle="Review the request and manage the appointment."
//         adminEmail={user.email}
//       />

//       <main className="mx-auto max-w-6xl p-4 sm:p-5 md:p-8">
//         <Link
//           href="/admin/bookings"
//           className="font-mono text-[9px] font-bold uppercase tracking-wide text-soft hover:text-wine"
//         >
//           ← Back to bookings
//         </Link>

//         {/* CUSTOMER */}

//         <section className="mt-5 rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
//           <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
//             <div>
//               <p className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-wine">
//                 Customer
//               </p>

//               <h2 className="mt-1 font-display text-2xl font-semibold text-ink md:text-3xl">
//                 {booking.full_name ??
//                   "Customer"}
//               </h2>

//               <p className="mt-2 text-sm text-soft">
//                 {booking.whatsapp_number ??
//                   "No WhatsApp number"}
//               </p>
//             </div>

//             <BookingStatus
//               status={
//                 booking.status
//               }
//             />
//           </div>

//           <a
//             href={whatsappUrl}
//             target="_blank"
//             rel="noreferrer"
//             className="mt-5 inline-flex rounded-xl bg-ink px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white hover:bg-wine"
//           >
//             Message customer →
//           </a>
//         </section>

//         {/* ACTIONS */}

//         <div className="mt-6">
//           <BookingActions
//             bookingId={
//               booking.id
//             }
//             status={
//               booking.status ??
//               "requested"
//             }
//           />
//         </div>

//         {/* REQUEST */}

//         <div className="mt-6 grid gap-6 md:grid-cols-2">
//           <InfoCard
//             title="Service request"
//           >
//             <Detail
//               label="Service"
//               value={
//                 booking.service_type
//               }
//             />

//             <Detail
//               label="Preferred date"
//               value={
//                 formatDate(
//                   booking.preferred_date
//                 )
//               }
//             />

//             <Detail
//               label="Preferred time"
//               value={
//                 booking.preferred_time
//               }
//             />

//             <Detail
//               label="Length"
//               value={
//                 booking.preferred_length
//               }
//             />

//             <Detail
//               label="Colour"
//               value={
//                 booking.preferred_colour
//               }
//             />

//             <Detail
//               label="Product option"
//               value={
//                 booking.product_option
//               }
//             />
//           </InfoCard>

//           <InfoCard
//             title="Appointment"
//           >
//             <Detail
//               label="Current status"
//               value={
//                 prettyStatus(
//                   booking.status
//                 )
//               }
//             />

//             <Detail
//               label="Rescheduled date"
//               value={
//                 formatDate(
//                   booking.rescheduled_date
//                 )
//               }
//             />

//             <Detail
//               label="Rescheduled time"
//               value={
//                 booking.rescheduled_time
//               }
//             />

//             <Detail
//               label="Address"
//               value={
//                 booking.address
//               }
//             />
//           </InfoCard>

//           <InfoCard
//             title="Payment"
//           >
//             <Detail
//               label="Deposit required"
//               value={
//                 booking.deposit_required
//                   ? "Yes"
//                   : "No"
//               }
//             />

//             <Detail
//               label="Deposit amount"
//               value={
//                 booking.deposit_amount !=
//                 null
//                   ? formatNaira(
//                       Number(
//                         booking.deposit_amount
//                       )
//                     )
//                   : null
//               }
//             />

//             <Detail
//               label="Deposit status"
//               value={
//                 booking.deposit_status
//               }
//             />

//             <Detail
//               label="Service income"
//               value={
//                 booking.service_amount !=
//                 null
//                   ? formatNaira(
//                       Number(
//                         booking.service_amount
//                       )
//                     )
//                   : "Not recorded yet"
//               }
//             />
//           </InfoCard>

//           <InfoCard
//             title="Customer notes"
//           >
//             <p className="text-[13px] leading-6 text-ink">
//               {booking.notes ||
//                 "No notes provided."}
//             </p>

//             {booking.reference_image_path && (
//               <a
//                 href={
//                   booking.reference_image_path
//                 }
//                 target="_blank"
//                 rel="noreferrer"
//                 className="mt-4 inline-block font-mono text-[9px] font-bold uppercase tracking-wide text-wine"
//               >
//                 View reference image →
//               </a>
//             )}
//           </InfoCard>
//         </div>
//       </main>
//     </div>
//   );
// }

// function InfoCard({
//   title,
//   children,
// }: {
//   title: string;
//   children:
//     React.ReactNode;
// }) {
//   return (
//     <section className="rounded-2xl border border-line bg-white p-5 shadow-sm">
//       <p className="font-display text-lg font-semibold text-ink">
//         {title}
//       </p>

//       <div className="mt-4 space-y-4">
//         {children}
//       </div>
//     </section>
//   );
// }

// function Detail({
//   label,
//   value,
// }: {
//   label: string;
//   value?:
//     | string
//     | null;
// }) {
//   return (
//     <div>
//       <p className="font-mono text-[8px] font-bold uppercase tracking-wide text-soft">
//         {label}
//       </p>

//       <p className="mt-1 text-[12.5px] text-ink">
//         {value || "—"}
//       </p>
//     </div>
//   );
// }

// function BookingStatus({
//   status,
// }: {
//   status:
//     | string
//     | null;
// }) {
//   const value =
//     status ?? "requested";

//   return (
//     <span className="inline-flex w-fit rounded-full bg-[#D8B07A]/15 px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-wide text-[#8C632E]">
//       {prettyStatus(value)}
//     </span>
//   );
// }

// function prettyStatus(
//   value:
//     | string
//     | null
// ) {
//   if (!value) {
//     return "Requested";
//   }

//   return value
//     .replaceAll("_", " ")
//     .replace(/\b\w/g, (c) =>
//       c.toUpperCase()
//     );
// }

// function formatDate(
//   value:
//     | string
//     | null
// ) {
//   if (!value) {
//     return "—";
//   }

//   return new Intl.DateTimeFormat(
//     "en-NG",
//     {
//       day: "numeric",
//       month: "short",
//       year: "numeric",
//     }
//   ).format(
//     new Date(
//       `${value}T00:00:00`
//     )
//   );
// }

// function cleanPhone(
//   phone: string
// ) {
//   return phone.replace(
//     /\D/g,
//     ""
//   );
// }


// {booking.status === "completed" && (
//   <section className="mt-6 rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
//     <p className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-wine">
//       Customer feedback
//     </p>

//     <h3 className="mt-1 font-display text-xl font-semibold text-ink">
//       Ask for a review
//     </h3>

//     <p className="mt-2 max-w-lg text-[11.5px] leading-5 text-soft">
//       Generate a private review link and send it directly to this customer on WhatsApp.
//     </p>

//     <div className="mt-4">
//       <ReviewRequestButton
//         bookingId={booking.id}
//         customerName={booking.full_name}
//         whatsappNumber={booking.whatsapp_number}
//       />
//     </div>
//   </section>
// )}


import Link from "next/link";
import { notFound } from "next/navigation";

import ReviewRequestButton from "@/components/admin/ReviewRequestButton";

import {
  createClient,
  createAdminClient,
} from "@/lib/supabase/server";

import { getCurrentUser } from "@/lib/admin/auth";

import AdminHeader from "@/components/admin/AdminHeader";
import BookingActions from "@/components/admin/BookingActions";

import { formatNaira } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminBookingDetailPage({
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

  /* =========================================================
     ADMIN BUSINESS
  ========================================================= */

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

  /* =========================================================
     BOOKING
  ========================================================= */

  const {
    data: booking,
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
      address,
      product_option,
      reference_image_path,
      notes,
      status,
      admin_notes,
      rescheduled_date,
      rescheduled_time,
      deposit_required,
      deposit_amount,
      deposit_status,
      deposit_reference,
      service_amount,
      review_token,
      review_requested_at,
      review_submitted_at,
      created_at
    `)
    .eq(
      "business_id",
      membership.business_id
    )
    .eq("id", params.id)
    .maybeSingle();

  if (error) {
    console.error(
      "Booking detail query:",
      error
    );
  }

  if (!booking) {
    notFound();
  }

  /* =========================================================
     WHATSAPP
  ========================================================= */

  const whatsappUrl =
    booking.whatsapp_number
      ? `https://wa.me/${cleanPhone(
          booking.whatsapp_number
        )}?text=${encodeURIComponent(
          `Hi ${
            booking.full_name ?? ""
          }, this is Syd Braids regarding your booking request.`
        )}`
      : "#";

  return (
    <div className="min-h-screen bg-canvas">
      <AdminHeader
        pageTitle="Booking details"
        subtitle="Review the request and manage the appointment."
        adminEmail={user.email}
      />

      <main className="mx-auto max-w-6xl p-4 sm:p-5 md:p-8">
        {/* BACK */}

        <Link
          href="/admin/bookings"
          className="font-mono text-[9px] font-bold uppercase tracking-wide text-soft transition hover:text-wine"
        >
          ← Back to bookings
        </Link>

        {/* =================================================
            CUSTOMER
        ================================================= */}

        <section className="mt-5 rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-wine">
                Customer
              </p>

              <h2 className="mt-1 font-display text-2xl font-semibold text-ink md:text-3xl">
                {booking.full_name ??
                  "Customer"}
              </h2>

              <p className="mt-2 text-sm text-soft">
                {booking.whatsapp_number ??
                  "No WhatsApp number"}
              </p>
            </div>

            <BookingStatus
              status={
                booking.status
              }
            />
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex rounded-xl bg-ink px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white transition hover:bg-wine"
          >
            Message customer →
          </a>
        </section>

        {/* =================================================
            BOOKING ACTIONS
        ================================================= */}

        <div className="mt-6">
          <BookingActions
            bookingId={
              booking.id
            }
            status={
              booking.status ??
              "requested"
            }
          />
        </div>

        {/* =================================================
            REVIEW REQUEST
            Only appears after the service is completed
        ================================================= */}

        {booking.status ===
          "completed" && (
          <section className="mt-6 rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
            <p className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-wine">
              Customer feedback
            </p>

            <h3 className="mt-1 font-display text-xl font-semibold text-ink">
              Ask for a review
            </h3>

            <p className="mt-2 max-w-lg text-[11.5px] leading-5 text-soft">
              Generate a private
              review link and send
              it directly to this
              customer on WhatsApp.
            </p>

            {booking.review_submitted_at ? (
              <div className="mt-4 rounded-xl border border-[#3E6B4A]/20 bg-[#3E6B4A]/5 px-4 py-3">
                <p className="text-[12px] font-semibold text-[#3E6B4A]">
                  Review submitted
                </p>

                <p className="mt-1 text-[10.5px] text-soft">
                  This customer has
                  already submitted
                  feedback for this
                  appointment.
                </p>
              </div>
            ) : (
              <>
                <div className="mt-4">
                  <ReviewRequestButton
                    bookingId={
                      booking.id
                    }
                    customerName={
                      booking.full_name ??
                      "Customer"
                    }
                    whatsappNumber={
                      booking.whatsapp_number ??
                      ""
                    }
                  />
                </div>

                {booking.review_requested_at && (
                  <p className="mt-3 text-[10px] text-soft">
                    A review link
                    has already been
                    generated for
                    this booking. It
                    can safely be
                    sent again.
                  </p>
                )}
              </>
            )}
          </section>
        )}

        {/* =================================================
            BOOKING DETAILS
        ================================================= */}

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {/* SERVICE REQUEST */}

          <InfoCard title="Service request">
            <Detail
              label="Service"
              value={
                booking.service_type
              }
            />

            <Detail
              label="Preferred date"
              value={formatDate(
                booking.preferred_date
              )}
            />

            <Detail
              label="Preferred time"
              value={
                booking.preferred_time
              }
            />

            <Detail
              label="Length"
              value={
                booking.preferred_length
              }
            />

            <Detail
              label="Colour"
              value={
                booking.preferred_colour
              }
            />

            <Detail
              label="Product option"
              value={
                booking.product_option
              }
            />
          </InfoCard>

          {/* APPOINTMENT */}

          <InfoCard title="Appointment">
            <Detail
              label="Current status"
              value={prettyStatus(
                booking.status
              )}
            />

            <Detail
              label="Rescheduled date"
              value={formatDate(
                booking.rescheduled_date
              )}
            />

            <Detail
              label="Rescheduled time"
              value={
                booking.rescheduled_time
              }
            />

            <Detail
              label="Address"
              value={
                booking.address
              }
            />
          </InfoCard>

          {/* PAYMENT */}

          <InfoCard title="Payment">
            <Detail
              label="Deposit required"
              value={
                booking.deposit_required
                  ? "Yes"
                  : "No"
              }
            />

            <Detail
              label="Deposit amount"
              value={
                booking.deposit_amount !=
                null
                  ? formatNaira(
                      Number(
                        booking.deposit_amount
                      )
                    )
                  : null
              }
            />

            <Detail
              label="Deposit status"
              value={
                booking.deposit_status
              }
            />

            <Detail
              label="Deposit reference"
              value={
                booking.deposit_reference
              }
            />

            <Detail
              label="Service income"
              value={
                booking.service_amount !=
                null
                  ? formatNaira(
                      Number(
                        booking.service_amount
                      )
                    )
                  : "Not recorded yet"
              }
            />
          </InfoCard>

          {/* CUSTOMER NOTES */}

          <InfoCard title="Customer notes">
            <p className="text-[13px] leading-6 text-ink">
              {booking.notes ||
                "No notes provided."}
            </p>

            {booking.reference_image_path && (
              <a
                href={
                  booking.reference_image_path
                }
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block font-mono text-[9px] font-bold uppercase tracking-wide text-wine"
              >
                View reference
                image →
              </a>
            )}
          </InfoCard>

          {/* ADMIN NOTES */}

          <InfoCard title="Admin notes">
            <p className="text-[13px] leading-6 text-ink">
              {booking.admin_notes ||
                "No admin notes yet."}
            </p>
          </InfoCard>

          {/* BOOKING RECORD */}

          <InfoCard title="Booking record">
            <Detail
              label="Created"
              value={formatDateTime(
                booking.created_at
              )}
            />

            <Detail
              label="Booking ID"
              value={
                booking.id
              }
            />
          </InfoCard>
        </div>
      </main>
    </div>
  );
}

/* =========================================================
   INFO CARD
========================================================= */

function InfoCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-line bg-white p-5 shadow-sm">
      <p className="font-display text-lg font-semibold text-ink">
        {title}
      </p>

      <div className="mt-4 space-y-4">
        {children}
      </div>
    </section>
  );
}

/* =========================================================
   DETAIL
========================================================= */

function Detail({
  label,
  value,
}: {
  label: string;
  value?: string | null;
}) {
  return (
    <div>
      <p className="font-mono text-[8px] font-bold uppercase tracking-wide text-soft">
        {label}
      </p>

      <p className="mt-1 break-words text-[12.5px] text-ink">
        {value || "—"}
      </p>
    </div>
  );
}

/* =========================================================
   BOOKING STATUS
========================================================= */

function BookingStatus({
  status,
}: {
  status: string | null;
}) {
  const value =
    status ?? "requested";

  let styles =
    "bg-[#D8B07A]/15 text-[#8C632E]";

  if (
    value === "confirmed" ||
    value === "rescheduled"
  ) {
    styles =
      "bg-[#3E6B4A]/10 text-[#3E6B4A]";
  }

  if (
    value === "completed"
  ) {
    styles =
      "bg-ink/10 text-ink";
  }

  if (
    value === "cancelled"
  ) {
    styles =
      "bg-wine/10 text-wine";
  }

  return (
    <span
      className={`inline-flex w-fit rounded-full px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-wide ${styles}`}
    >
      {prettyStatus(value)}
    </span>
  );
}

/* =========================================================
   HELPERS
========================================================= */

function prettyStatus(
  value: string | null
) {
  if (!value) {
    return "Requested";
  }

  return value
    .replaceAll("_", " ")
    .replace(/\b\w/g, (character) =>
      character.toUpperCase()
    );
}

function formatDate(
  value: string | null
) {
  if (!value) {
    return "—";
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

function formatDateTime(
  value: string | null
) {
  if (!value) {
    return "—";
  }

  const date =
    new Date(value);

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
      dateStyle: "medium",
      timeStyle: "short",
    }
  ).format(date);
}

function cleanPhone(
  phone: string
) {
  return phone.replace(
    /\D/g,
    ""
  );
}