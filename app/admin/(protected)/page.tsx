// // import Link from "next/link";
// // import { createClient } from "@/lib/supabase/server";
// // import { getCurrentUser, getAdminForUser } from "@/lib/admin/auth";
// // import AdminHeader from "@/components/admin/AdminHeader";
// // import DashboardStatCard from "@/components/admin/DashboardStatCard";
// // import OrderStatusBadge from "@/components/admin/OrderStatusBadge";
// // import PaymentStatusBadge from "@/components/admin/PaymentStatusBadge";
// // import EmptyState from "@/components/admin/EmptyState";
// // import { formatNaira } from "@/lib/format";

// // export const dynamic = "force-dynamic";

// // export default async function AdminDashboardPage() {
// //   const user = await getCurrentUser();
// //   const admin = user ? await getAdminForUser(user.id) : null;
// //   const businessId = admin?.business_id;

// //   const supabase = createClient();

// //   // --- Counts. Every query is scoped to this admin's business_id,
// //   // never trusted from anywhere else. ---
// //   const [
// //     { count: requestedCount },
// //     { count: pendingPaymentCount },
// //     { count: paidCount },
// //     { count: lowStockCount },
// //     { count: outOfStockCount },
// //   ] = await Promise.all([
// //     supabase.from("orders").select("id", { count: "exact", head: true }).eq("business_id", businessId).eq("order_status", "requested"),
// //     supabase.from("orders").select("id", { count: "exact", head: true }).eq("business_id", businessId).eq("payment_status", "pending"),
// //     supabase.from("orders").select("id", { count: "exact", head: true }).eq("business_id", businessId).eq("payment_status", "paid"),
// //     supabase.from("products").select("id", { count: "exact", head: true }).eq("business_id", businessId).eq("stock_status", "low_stock"),
// //     supabase.from("products").select("id", { count: "exact", head: true }).eq("business_id", businessId).eq("stock_status", "out_of_stock"),
// //   ]);

// //   // Bookings — queried defensively since the real `bookings` schema
// //   // isn't confirmed yet (see Phase 1 notes). Fails soft rather than
// //   // crashing the dashboard if the table/columns don't match.
// //   let pendingBookingCount = 0;
// //   let recentBookings: any[] = [];
// //   try {
// //     const { count } = await supabase
// //       .from("bookings")
// //       .select("id", { count: "exact", head: true })
// //       .eq("business_id", businessId)
// //       .eq("status", "requested");
// //     pendingBookingCount = count ?? 0;

// //     const { data } = await supabase
// //       .from("bookings")
// //       .select("id, customer_name, status, preferred_date, created_at")
// //       .eq("business_id", businessId)
// //       .order("created_at", { ascending: false })
// //       .limit(5);
// //     recentBookings = data ?? [];
// //   } catch {
// //     // bookings table/columns not confirmed yet — show nothing rather than error
// //   }

// //   const { data: recentOrders } = await supabase
// //     .from("orders")
// //     .select("id, customer_name, total_amount, fulfillment_type, order_status, payment_status, created_at, order_items(product_name_snapshot, quantity)")
// //     .eq("business_id", businessId)
// //     .order("created_at", { ascending: false })
// //     .limit(5);

// //   const { data: lowStockProducts } = await supabase
// //     .from("products")
// //     .select("id, name, colour, stock_quantity, stock_status")
// //     .eq("business_id", businessId)
// //     .in("stock_status", ["low_stock", "out_of_stock"])
// //     .order("stock_quantity", { ascending: true })
// //     .limit(5);

// //   return (
// //     <div>
// //       <AdminHeader pageTitle="Overview" />

// //       <div className="p-5 md:p-8 max-w-6xl">
// //         {/* Current state */}
// //         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
// //           <DashboardStatCard label="Requested orders" value={requestedCount ?? 0} href="/admin/orders?status=requested" />
// //           <DashboardStatCard label="Pending payment" value={pendingPaymentCount ?? 0} href="/admin/orders?payment=pending" tone="warning" />
// //           <DashboardStatCard label="Paid orders" value={paidCount ?? 0} href="/admin/orders?payment=paid" />
// //           <DashboardStatCard label="Low stock" value={lowStockCount ?? 0} href="/admin/products?stock=low_stock" tone="warning" />
// //           <DashboardStatCard label="Out of stock" value={outOfStockCount ?? 0} href="/admin/products?stock=out_of_stock" tone="danger" />
// //           <DashboardStatCard label="Pending bookings" value={pendingBookingCount} href="/admin/bookings?status=requested" tone="warning" />
// //         </div>

// //         {/* Quick actions */}
// //         <div className="flex flex-wrap gap-2 mb-10">
// //           <Link href="/admin/products/new" className="bg-ink text-canvas px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wide">
// //             + Add product
// //           </Link>
// //           <Link href="/admin/portfolio/new" className="border border-ink px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wide">
// //             + Add portfolio work
// //           </Link>
// //           <Link href="/admin/orders" className="border border-line px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wide text-soft">
// //             View orders
// //           </Link>
// //           <Link href="/admin/products" className="border border-line px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wide text-soft">
// //             Update stock
// //           </Link>
// //         </div>

// //         <div className="grid lg:grid-cols-2 gap-8">
// //           {/* Recent orders */}
// //           <section>
// //             <div className="flex items-center justify-between mb-3">
// //               <h2 className="font-display font-semibold text-lg">Recent orders</h2>
// //               <Link href="/admin/orders" className="text-[11px] font-mono uppercase text-wine">
// //                 View all →
// //               </Link>
// //             </div>
// //             <div className="border border-line divide-y divide-line bg-card">
// //               {!recentOrders || recentOrders.length === 0 ? (
// //                 <EmptyState message="No orders yet." />
// //               ) : (
// //                 recentOrders.map((order: any) => (
// //                   <Link
// //                     key={order.id}
// //                     href={`/admin/orders/${order.id}`}
// //                     className="flex items-center justify-between gap-3 p-3.5 hover:bg-canvasDeep transition-colors"
// //                   >
// //                     <div className="min-w-0">
// //                       <div className="text-sm font-semibold truncate">{order.customer_name}</div>
// //                       <div className="text-[11.5px] text-soft truncate">
// //                         {order.order_items?.[0]?.product_name_snapshot}
// //                         {order.order_items?.length > 1 ? ` +${order.order_items.length - 1} more` : ""}
// //                       </div>
// //                     </div>
// //                     <div className="flex-none text-right">
// //                       <div className="font-mono text-[13px] font-bold">{formatNaira(order.total_amount)}</div>
// //                       <div className="flex gap-1 mt-1 justify-end">
// //                         <OrderStatusBadge status={order.order_status} />
// //                         <PaymentStatusBadge status={order.payment_status} />
// //                       </div>
// //                     </div>
// //                   </Link>
// //                 ))
// //               )}
// //             </div>
// //           </section>

