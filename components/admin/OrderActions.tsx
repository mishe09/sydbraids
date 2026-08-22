// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// import {
//   markOrderPaid,
//   updateOrderStatus,
// } from "@/lib/admin/orders/actions";

// type Props = {
//   orderId: string;
//   orderStatus: string;
//   paymentStatus: string;
// };

// export default function OrderActions({
//   orderId,
//   orderStatus,
//   paymentStatus,
// }: Props) {
//   const router = useRouter();

//   const [loading, setLoading] =
//     useState<string | null>(null);

//   const [error, setError] =
//     useState<string | null>(null);

//   async function changeStatus(
//     status:
//       | "confirmed"
//       | "ready"
//       | "completed"
//       | "cancelled"
//   ) {
//     setError(null);
//     setLoading(status);

//     try {
//       const result =
//         await updateOrderStatus(
//           orderId,
//           status
//         );

//       if (!result.success) {
//         setError(
//           result.error ??
//             "Could not update order."
//         );
//         return;
//       }

//       router.refresh();
//     } catch {
//       setError(
//         "Something went wrong while updating the order."
//       );
//     } finally {
//       setLoading(null);
//     }
//   }

//   async function handleMarkPaid() {
//     setError(null);
//     setLoading("paid");

//     try {
//       const result =
//         await markOrderPaid(orderId);

//       if (!result.success) {
//         setError(
//           result.error ??
//             "Could not mark order as paid."
//         );
//         return;
//       }

//       router.refresh();
//     } catch {
//       setError(
//         "Something went wrong while processing payment."
//       );
//     } finally {
//       setLoading(null);
//     }
//   }

//   const cancelled =
//     orderStatus === "cancelled";

//   const completed =
//     orderStatus === "completed";

//   return (
//     <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
//       <div>
//         <p className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-wine">
//           Order management
//         </p>

//         <h3 className="mt-1 font-display text-xl font-semibold text-ink">
//           Actions
//         </h3>

//         <p className="mt-1 text-[11.5px] leading-5 text-soft">
//           Update the payment and fulfillment
//           progress for this order.
//         </p>
//       </div>

//       {error && (
//         <div className="mt-4 rounded-xl border border-wine/20 bg-wine/5 px-4 py-3 text-[12px] text-wine">
//           {error}
//         </div>
//       )}

//       <div className="mt-5 flex flex-wrap gap-2">

//         {/* PAYMENT */}

//         {paymentStatus !== "paid" &&
//           !cancelled && (
//             <button
//               type="button"
//               disabled={loading !== null}
//               onClick={handleMarkPaid}
//               className="rounded-xl bg-[#3E6B4A] px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               {loading === "paid"
//                 ? "Processing..."
//                 : "Mark paid"}
//             </button>
//           )}

//         {/* CONFIRM */}

//         {orderStatus ===
//           "requested" && (
//           <button
//             type="button"
//             disabled={loading !== null}
//             onClick={() =>
//               changeStatus("confirmed")
//             }
//             className="rounded-xl bg-ink px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white transition hover:bg-wine disabled:opacity-50"
//           >
//             {loading === "confirmed"
//               ? "Updating..."
//               : "Confirm order"}
//           </button>
//         )}

//         {/* READY */}

//         {orderStatus ===
//           "confirmed" && (
//           <button
//             type="button"
//             disabled={loading !== null}
//             onClick={() =>
//               changeStatus("ready")
//             }
//             className="rounded-xl bg-ink px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white transition hover:bg-wine disabled:opacity-50"
//           >
//             {loading === "ready"
//               ? "Updating..."
//               : "Mark ready"}
//           </button>
//         )}

//         {/* COMPLETE */}

//         {orderStatus === "ready" && (
//           <button
//             type="button"
//             disabled={loading !== null}
//             onClick={() =>
//               changeStatus("completed")
//             }
//             className="rounded-xl bg-ink px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white transition hover:bg-wine disabled:opacity-50"
//           >
//             {loading === "completed"
//               ? "Updating..."
//               : "Complete order"}
//           </button>
//         )}

//         {/* CANCEL */}

