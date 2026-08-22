// // import { redirect } from "next/navigation";
// // import { getCurrentUser, getAdminForUser } from "@/lib/admin/auth";
// // import AdminSidebar from "@/components/admin/AdminSidebar";

// // export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
// //   const user = await getCurrentUser();

// //   if (!user) {
// //     redirect("/admin/login");
// //   }

// //   const admin = await getAdminForUser(user.id);

// //   if (!admin) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center px-5 text-center">
// //         <div>
// //           <div className="font-display font-semibold text-xl mb-2">Access denied</div>
// //           <p className="text-sm text-soft max-w-xs">
// //             You're signed in as <b>{user.email}</b>, but this account isn't registered as a Syd
// //             Braids admin. Contact your developer if this is unexpected.
// //           </p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="flex">
// //       <AdminSidebar businessName={admin.business_name} />
// //       <div className="flex-1 min-w-0">{children}</div>
// //     </div>
// //   );
// // }
// import { redirect } from "next/navigation";
// import { getCurrentUser, getAdminForUser } from "@/lib/admin/auth";
// import AdminSidebar from "@/components/admin/AdminSidebar";

// export default async function ProtectedAdminLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const user = await getCurrentUser();

//   if (!user) {
//     redirect("/admin/login");
//   }

//   const admin = await getAdminForUser(user.id);

//   if (!admin) {
//     return (
//       <div className="min-h-screen flex items-center justify-center px-5 text-center">
//         <div>
//           <div className="font-display font-semibold text-xl mb-2">
//             Access denied
//           </div>

//           <p className="text-sm text-soft max-w-xs">
//             You&apos;re signed in as <b>{user.email}</b>, but this account
//             isn&apos;t registered as a Syd Braids admin. Contact your developer
//             if this is unexpected.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex">
//       <AdminSidebar businessName={admin.business_name} />

//       <div className="flex-1 min-w-0">
//         {children}
//       </div>
//     </div>
//   );
// }
import { redirect } from "next/navigation";

import {
  createClient,
  createAdminClient,
} from "@/lib/supabase/server";

import AdminSidebar from "@/components/admin/AdminSidebar";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Normal Supabase client:
  // used only to read the logged-in user's session.
  const supabase = createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  // Not logged in → go to admin login
  if (userError || !user) {
    redirect("/admin/login");
  }

  // Server-only admin client:
  // used to verify business membership without RLS hiding the row.
  const adminClient = createAdminClient();

  const {
    data: membership,
    error: membershipError,
  } = await adminClient
    .from("business_admins")
    .select("user_id, business_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (membershipError) {
    return (
      <div className="flex min-h-screen items-center justify-center px-5">
        <div className="max-w-md rounded-2xl border border-red-200 bg-white p-6">
          <h1 className="font-display text-xl font-semibold text-red-700">
            Admin membership error
          </h1>

          <p className="mt-3 text-sm text-gray-700">
            {membershipError.message}
          </p>
        </div>
      </div>
    );
  }

  if (!membership) {
    return (
      <div className="flex min-h-screen items-center justify-center px-5 text-center">
        <div>
          <div className="mb-2 font-display text-xl font-semibold">
            Access denied
          </div>

          <p className="max-w-xs text-sm text-soft">
            You&apos;re signed in as <b>{user.email}</b>, but no matching
            business admin record was found.
          </p>

          <p className="mt-3 break-all text-[11px] text-soft">
            User ID: {user.id}
          </p>
        </div>
      </div>
    );
  }

  // Get the business separately
  const {
    data: business,
    error: businessError,
  } = await adminClient
    .from("businesses")
    .select("id, business_name, slug")
    .eq("id", membership.business_id)
    .maybeSingle();

  if (businessError) {
    return (
      <div className="flex min-h-screen items-center justify-center px-5">
        <div className="max-w-md rounded-2xl border border-red-200 bg-white p-6">
          <h1 className="font-display text-xl font-semibold text-red-700">
            Business lookup error
          </h1>

          <p className="mt-3 text-sm text-gray-700">
            {businessError.message}
          </p>
        </div>
      </div>
    );
  }

  if (!business) {
    return (
      <div className="flex min-h-screen items-center justify-center px-5">
        <div className="text-center">
          <h1 className="font-display text-xl font-semibold">
            Business not found
          </h1>

          <p className="mt-2 text-sm text-soft">
            The admin membership exists, but the linked business could not be
            found.
          </p>
        </div>
      </div>
    );
  }

  // Make sure this is Syd Braids
  if (business.slug !== "syd-braids") {
    return (
      <div className="flex min-h-screen items-center justify-center px-5">
        <div className="text-center">
          <h1 className="font-display text-xl font-semibold">
            Wrong business
          </h1>

          <p className="mt-2 text-sm text-soft">
            This account is linked to a different business.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <AdminSidebar
        businessName={business.business_name ?? "Syd Braids"}
      />

      <div className="min-w-0 flex-1">
        {children}
      </div>
    </div>
  );
}