// //           {/* Low stock */}
// //           <section>
// //             <div className="flex items-center justify-between mb-3">
// //               <h2 className="font-display font-semibold text-lg">Low stock alerts</h2>
// //               <Link href="/admin/products" className="text-[11px] font-mono uppercase text-wine">
// //                 Manage →
// //               </Link>
// //             </div>
// //             <div className="border border-line divide-y divide-line bg-card">
// //               {!lowStockProducts || lowStockProducts.length === 0 ? (
// //                 <EmptyState message="Stock levels look healthy." />
// //               ) : (
// //                 lowStockProducts.map((p: any) => (
// //                   <Link
// //                     key={p.id}
// //                     href={`/admin/products/${p.id}`}
// //                     className="flex items-center justify-between gap-3 p-3.5 hover:bg-canvasDeep transition-colors"
// //                   >
// //                     <div className="min-w-0">
// //                       <div className="text-sm font-semibold truncate">{p.name}</div>
// //                       <div className="text-[11.5px] text-soft">{p.colour}</div>
// //                     </div>
// //                     <div className="flex-none text-right">
// //                       <div className="font-mono text-[13px] font-bold">{p.stock_quantity} left</div>
// //                       <span
// //                         className={`font-mono text-[10px] uppercase tracking-wide font-bold ${
// //                           p.stock_status === "out_of_stock" ? "text-wine" : "text-copper"
// //                         }`}
// //                       >
// //                         {p.stock_status === "out_of_stock" ? "Out of stock" : "Low stock"}
// //                       </span>
// //                     </div>
// //                   </Link>
// //                 ))
// //               )}
// //             </div>
// //           </section>

// //           {/* Recent booking requests */}
// //           <section className="lg:col-span-2">
// //             <div className="flex items-center justify-between mb-3">
// //               <h2 className="font-display font-semibold text-lg">Recent booking requests</h2>
// //               <Link href="/admin/bookings" className="text-[11px] font-mono uppercase text-wine">
// //                 View all →
// //               </Link>
// //             </div>
// //             <div className="border border-line divide-y divide-line bg-card">
// //               {recentBookings.length === 0 ? (
// //                 <EmptyState message="No booking requests yet (or the bookings table schema needs confirming — see Phase 1 notes)." />
// //               ) : (
// //                 recentBookings.map((b) => (
// //                   <Link
// //                     key={b.id}
// //                     href={`/admin/bookings/${b.id}`}
// //                     className="flex items-center justify-between gap-3 p-3.5 hover:bg-canvasDeep transition-colors"
// //                   >
// //                     <div className="min-w-0">
// //                       <div className="text-sm font-semibold truncate">{b.customer_name ?? "—"}</div>
// //                       <div className="text-[11.5px] text-soft">
// //                         {b.preferred_date ?? "No date given"}
// //                       </div>
// //                     </div>
// //                     <span className="font-mono text-[10px] uppercase tracking-wide font-bold text-copper">
// //                       {b.status}
// //                     </span>
// //                   </Link>
// //                 ))
// //               )}
// //             </div>
// //           </section>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }
// import Link from "next/link";

// import {
//   createClient,
//   createAdminClient,
// } from "@/lib/supabase/server";

// import { getCurrentUser } from "@/lib/admin/auth";

// import AdminHeader from "@/components/admin/AdminHeader";
// import DashboardStatCard from "@/components/admin/DashboardStatCard";
// import OrderStatusBadge from "@/components/admin/OrderStatusBadge";
// import PaymentStatusBadge from "@/components/admin/PaymentStatusBadge";
// import EmptyState from "@/components/admin/EmptyState";
// import NeedsAttention from "@/components/admin/NeedsAttention";

// import { formatNaira } from "@/lib/format";

// export const dynamic = "force-dynamic";

// /* =========================================================
//    TYPES
// ========================================================= */

// type ProductRow = {
//   id: string;
//   name: string;
//   colour: string | null;
//   stock_quantity: number | null;
//   low_stock_threshold: number | null;
// };

// type BookingRow = {
//   id: string;
//   full_name: string | null;
//   service_type: string | null;
//   preferred_date: string | null;
//   status: string | null;
//   created_at: string | null;
// };

// type OrderItemRow = {
//   product_name_snapshot: string | null;
//   quantity: number | null;
// };

// type OrderRow = {
//   id: string;
//   customer_name: string | null;
//   total_amount: number | null;
//   fulfillment_type: string | null;
//   order_status: string | null;
//   payment_status: string | null;
//   created_at: string | null;
//   order_items: OrderItemRow[] | null;
// };

// /* =========================================================
//    PAGE
// ========================================================= */

// export default async function AdminDashboardPage() {
//   /* =======================================================
//      1. GET LOGGED-IN USER
//   ======================================================= */

//   const user = await getCurrentUser();

//   if (!user) {
//     return null;
//   }

//   /*
//    * Normal Supabase client:
//    * used for the dashboard's business data.
//    */
//   const supabase = createClient();

//   /*
//    * Server-only admin client:
//    * used only to reliably find the logged-in user's
//    * business membership.
//    */
//   const adminClient = createAdminClient();

//   /* =======================================================
//      2. GET ADMIN BUSINESS
//   ======================================================= */

//   const {
//     data: membership,
//     error: membershipError,
//   } = await adminClient
//     .from("business_admins")
//     .select("business_id")
//     .eq("user_id", user.id)
//     .maybeSingle();

//   if (membershipError) {
//     return (
//       <DashboardError
//         title="Could not load admin membership"
//         message={membershipError.message}
//       />
//     );
//   }

//   if (!membership?.business_id) {
//     return (
//       <DashboardError
//         title="Business not found"
//         message="This admin account is not linked to a Syd Braids business."
//       />
//     );
//   }

//   const businessId = membership.business_id;

//   /* =======================================================
//      3. ORDER COUNTS + SHOP INCOME
//   ======================================================= */

//   const [
//     requestedOrdersResult,
//     pendingPaymentsResult,
//     paidOrdersResult,
//   ] = await Promise.all([
//     supabase
//       .from("orders")
//       .select("id", {
//         count: "exact",
//         head: true,
//       })
//       .eq("business_id", businessId)
//       .eq("order_status", "requested"),

//     supabase
//       .from("orders")
//       .select("id", {
//         count: "exact",
//         head: true,
//       })
//       .eq("business_id", businessId)
//       .eq("payment_status", "pending")
//       .neq("order_status", "cancelled"),