//         {!cancelled && !completed && (
//           <button
//             type="button"
//             disabled={loading !== null}
//             onClick={() => {
//               const confirmed =
//                 window.confirm(
//                   "Are you sure you want to cancel this order?"
//                 );

//               if (confirmed) {
//                 changeStatus(
//                   "cancelled"
//                 );
//               }
//             }}
//             className="rounded-xl border border-wine/30 bg-white px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-wine transition hover:bg-wine hover:text-white disabled:opacity-50"
//           >
//             {loading === "cancelled"
//               ? "Cancelling..."
//               : "Cancel order"}
//           </button>
//         )}
//       </div>

//       {/* CURRENT STATE */}

//       <div className="mt-5 border-t border-line pt-4">
//         <div className="grid grid-cols-2 gap-4">

//           <div>
//             <p className="font-mono text-[8px] font-bold uppercase tracking-wide text-soft">
//               Order
//             </p>

//             <p className="mt-1 text-[12px] font-semibold capitalize text-ink">
//               {orderStatus}
//             </p>
//           </div>

//           <div>
//             <p className="font-mono text-[8px] font-bold uppercase tracking-wide text-soft">
//               Payment
//             </p>

//             <p className="mt-1 text-[12px] font-semibold capitalize text-ink">
//               {paymentStatus}
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  markOrderPaid,
  updateOrderStatus,
} from "@/lib/admin/orders/actions";

type Props = {
  orderId: string;
  orderStatus: string;
  paymentStatus: string;
  fulfillmentType: string;
};

type NextStatus =
  | "confirmed"
  | "preparing"
  | "ready_for_pickup"
  | "out_for_delivery"
  | "completed"
  | "cancelled";

