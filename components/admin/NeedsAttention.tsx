// import Link from "next/link";

// type NeedsAttentionProps = {
//   requestedOrders: number;
//   pendingPayments: number;
//   pendingBookings: number;
//   lowStock: number;
//   outOfStock: number;
// };

// export default function NeedsAttention({
//   requestedOrders,
//   pendingPayments,
//   pendingBookings,
//   lowStock,
//   outOfStock,
// }: NeedsAttentionProps) {
//   const items = [
//     {
//       label:
//         requestedOrders > 0
//           ? `${requestedOrders} order${requestedOrders === 1 ? "" : "s"} waiting for confirmation`
//           : "No orders waiting for confirmation",
//       href: "/admin/orders?status=requested",
//       active: requestedOrders > 0,
//     },
//     {
//       label:
//         pendingPayments > 0
//           ? `${pendingPayments} order${pendingPayments === 1 ? "" : "s"} waiting for payment`
//           : "No pending payments",
//       href: "/admin/orders?payment=pending",
//       active: pendingPayments > 0,
//     },
//     {
//       label:
//         pendingBookings > 0
//           ? `${pendingBookings} booking request${pendingBookings === 1 ? "" : "s"} need attention`
//           : "No booking requests need attention",
//       href: "/admin/bookings",
//       active: pendingBookings > 0,
//     },
//     {
//       label:
//         outOfStock > 0
//           ? `${outOfStock} product${outOfStock === 1 ? "" : "s"} out of stock`
//           : lowStock > 0
//             ? `${lowStock} product${lowStock === 1 ? "" : "s"} running low`
//             : "Stock levels are healthy",
//       href: "/admin/products",
//       active: outOfStock > 0 || lowStock > 0,
//     },
//   ];

//   return (
//     <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
//       <div className="mb-5 flex items-center justify-between gap-4">
//         <div>
//           <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
//             Assistant
//           </div>

//           <h2 className="mt-1 font-display text-xl font-semibold text-ink">
//             Needs your attention
//           </h2>
//         </div>

//         <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white">
//           !
//         </div>
//       </div>

//       <div className="space-y-2">
//         {items.map((item) => (
//           <Link
//             key={item.label}
//             href={item.href}
//             className="group flex items-center gap-3 rounded-xl border border-line px-4 py-3 transition hover:bg-canvasDeep"
//           >
//             <span
//               className={`h-2.5 w-2.5 shrink-0 rounded-full ${
//                 item.active ? "bg-wine" : "bg-[#3E6B4A]"
//               }`}
//             />

//             <span className="text-[13px] font-medium text-ink">
//               {item.label}
//             </span>

//             <span className="ml-auto text-soft transition-transform group-hover:translate-x-1">
//               →
//             </span>
//           </Link>
//         ))}
//       </div>
//     </section>
//   );
// }

import Link from "next/link";

type NeedsAttentionProps = {
  requestedOrders: number;
  pendingPayments: number;
  pendingBookings: number;
  pendingReviews: number;
  lowStock: number;
  outOfStock: number;
};

export default function NeedsAttention({
  requestedOrders,
  pendingPayments,
  pendingBookings,
  pendingReviews,
  lowStock,
  outOfStock,
}: NeedsAttentionProps) {
  const items = [
    {
      label:
        requestedOrders > 0
          ? `${requestedOrders} order${
              requestedOrders === 1 ? "" : "s"
            } waiting for confirmation`
          : "No orders waiting for confirmation",

      href: "/admin/orders?status=requested",

      active:
        requestedOrders > 0,
    },

    {
      label:
        pendingPayments > 0
          ? `${pendingPayments} order${
              pendingPayments === 1 ? "" : "s"
            } waiting for payment`
          : "No pending payments",

      href: "/admin/orders?payment=pending",

      active:
        pendingPayments > 0,
    },

    {
      label:
        pendingBookings > 0
          ? `${pendingBookings} booking request${
              pendingBookings === 1 ? "" : "s"
            } need attention`
          : "No booking requests need attention",

      href: "/admin/bookings",

      active:
        pendingBookings > 0,
    },

    {
      label:
        pendingReviews > 0
          ? `${pendingReviews} customer review${
              pendingReviews === 1 ? "" : "s"
            } waiting for approval`
          : "No reviews waiting for approval",

      href: "/admin/reviews",

      active:
        pendingReviews > 0,
    },

    {
      label:
        outOfStock > 0
          ? `${outOfStock} product${
              outOfStock === 1 ? "" : "s"
            } out of stock`
          : lowStock > 0
            ? `${lowStock} product${
                lowStock === 1 ? "" : "s"
              } running low`
            : "Stock levels are healthy",

      href: "/admin/products",

      active:
        outOfStock > 0 ||
        lowStock > 0,
    },
  ];

  const attentionCount =
    requestedOrders +
    pendingPayments +
    pendingBookings +
    pendingReviews +
    lowStock +
    outOfStock;

  return (
    <section className="rounded-2xl border border-line bg-white p-5 shadow-sm md:p-6">
      {/* HEADER */}

      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <div className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
            Assistant
          </div>

          <h2 className="mt-1 font-display text-xl font-semibold text-ink">
            Needs your attention
          </h2>

          <p className="mt-1 text-[10.5px] text-soft">
            {attentionCount > 0
              ? `${attentionCount} item${
                  attentionCount === 1
                    ? ""
                    : "s"
                } may need action.`
              : "Everything looks good right now."}
          </p>
        </div>

        <div
          className={`
            flex
            h-10
            min-w-10
            items-center
            justify-center
            rounded-xl
            px-3
            font-mono
            text-xs
            font-bold

            ${
              attentionCount > 0
                ? "bg-ink text-white"
                : "bg-[#3E6B4A]/10 text-[#3E6B4A]"
            }
          `}
        >
          {attentionCount > 0
            ? attentionCount
            : "✓"}
        </div>
      </div>

      {/* ITEMS */}

      <div className="space-y-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center gap-3 rounded-xl border border-line px-4 py-3 transition hover:bg-canvasDeep"
          >
            <span
              className={`
                h-2.5
                w-2.5
                shrink-0
                rounded-full

                ${
                  item.active
                    ? "bg-wine"
                    : "bg-[#3E6B4A]"
                }
              `}
            />

            <span className="text-[13px] font-medium text-ink">
              {item.label}
            </span>

            <span className="ml-auto text-soft transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}