//     supabase
//       .from("orders")
//       .select("total_amount")
//       .eq("business_id", businessId)
//       .eq("payment_status", "paid"),
//   ]);

//   const requestedCount =
//     requestedOrdersResult.count ?? 0;

//   const pendingPaymentCount =
//     pendingPaymentsResult.count ?? 0;

//   const shopIncome =
//     paidOrdersResult.data?.reduce(
//       (total, order) =>
//         total + Number(order.total_amount ?? 0),
//       0
//     ) ?? 0;

//   /* =======================================================
//      4. PRODUCTS + STOCK
//   ======================================================= */

//   const {
//     data: productsData,
//     error: productsError,
//   } = await supabase
//     .from("products")
//     .select(
//       `
//       id,
//       name,
//       colour,
//       stock_quantity,
//       low_stock_threshold
//       `
//     )
//     .eq("business_id", businessId);

//   if (productsError) {
//     console.error(
//       "Dashboard products query:",
//       productsError
//     );
//   }

//   const products =
//     (productsData as ProductRow[] | null) ?? [];

//   /*
//    * We derive stock state.
//    *
//    * Out of stock:
//    * stock_quantity === 0
//    *
//    * Low stock:
//    * stock > 0 && stock <= threshold
//    */

//   const outOfStockProducts = products.filter(
//     (product) =>
//       Number(product.stock_quantity ?? 0) === 0
//   );

//   const lowStockProducts = products.filter(
//     (product) => {
//       const stock = Number(
//         product.stock_quantity ?? 0
//       );

//       const threshold = Number(
//         product.low_stock_threshold ?? 0
//       );

//       return (
//         stock > 0 &&
//         threshold > 0 &&
//         stock <= threshold
//       );
//     }
//   );

//   const stockAlerts = [
//     ...outOfStockProducts,
//     ...lowStockProducts,
//   ]
//     .sort(
//       (a, b) =>
//         Number(a.stock_quantity ?? 0) -
//         Number(b.stock_quantity ?? 0)
//     )
//     .slice(0, 5);

//   /* =======================================================
//      5. BOOKINGS
//   ======================================================= */

//   const {
//     count: pendingBookingCountRaw,
//     error: pendingBookingError,
//   } = await supabase
//     .from("bookings")
//     .select("id", {
//       count: "exact",
//       head: true,
//     })
//     .eq("business_id", businessId)
//     .in("status", ["requested", "pending"]);

//   if (pendingBookingError) {
//     console.error(
//       "Dashboard pending bookings query:",
//       pendingBookingError
//     );
//   }

//   const pendingBookingCount =
//     pendingBookingCountRaw ?? 0;

//   const {
//     data: recentBookingsData,
//     error: recentBookingsError,
//   } = await supabase
//     .from("bookings")
//     .select(
//       `
//       id,
//       full_name,
//       service_type,
//       preferred_date,
//       status,
//       created_at
//       `
//     )
//     .eq("business_id", businessId)
//     .order("created_at", {
//       ascending: false,
//     })
//     .limit(5);

//   if (recentBookingsError) {
//     console.error(
//       "Dashboard recent bookings query:",
//       recentBookingsError
//     );
//   }

//   const recentBookings =
//     (recentBookingsData as BookingRow[] | null) ??
//     [];

//   /* =======================================================
//      6. RECENT ORDERS
//   ======================================================= */

//   const {
//     data: recentOrdersData,
//     error: recentOrdersError,
//   } = await supabase
//     .from("orders")
//     .select(
//       `
//       id,
//       customer_name,
//       total_amount,
//       fulfillment_type,
//       order_status,
//       payment_status,
//       created_at,
//       order_items (
//         product_name_snapshot,
//         quantity
//       )
//       `
//     )
//     .eq("business_id", businessId)
//     .order("created_at", {
//       ascending: false,
//     })
//     .limit(5);

//   if (recentOrdersError) {
//     console.error(
//       "Dashboard recent orders query:",
//       recentOrdersError
//     );
//   }

//   const recentOrders =
//     (recentOrdersData as OrderRow[] | null) ??
//     [];

//   /* =======================================================
//      7. UI
//   ======================================================= */

//   return (
//     <div className="min-h-screen bg-canvas">
//       {/* ADMIN HEADER */}

//       <AdminHeader
//         pageTitle="Overview"
//         subtitle="A quick look at what needs your attention today."
//         adminEmail={user.email}
//       />

//       <main className="mx-auto max-w-7xl p-4 sm:p-5 md:p-8">
//         {/* ============================================= */}
//         {/* INTRO                                         */}
//         {/* ============================================= */}

//         <section className="mb-6 md:mb-8">
//           <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
//             Syd Braids Admin
//           </p>

//           <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
//             <div>
//               <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
//                 Business overview
//               </h2>

//               <p className="mt-1 max-w-xl text-[12.5px] leading-5 text-soft md:text-sm">
//                 Orders, bookings, stock and income
//                 that need your attention.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* ============================================= */}
//         {/* METRIC CARDS                                  */}
//         {/* ============================================= */}

//         <section className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
//           <DashboardStatCard
//             label="Requested orders"
//             value={requestedCount}
//             href="/admin/orders?status=requested"
//           />

//           <DashboardStatCard
//             label="Pending payments"
//             value={pendingPaymentCount}
//             href="/admin/orders?payment=pending"
//             tone="warning"
//           />

//           <DashboardStatCard
//             label="Pending bookings"
//             value={pendingBookingCount}
//             href="/admin/bookings?status=requested"
//             tone="warning"
//           />

//           <DashboardStatCard
//             label="Shop income"
//             value={formatNaira(shopIncome)}
//             href="/admin/orders?payment=paid"
//           />

//           <DashboardStatCard
//             label="Low stock"
//             value={lowStockProducts.length}
//             href="/admin/products?stock=low"
//             tone="warning"
//           />

//           <DashboardStatCard
//             label="Out of stock"
//             value={outOfStockProducts.length}
//             href="/admin/products?stock=out"
//             tone="danger"
//           />
//         </section>

//         {/* ============================================= */}
//         {/* NEEDS ATTENTION                               */}
//         {/* ============================================= */}

//         <section className="mb-8">
//           <NeedsAttention
//             requestedOrders={requestedCount}
//             pendingPayments={pendingPaymentCount}
//             pendingBookings={pendingBookingCount}
//             lowStock={lowStockProducts.length}
//             outOfStock={outOfStockProducts.length}
//           />
//         </section>

//         {/* ============================================= */}
//         {/* QUICK ACTIONS                                 */}
//         {/* ============================================= */}