export default function OrderActions({
  orderId,
  orderStatus,
  paymentStatus,
  fulfillmentType,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] =
    useState<string | null>(null);

  const [error, setError] =
    useState<string | null>(null);

  /* =====================================================
     CHANGE ORDER STATUS
  ===================================================== */

  async function changeStatus(
    status: NextStatus
  ) {
    setError(null);
    setLoading(status);

    try {
      const result =
        await updateOrderStatus(
          orderId,
          status
        );

      if (!result.success) {
        setError(
          result.error ??
            "Could not update order."
        );
        return;
      }

      router.refresh();
    } catch {
      setError(
        "Something went wrong while updating the order."
      );
    } finally {
      setLoading(null);
    }
  }

  /* =====================================================
     MARK PAID
  ===================================================== */

  async function handleMarkPaid() {
    const confirmed =
      window.confirm(
        "Confirm that payment has been received? Product stock will be reduced."
      );

    if (!confirmed) return;

    setError(null);
    setLoading("paid");

    try {
      const result =
        await markOrderPaid(
          orderId
        );

      if (!result.success) {
        setError(
          result.error ??
            "Could not mark order as paid."
        );
        return;
      }

      router.refresh();
    } catch {
      setError(
        "Something went wrong while processing the payment."
      );
    } finally {
      setLoading(null);
    }
  }

  const cancelled =
    orderStatus ===
    "cancelled";

  const completed =
    orderStatus ===
    "completed";

  const isPickup =
    fulfillmentType ===
    "pickup";

  const isDelivery =
    fulfillmentType ===
    "delivery";

  return (
    <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
      {/* HEADER */}

      <div>
        <p className="font-mono text-[8px] font-bold uppercase tracking-[0.18em] text-wine">
          Order management
        </p>

        <h3 className="mt-1 font-display text-xl font-semibold text-ink">
          Actions
        </h3>

        <p className="mt-1 text-[11.5px] leading-5 text-soft">
          Update payment and
          fulfillment as the order
          progresses.
        </p>
      </div>

      {/* ERROR */}

      {error && (
        <div className="mt-4 rounded-xl border border-wine/20 bg-wine/5 px-4 py-3 text-[12px] text-wine">
          {error}
        </div>
      )}

      {/* ACTION BUTTONS */}

      <div className="mt-5 flex flex-wrap gap-2">

        {/* MARK PAID */}

        {paymentStatus !== "paid" &&
          !cancelled && (
            <button
              type="button"
              disabled={
                loading !== null
              }
              onClick={
                handleMarkPaid
              }
              className="rounded-xl bg-[#3E6B4A] px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading === "paid"
                ? "Processing..."
                : "Mark paid"}
            </button>
          )}

        {/* REQUESTED → CONFIRMED */}

        {orderStatus ===
          "requested" && (
          <button
            type="button"
            disabled={
              loading !== null
            }
            onClick={() =>
              changeStatus(
                "confirmed"
              )
            }
            className="rounded-xl bg-ink px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white transition hover:bg-wine disabled:opacity-50"
          >
            {loading ===
            "confirmed"
              ? "Updating..."
              : "Confirm order"}
          </button>
        )}

        {/* CONFIRMED → PREPARING */}

        {orderStatus ===
          "confirmed" && (
          <button
            type="button"
            disabled={
              loading !== null
            }
            onClick={() =>
              changeStatus(
                "preparing"
              )
            }
            className="rounded-xl bg-ink px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white transition hover:bg-wine disabled:opacity-50"
          >
            {loading ===
            "preparing"
              ? "Updating..."
              : "Start preparing"}
          </button>
        )}

        {/* PREPARING → READY FOR PICKUP */}

        {orderStatus ===
          "preparing" &&
          isPickup && (
            <button
              type="button"
              disabled={
                loading !== null
              }
              onClick={() =>
                changeStatus(
                  "ready_for_pickup"
                )
              }
              className="rounded-xl bg-ink px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white transition hover:bg-wine disabled:opacity-50"
            >
              {loading ===
              "ready_for_pickup"
                ? "Updating..."
                : "Ready for pickup"}
            </button>
          )}

        {/* PREPARING → OUT FOR DELIVERY */}

        {orderStatus ===
          "preparing" &&
          isDelivery && (
            <button
              type="button"
              disabled={
                loading !== null
              }
              onClick={() =>
                changeStatus(
                  "out_for_delivery"
                )
              }
              className="rounded-xl bg-ink px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white transition hover:bg-wine disabled:opacity-50"
            >
              {loading ===
              "out_for_delivery"
                ? "Updating..."
                : "Out for delivery"}
            </button>
          )}

        {/* READY / DELIVERY → COMPLETED */}

        {(orderStatus ===
          "ready_for_pickup" ||
          orderStatus ===
            "out_for_delivery") && (
          <button
            type="button"
            disabled={
              loading !== null
            }
            onClick={() =>
              changeStatus(
                "completed"
              )
            }
            className="rounded-xl bg-ink px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-white transition hover:bg-wine disabled:opacity-50"
          >
            {loading ===
            "completed"
              ? "Updating..."
              : "Complete order"}
          </button>
        )}

        {/* CANCEL */}

        {!cancelled &&
          !completed && (
            <button
              type="button"
              disabled={
                loading !== null
              }
              onClick={() => {
                const confirmed =
                  window.confirm(
                    "Are you sure you want to cancel this order?"
                  );

                if (confirmed) {
                  changeStatus(
                    "cancelled"
                  );
                }
              }}
              className="rounded-xl border border-wine/30 bg-white px-4 py-3 font-mono text-[9px] font-bold uppercase tracking-wide text-wine transition hover:bg-wine hover:text-white disabled:opacity-50"
            >
              {loading ===
              "cancelled"
                ? "Cancelling..."
                : "Cancel order"}
            </button>
          )}
      </div>

      {/* CURRENT STATE */}

      <div className="mt-5 border-t border-line pt-4">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="font-mono text-[8px] font-bold uppercase tracking-wide text-soft">
              Order
            </p>

            <p className="mt-1 text-[12px] font-semibold capitalize text-ink">
              {prettyStatus(
                orderStatus
              )}
            </p>
          </div>

          <div>
            <p className="font-mono text-[8px] font-bold uppercase tracking-wide text-soft">
              Payment
            </p>

            <p className="mt-1 text-[12px] font-semibold capitalize text-ink">
              {paymentStatus}
            </p>
          </div>

          <div>
            <p className="font-mono text-[8px] font-bold uppercase tracking-wide text-soft">
              Fulfillment
            </p>

            <p className="mt-1 text-[12px] font-semibold capitalize text-ink">
              {fulfillmentType}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function prettyStatus(
  status: string
) {
  return status
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) =>
      letter.toUpperCase()
    );
}