//         <section className="mb-10">
//           <div className="mb-3">
//             <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-soft">
//               Quick actions
//             </p>
//           </div>

//           <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
//             <Link
//               href="/admin/products/new"
//               className="
//                 flex
//                 items-center
//                 justify-center
//                 rounded-xl
//                 bg-ink
//                 px-4
//                 py-3
//                 text-center
//                 font-mono
//                 text-[9px]
//                 font-bold
//                 uppercase
//                 tracking-wide
//                 text-white
//                 transition
//                 hover:bg-wine
//                 sm:text-[10px]
//               "
//             >
//               + Add product
//             </Link>

//             <Link
//               href="/admin/portfolio/new"
//               className="
//                 flex
//                 items-center
//                 justify-center
//                 rounded-xl
//                 border
//                 border-ink
//                 bg-white
//                 px-4
//                 py-3
//                 text-center
//                 font-mono
//                 text-[9px]
//                 font-bold
//                 uppercase
//                 tracking-wide
//                 text-ink
//                 transition
//                 hover:bg-ink
//                 hover:text-white
//                 sm:text-[10px]
//               "
//             >
//               + Add portfolio
//             </Link>

//             <Link
//               href="/admin/orders"
//               className="
//                 flex
//                 items-center
//                 justify-center
//                 rounded-xl
//                 border
//                 border-line
//                 bg-white
//                 px-4
//                 py-3
//                 text-center
//                 font-mono
//                 text-[9px]
//                 font-bold
//                 uppercase
//                 tracking-wide
//                 text-soft
//                 transition
//                 hover:text-ink
//                 sm:text-[10px]
//               "
//             >
//               View orders
//             </Link>

//             <Link
//               href="/admin/portfolio"
//               className="
//                 flex
//                 items-center
//                 justify-center
//                 rounded-xl
//                 border
//                 border-line
//                 bg-white
//                 px-4
//                 py-3
//                 text-center
//                 font-mono
//                 text-[9px]
//                 font-bold
//                 uppercase
//                 tracking-wide
//                 text-soft
//                 transition
//                 hover:text-ink
//                 sm:text-[10px]
//               "
//             >
//               Manage portfolio
//             </Link>
//           </div>
//         </section>

//         {/* ============================================= */}
//         {/* ORDERS + STOCK                                */}
//         {/* ============================================= */}

//         <div className="grid gap-8 lg:grid-cols-2">
//           {/* RECENT ORDERS */}

//           <section>
//             <SectionHeading
//               eyebrow="Sales"
//               title="Recent orders"
//               href="/admin/orders"
//               linkLabel="View all"
//             />

//             <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
//               {recentOrders.length === 0 ? (
//                 <EmptyState message="No orders yet." />
//               ) : (
//                 <div className="divide-y divide-line">
//                   {recentOrders.map((order) => {
//                     const firstItem =
//                       order.order_items?.[0];

//                     const additionalItems =
//                       Math.max(
//                         (order.order_items?.length ??
//                           0) - 1,
//                         0
//                       );

//                     return (
//                       <Link
//                         key={order.id}
//                         href={`/admin/orders/${order.id}`}
//                         className="
//                           flex
//                           items-center
//                           justify-between
//                           gap-4
//                           p-4
//                           transition
//                           hover:bg-canvasDeep
//                         "
//                       >
//                         <div className="min-w-0">
//                           <p className="truncate text-sm font-semibold text-ink">
//                             {order.customer_name ??
//                               "Customer"}
//                           </p>

//                           <p className="mt-1 truncate text-[11.5px] text-soft">
//                             {firstItem?.product_name_snapshot ??
//                               "Order"}

//                             {additionalItems > 0
//                               ? ` +${additionalItems} more`
//                               : ""}
//                           </p>

//                           <p className="mt-1 text-[9px] font-mono uppercase tracking-wide text-soft">
//                             {order.fulfillment_type ??
//                               "—"}
//                           </p>
//                         </div>

//                         <div className="shrink-0 text-right">
//                           <p className="font-mono text-[13px] font-bold text-ink">
//                             {formatNaira(
//                               Number(
//                                 order.total_amount ??
//                                   0
//                               )
//                             )}
//                           </p>

//                           <div className="mt-2 flex flex-wrap justify-end gap-1">
//                             <OrderStatusBadge
//                               status={
//                                 order.order_status ??
//                                 "requested"
//                               }
//                             />

//                             <PaymentStatusBadge
//                               status={
//                                 order.payment_status ??
//                                 "pending"
//                               }
//                             />
//                           </div>
//                         </div>
//                       </Link>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>
//           </section>

//           {/* STOCK ALERTS */}

//           <section>
//             <SectionHeading
//               eyebrow="Inventory"
//               title="Low stock alerts"
//               href="/admin/products"
//               linkLabel="Manage"
//             />

//             <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
//               {stockAlerts.length === 0 ? (
//                 <EmptyState message="All products are sufficiently stocked." />
//               ) : (
//                 <div className="divide-y divide-line">
//                   {stockAlerts.map((product) => {
//                     const quantity = Number(
//                       product.stock_quantity ?? 0
//                     );

//                     const isOut =
//                       quantity === 0;

//                     return (
//                       <Link
//                         key={product.id}
//                         href={`/admin/products/${product.id}`}
//                         className="
//                           flex
//                           items-center
//                           justify-between
//                           gap-4
//                           p-4
//                           transition
//                           hover:bg-canvasDeep
//                         "
//                       >
//                         <div className="min-w-0">
//                           <p className="truncate text-sm font-semibold text-ink">
//                             {product.name}
//                           </p>

//                           <p className="mt-1 text-[11px] text-soft">
//                             {product.colour ??
//                               "No colour specified"}
//                           </p>
//                         </div>

//                         <div className="shrink-0 text-right">
//                           <p className="font-mono text-[13px] font-bold text-ink">
//                             {quantity} left
//                           </p>

//                           <p
//                             className={`
//                               mt-1
//                               font-mono
//                               text-[9px]
//                               font-bold
//                               uppercase
//                               tracking-wide
//                               ${
//                                 isOut
//                                   ? "text-wine"
//                                   : "text-copper"
//                               }
//                             `}
//                           >
//                             {isOut
//                               ? "Out of stock"
//                               : "Low stock"}
//                           </p>
//                         </div>
//                       </Link>
//                     );
//                   })}
//                 </div>
//               )}
//             </div>
//           </section>
//         </div>

//         {/* ============================================= */}
//         {/* BOOKINGS                                      */}
//         {/* ============================================= */}

//         <section className="mt-8">
//           <SectionHeading
//             eyebrow="Appointments"
//             title="Recent booking requests"
//             href="/admin/bookings"
//             linkLabel="View all"
//           />

//           <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
//             {recentBookings.length === 0 ? (
//               <EmptyState message="No booking requests yet." />
//             ) : (
//               <div className="divide-y divide-line">
//                 {recentBookings.map((booking) => (
//                   <Link
//                     key={booking.id}
//                     href={`/admin/bookings/${booking.id}`}
//                     className="
//                       flex
//                       items-center
//                       justify-between
//                       gap-4
//                       p-4
//                       transition
//                       hover:bg-canvasDeep
//                     "
//                   >
//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-semibold text-ink">
//                         {booking.full_name ??
//                           "Customer"}
//                       </p>

//                       <p className="mt-1 truncate text-[11.5px] text-soft">
//                         {booking.service_type ??
//                           "Service not specified"}
//                       </p>
//                     </div>

//                     <div className="shrink-0 text-right">
//                       <p className="text-[11px] font-medium text-ink">
//                         {booking.preferred_date ??
//                           "No date"}
//                       </p>

//                       <p className="mt-1 font-mono text-[9px] font-bold uppercase tracking-wide text-copper">
//                         {booking.status ??
//                           "Requested"}
//                       </p>
//                     </div>
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }

// /* =========================================================
//    SMALL SHARED PIECES
// ========================================================= */

// function DashboardError({
//   title,
//   message,
// }: {
//   title: string;
//   message: string;
// }) {
//   return (
//     <div className="flex min-h-[70vh] items-center justify-center p-5">
//       <div className="w-full max-w-md rounded-2xl border border-wine/20 bg-white p-6 text-center shadow-sm">
//         <p className="font-display text-xl font-semibold text-ink">
//           {title}
//         </p>

//         <p className="mt-2 text-sm leading-6 text-soft">
//           {message}
//         </p>
//       </div>
//     </div>
//   );
// }

// function SectionHeading({
//   eyebrow,
//   title,
//   href,
//   linkLabel,
// }: {
//   eyebrow: string;
//   title: string;
//   href: string;
//   linkLabel: string;
// }) {
//   return (
//     <div className="mb-3 flex items-end justify-between gap-4">
//       <div>
//         <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
//           {eyebrow}
//         </p>

//         <h2 className="mt-1 font-display text-xl font-semibold text-ink">
//           {title}
//         </h2>
//       </div>

//       <Link
//         href={href}
//         className="shrink-0 font-mono text-[9px] font-bold uppercase tracking-wide text-wine sm:text-[10px]"
//       >
//         {linkLabel} →
//       </Link>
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
import DashboardStatCard from "@/components/admin/DashboardStatCard";
import OrderStatusBadge from "@/components/admin/OrderStatusBadge";
import PaymentStatusBadge from "@/components/admin/PaymentStatusBadge";
import EmptyState from "@/components/admin/EmptyState";
import NeedsAttention from "@/components/admin/NeedsAttention";

import { formatNaira } from "@/lib/format";

export const dynamic =
  "force-dynamic";

/* =========================================================
   TYPES
========================================================= */

type ProductRow = {
  id: string;
  name: string;
  colour: string | null;
  stock_quantity:
    | number
    | null;
  low_stock_threshold:
    | number
    | null;
};

type ServiceSummary = {
  id: string;
  name: string;
};

type BookingRow = {
  id: string;
  full_name: string | null;
  service_type: string | null;
  preferred_date:
    | string
    | null;
  status: string | null;
  created_at:
    | string
    | null;

  service:
    | ServiceSummary
    | ServiceSummary[]
    | null;
};

type IncomeBookingRow = {
  id: string;
  service_amount:
    | number
    | null;
};

type OrderItemRow = {
  product_name_snapshot:
    | string
    | null;

  quantity:
    | number
    | null;
};

type OrderRow = {
  id: string;

  customer_name:
    | string
    | null;

  total_amount:
    | number
    | null;

  fulfillment_type:
    | string
    | null;

  order_status:
    | string
    | null;

  payment_status:
    | string
    | null;

  created_at:
    | string
    | null;

  order_items:
    | OrderItemRow[]
    | null;
};

type ReviewRow = {
  id: string;

  customer_name:
    | string
    | null;

  rating:
    | number
    | null;

  comment:
    | string
    | null;

  is_approved:
    | boolean
    | null;

  is_featured:
    | boolean
    | null;

  created_at:
    | string
    | null;

  service:
    | ServiceSummary
    | ServiceSummary[]
    | null;
};

/* =========================================================
   PAGE
========================================================= */

export default async function AdminDashboardPage() {
  /* =======================================================
     1. USER
  ======================================================= */

  const user =
    await getCurrentUser();

  if (!user) {
    return null;
  }

  const supabase =
    createClient();

  const adminClient =
    createAdminClient();

  /* =======================================================
     2. ADMIN BUSINESS
  ======================================================= */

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
      <DashboardError
        title="Could not load admin membership"
        message={
          membershipError.message
        }
      />
    );
  }

  if (
    !membership?.business_id
  ) {
    return (
      <DashboardError
        title="Business not found"
        message="This admin account is not linked to a Syd Braids business."
      />
    );
  }

  const businessId =
    membership.business_id;

  /* =======================================================
     3. ORDERS
  ======================================================= */

  const [
    requestedOrdersResult,
    pendingPaymentsResult,
    paidOrdersResult,
  ] = await Promise.all([
    /* REQUESTED */

    supabase
      .from("orders")
      .select("id", {
        count: "exact",
        head: true,
      })
      .eq(
        "business_id",
        businessId
      )
      .eq(
        "order_status",
        "requested"
      ),

    /* PENDING PAYMENT */

    supabase
      .from("orders")
      .select("id", {
        count: "exact",
        head: true,
      })
      .eq(
        "business_id",
        businessId
      )
      .eq(
        "payment_status",
        "pending"
      )
      .neq(
        "order_status",
        "cancelled"
      ),

    /* PAID ORDERS */

    supabase
      .from("orders")
      .select(`
        id,
        total_amount
      `)
      .eq(
        "business_id",
        businessId
      )
      .eq(
        "payment_status",
        "paid"
      )
      .neq(
        "order_status",
        "cancelled"
      ),
  ]);

  const requestedCount =
    requestedOrdersResult.count ??
    0;

  const pendingPaymentCount =
    pendingPaymentsResult.count ??
    0;

  const shopIncome =
    paidOrdersResult.data?.reduce(
      (
        total,
        order
      ) =>
        total +
        Number(
          order.total_amount ??
            0
        ),
      0
    ) ?? 0;

  const paidOrdersCount =
    paidOrdersResult.data
      ?.length ?? 0;

  /* =======================================================
     4. PRODUCTS / STOCK
  ======================================================= */

  const {
    data: productsData,
    error: productsError,
  } = await supabase
    .from("products")
    .select(`
      id,
      name,
      colour,
      stock_quantity,
      low_stock_threshold
    `)
    .eq(
      "business_id",
      businessId
    );

  if (productsError) {
    console.error(
      "Dashboard products query:",
      productsError
    );
  }

  const products =
    (productsData as
      | ProductRow[]
      | null) ?? [];

  const outOfStockProducts =
    products.filter(
      (product) =>
        Number(
          product.stock_quantity ??
            0
        ) === 0
    );

  const lowStockProducts =
    products.filter(
      (product) => {
        const stock =
          Number(
            product.stock_quantity ??
              0
          );

        const threshold =
          Number(
            product.low_stock_threshold ??
              0
          );

        return (
          stock > 0 &&
          threshold > 0 &&
          stock <= threshold
        );
      }
    );

  const stockAlerts = [
    ...outOfStockProducts,
    ...lowStockProducts,
  ]
    .sort(
      (a, b) =>
        Number(
          a.stock_quantity ??
            0
        ) -
        Number(
          b.stock_quantity ??
            0
        )
    )
    .slice(0, 5);

  /* =======================================================
     5. BOOKINGS
  ======================================================= */

  const [
    pendingBookingsResult,
    completedBookingsResult,
    recentBookingsResult,
  ] = await Promise.all([
    /* PENDING */

    supabase
      .from("bookings")
      .select("id", {
        count: "exact",
        head: true,
      })
      .eq(
        "business_id",
        businessId
      )
      .in(
        "status",
        [
          "requested",
          "pending",
        ]
      ),

    /* COMPLETED */

    supabase
      .from("bookings")
      .select(`
        id,
        service_amount
      `)
      .eq(
        "business_id",
        businessId
      )
      .eq(
        "status",
        "completed"
      ),

    /* RECENT */

    supabase
      .from("bookings")
      .select(`
        id,
        full_name,
        service_type,
        preferred_date,
        status,
        created_at,

        service:services (
          id,
          name
        )
      `)
      .eq(
        "business_id",
        businessId
      )
      .order(
        "created_at",
        {
          ascending:
            false,
        }
      )
      .limit(5),
  ]);

  if (
    pendingBookingsResult.error
  ) {
    console.error(
      "Dashboard pending bookings:",
      pendingBookingsResult.error
    );
  }

  if (
    completedBookingsResult.error
  ) {
    console.error(
      "Dashboard completed bookings:",
      completedBookingsResult.error
    );
  }

  if (
    recentBookingsResult.error
  ) {
    console.error(
      "Dashboard recent bookings:",
      recentBookingsResult.error
    );
  }

  const pendingBookingCount =
    pendingBookingsResult.count ??
    0;

  const completedBookings =
    (completedBookingsResult.data as
      | IncomeBookingRow[]
      | null) ?? [];

  const completedBookingCount =
    completedBookings.length;

  const serviceIncome =
    completedBookings.reduce(
      (
        total,
        booking
      ) =>
        total +
        Number(
          booking.service_amount ??
            0
        ),
      0
    );

  const recentBookings =
    (recentBookingsResult.data as unknown as
      | BookingRow[]
      | null) ?? [];

  /* =======================================================
     6. REVIEWS
  ======================================================= */

  const [
    pendingReviewsResult,
    recentReviewsResult,
  ] = await Promise.all([
    supabase
      .from("reviews")
      .select("id", {
        count: "exact",
        head: true,
      })
      .eq(
        "business_id",
        businessId
      )
      .eq(
        "is_approved",
        false
      ),

    supabase
      .from("reviews")
      .select(`
        id,
        customer_name,
        rating,
        comment,
        is_approved,
        is_featured,
        created_at,

        service:services (
          id,
          name
        )
      `)
      .eq(
        "business_id",
        businessId
      )
      .order(
        "created_at",
        {
          ascending:
            false,
        }
      )
      .limit(4),
  ]);

  if (
    pendingReviewsResult.error
  ) {
    console.error(
      "Dashboard pending reviews:",
      pendingReviewsResult.error
    );
  }

  if (
    recentReviewsResult.error
  ) {
    console.error(
      "Dashboard recent reviews:",
      recentReviewsResult.error
    );
  }

  const pendingReviewCount =
    pendingReviewsResult.count ??
    0;

  const recentReviews =
    (recentReviewsResult.data as unknown as
      | ReviewRow[]
      | null) ?? [];

  /* =======================================================
     7. RECENT ORDERS
  ======================================================= */

  const {
    data: recentOrdersData,
    error: recentOrdersError,
  } = await supabase
    .from("orders")
    .select(`
      id,
      customer_name,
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
    .eq(
      "business_id",
      businessId
    )
    .order(
      "created_at",
      {
        ascending: false,
      }
    )
    .limit(5);

  if (
    recentOrdersError
  ) {
    console.error(
      "Dashboard recent orders:",
      recentOrdersError
    );
  }

  const recentOrders =
    (recentOrdersData as
      | OrderRow[]
      | null) ?? [];

  /* =======================================================
     8. FINANCIAL TOTALS
  ======================================================= */

  const totalIncome =
    shopIncome +
    serviceIncome;

  /* =======================================================
     9. UI
  ======================================================= */

  return (
    <div className="min-h-screen bg-canvas">
      {/* =================================================
          HEADER
      ================================================= */}

      <AdminHeader
        pageTitle="Overview"
        subtitle="A quick look at what needs your attention today."
        adminEmail={
          user.email
        }
      />

      <main className="mx-auto max-w-7xl p-4 sm:p-5 md:p-8">

        {/* =================================================
            INTRO
        ================================================= */}

        <section className="mb-6 md:mb-8">
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
            Syd Braids Admin
          </p>

          <h2 className="mt-1 font-display text-2xl font-semibold text-ink md:text-3xl">
            Business overview
          </h2>

          <p className="mt-1 max-w-xl text-[12.5px] leading-5 text-soft md:text-sm">
            Orders, appointments,
            inventory, reviews and
            income in one place.
          </p>
        </section>

        {/* =================================================
            NEEDS ATTENTION
        ================================================= */}

        <section className="mb-8">
          <NeedsAttention
            requestedOrders={
              requestedCount
            }
            pendingPayments={
              pendingPaymentCount
            }
            pendingBookings={
              pendingBookingCount
            }
            pendingReviews={
              pendingReviewCount
            }
            lowStock={
              lowStockProducts.length
            }
            outOfStock={
              outOfStockProducts.length
            }
          />
        </section>

        {/* =================================================
            ATTENTION METRICS
        ================================================= */}

        <SectionLabel>
          Needs attention
        </SectionLabel>

        <section className="mb-8 mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          <DashboardStatCard
            label="Requested orders"
            value={
              requestedCount
            }
            href="/admin/orders?status=requested"
          />

          <DashboardStatCard
            label="Pending payments"
            value={
              pendingPaymentCount
            }
            href="/admin/orders?payment=pending"
            tone="warning"
          />

          <DashboardStatCard
            label="Pending bookings"
            value={
              pendingBookingCount
            }
            href="/admin/bookings"
            tone="warning"
          />

          <DashboardStatCard
            label="Pending reviews"
            value={
              pendingReviewCount
            }
            href="/admin/reviews"
            tone="warning"
          />
        </section>

        {/* =================================================
            INCOME
        ================================================= */}

        <SectionLabel>
          Income recorded
        </SectionLabel>

        <section className="mb-8 mt-3 grid gap-3 sm:grid-cols-3">
          <DashboardStatCard
            label="Shop income"
            value={formatNaira(
              shopIncome
            )}
            href="/admin/orders?payment=paid"
          />

          <DashboardStatCard
            label="Service income"
            value={formatNaira(
              serviceIncome
            )}
            href="/admin/bookings"
          />

          <DashboardStatCard
            label="Total income"
            value={formatNaira(
              totalIncome
            )}
            href="/admin"
          />
        </section>

        <p className="-mt-5 mb-8 text-[10px] leading-4 text-soft">
          Income shown here is
          operational tracking from
          paid shop orders and
          completed services. It is
          not a formal accounting
          statement.
        </p>

        {/* =================================================
            ACTIVITY
        ================================================= */}

        <SectionLabel>
          Business activity
        </SectionLabel>

        <section className="mb-8 mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          <DashboardStatCard
            label="Paid orders"
            value={
              paidOrdersCount
            }
            href="/admin/orders?payment=paid"
          />

          <DashboardStatCard
            label="Completed services"
            value={
              completedBookingCount
            }
            href="/admin/bookings"
          />

          <DashboardStatCard
            label="Low stock"
            value={
              lowStockProducts.length
            }
            href="/admin/products"
            tone="warning"
          />

          <DashboardStatCard
            label="Out of stock"
            value={
              outOfStockProducts.length
            }
            href="/admin/products"
            tone="danger"
          />
        </section>

        {/* =================================================
            QUICK ACTIONS
        ================================================= */}

        <section className="mb-10">
          <SectionLabel>
            Quick actions
          </SectionLabel>

          <div className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">

            <QuickAction
              href="/admin/products/new"
              primary
            >
              + Add product
            </QuickAction>

            <QuickAction href="/admin/portfolio/new">
              + Add portfolio
            </QuickAction>

            <QuickAction href="/admin/orders">
              View orders
            </QuickAction>

            <QuickAction href="/admin/bookings">
              Manage bookings
            </QuickAction>

            <QuickAction href="/admin/services">
              Manage services
            </QuickAction>

            <QuickAction href="/admin/reviews">
              Review feedback
            </QuickAction>

          </div>
        </section>

        {/* =================================================
            ORDERS + STOCK
        ================================================= */}

        <div className="grid gap-8 lg:grid-cols-2">

          {/* RECENT ORDERS */}

          <section>
            <SectionHeading
              eyebrow="Sales"
              title="Recent orders"
              href="/admin/orders"
              linkLabel="View all"
            />

            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
              {recentOrders.length ===
              0 ? (
                <EmptyState message="No orders yet." />
              ) : (
                <div className="divide-y divide-line">
                  {recentOrders.map(
                    (order) => {
                      const firstItem =
                        order
                          .order_items?.[0];

                      const additionalItems =
                        Math.max(
                          (order
                            .order_items
                            ?.length ??
                            0) - 1,
                          0
                        );

                      return (
                        <Link
                          key={
                            order.id
                          }
                          href={`/admin/orders/${order.id}`}
                          className="flex items-center justify-between gap-4 p-4 transition hover:bg-canvasDeep"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-ink">
                              {order.customer_name ??
                                "Customer"}
                            </p>

                            <p className="mt-1 truncate text-[11.5px] text-soft">
                              {firstItem?.product_name_snapshot ??
                                "Order"}

                              {additionalItems >
                              0
                                ? ` +${additionalItems} more`
                                : ""}
                            </p>

                            <p className="mt-1 font-mono text-[9px] uppercase tracking-wide text-soft">
                              {order.fulfillment_type ??
                                "—"}
                            </p>
                          </div>

                          <div className="shrink-0 text-right">
                            <p className="font-mono text-[13px] font-bold text-ink">
                              {formatNaira(
                                Number(
                                  order.total_amount ??
                                    0
                                )
                              )}
                            </p>

                            <div className="mt-2 flex flex-wrap justify-end gap-1">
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
                        </Link>
                      );
                    }
                  )}
                </div>
              )}
            </div>
          </section>

          {/* STOCK ALERTS */}

          <section>
            <SectionHeading
              eyebrow="Inventory"
              title="Stock alerts"
              href="/admin/products"
              linkLabel="Manage"
            />

            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
              {stockAlerts.length ===
              0 ? (
                <EmptyState message="All products are sufficiently stocked." />
              ) : (
                <div className="divide-y divide-line">
                  {stockAlerts.map(
                    (product) => {
                      const quantity =
                        Number(
                          product.stock_quantity ??
                            0
                        );

                      const isOut =
                        quantity === 0;

                      return (
                        <Link
                          key={
                            product.id
                          }
                          href={`/admin/products/${product.id}`}
                          className="flex items-center justify-between gap-4 p-4 transition hover:bg-canvasDeep"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-ink">
                              {
                                product.name
                              }
                            </p>

                            <p className="mt-1 text-[11px] text-soft">
                              {product.colour ??
                                "No colour specified"}
                            </p>
                          </div>

                          <div className="shrink-0 text-right">
                            <p className="font-mono text-[13px] font-bold text-ink">
                              {
                                quantity
                              }{" "}
                              left
                            </p>

                            <p
                              className={`
                                mt-1
                                font-mono
                                text-[9px]
                                font-bold
                                uppercase
                                tracking-wide

                                ${
                                  isOut
                                    ? "text-wine"
                                    : "text-copper"
                                }
                              `}
                            >
                              {isOut
                                ? "Out of stock"
                                : "Low stock"}
                            </p>
                          </div>
                        </Link>
                      );
                    }
                  )}
                </div>
              )}
            </div>
          </section>
        </div>

        {/* =================================================
            BOOKINGS + REVIEWS
        ================================================= */}

        <div className="mt-8 grid gap-8 lg:grid-cols-2">

          {/* BOOKINGS */}

          <section>
            <SectionHeading
              eyebrow="Appointments"
              title="Recent bookings"
              href="/admin/bookings"
              linkLabel="View all"
            />

            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
              {recentBookings.length ===
              0 ? (
                <EmptyState message="No booking requests yet." />
              ) : (
                <div className="divide-y divide-line">
                  {recentBookings.map(
                    (booking) => {
                      const service =
                        Array.isArray(
                          booking.service
                        )
                          ? booking
                              .service[0]
                          : booking.service;

                      return (
                        <Link
                          key={
                            booking.id
                          }
                          href={`/admin/bookings/${booking.id}`}
                          className="flex items-center justify-between gap-4 p-4 transition hover:bg-canvasDeep"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-ink">
                              {booking.full_name ??
                                "Customer"}
                            </p>

                            <p className="mt-1 truncate text-[11.5px] text-soft">
                              {service?.name ??
                                "Service not specified"}
                            </p>

                            <p className="mt-1 font-mono text-[8px] uppercase tracking-wide text-soft">
                              {booking.service_type ===
                              "home"
                                ? "Home service"
                                : booking.service_type ===
                                    "visit"
                                  ? "Visit Syd"
                                  : "Location not set"}
                            </p>
                          </div>

                          <div className="shrink-0 text-right">
                            <p className="text-[11px] font-medium text-ink">
                              {formatShortDate(
                                booking.preferred_date
                              )}
                            </p>

                            <p className="mt-1 font-mono text-[9px] font-bold uppercase tracking-wide text-copper">
                              {prettyStatus(
                                booking.status
                              )}
                            </p>
                          </div>
                        </Link>
                      );
                    }
                  )}
                </div>
              )}
            </div>
          </section>

          {/* REVIEWS */}

          <section>
            <SectionHeading
              eyebrow="Feedback"
              title="Recent reviews"
              href="/admin/reviews"
              linkLabel="Manage"
            />

            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
              {recentReviews.length ===
              0 ? (
                <EmptyState message="No customer reviews yet." />
              ) : (
                <div className="divide-y divide-line">
                  {recentReviews.map(
                    (review) => {
                      const service =
                        Array.isArray(
                          review.service
                        )
                          ? review
                              .service[0]
                          : review.service;

                      return (
                        <Link
                          key={
                            review.id
                          }
                          href="/admin/reviews"
                          className="block p-4 transition hover:bg-canvasDeep"
                        >
                          <div className="flex items-start justify-between gap-4">

                            <div className="min-w-0">
                              <div className="flex items-center gap-2">

                                <div className="text-[12px] tracking-tight text-[#B98545]">
                                  {renderStars(
                                    Number(
                                      review.rating ??
                                        0
                                    )
                                  )}
                                </div>

                                <span
                                  className={`
                                    rounded-full
                                    px-2
                                    py-0.5
                                    font-mono
                                    text-[7px]
                                    font-bold
                                    uppercase
                                    tracking-wide

                                    ${
                                      review.is_approved
                                        ? "bg-[#3E6B4A]/10 text-[#3E6B4A]"
                                        : "bg-[#D8B07A]/15 text-[#8C632E]"
                                    }
                                  `}
                                >
                                  {review.is_approved
                                    ? "Published"
                                    : "Pending"}
                                </span>
                              </div>

                              <p className="mt-2 truncate text-sm font-semibold text-ink">
                                {review.customer_name ??
                                  "Customer"}
                              </p>

                              <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-soft">
                                {review.comment ??
                                  "No comment"}
                              </p>

                              {service?.name && (
                                <p className="mt-2 font-mono text-[8px] uppercase tracking-wide text-soft">
                                  {
                                    service.name
                                  }
                                </p>
                              )}
                            </div>

                            {review.is_featured && (
                              <span className="shrink-0 rounded-full bg-[#D8B07A]/15 px-2 py-1 font-mono text-[7px] font-bold uppercase tracking-wide text-[#8C632E]">
                                Featured
                              </span>
                            )}
                          </div>
                        </Link>
                      );
                    }
                  )}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

/* =========================================================
   DASHBOARD ERROR
========================================================= */

function DashboardError({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center p-5">
      <div className="w-full max-w-md rounded-2xl border border-wine/20 bg-white p-6 text-center shadow-sm">
        <p className="font-display text-xl font-semibold text-ink">
          {title}
        </p>

        <p className="mt-2 text-sm leading-6 text-soft">
          {message}
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   SECTION LABEL
========================================================= */

function SectionLabel({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-soft">
      {children}
    </p>
  );
}

/* =========================================================
   QUICK ACTION
========================================================= */

function QuickAction({
  href,
  primary = false,
  children,
}: {
  href: string;
  primary?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`
        flex
        items-center
        justify-center
        rounded-xl
        border
        px-4
        py-3
        text-center
        font-mono
        text-[9px]
        font-bold
        uppercase
        tracking-wide
        transition
        sm:text-[10px]

        ${
          primary
            ? "border-ink bg-ink text-white hover:bg-wine"
            : "border-line bg-white text-soft hover:border-ink hover:text-ink"
        }
      `}
    >
      {children}
    </Link>
  );
}

/* =========================================================
   SECTION HEADING
========================================================= */

function SectionHeading({
  eyebrow,
  title,
  href,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <div className="mb-3 flex items-end justify-between gap-4">
      <div>
        <p className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-wine">
          {eyebrow}
        </p>

        <h2 className="mt-1 font-display text-xl font-semibold text-ink">
          {title}
        </h2>
      </div>

      <Link
        href={href}
        className="shrink-0 font-mono text-[9px] font-bold uppercase tracking-wide text-wine sm:text-[10px]"
      >
        {linkLabel} →
      </Link>
    </div>
  );
}

/* =========================================================
   HELPERS
========================================================= */

function prettyStatus(
  value:
    | string
    | null
) {
  if (!value) {
    return "Requested";
  }

  return value
    .replaceAll(
      "_",
      " "
    )
    .replace(
      /\b\w/g,
      (character) =>
        character.toUpperCase()
    );
}

function formatShortDate(
  value:
    | string
    | null
) {
  if (!value) {
    return "No date";
  }

  const date =
    new Date(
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
    }
  ).format(date);
}

function renderStars(
  rating: number
) {
  const safeRating =
    Math.max(
      0,
      Math.min(
        5,
        rating
      )
    );

  return `${"★".repeat(
    safeRating
  )}${"☆".repeat(
    5 - safeRating
  )}`;
}