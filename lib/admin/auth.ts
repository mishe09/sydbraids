// // // // import { createClient } from "@/lib/supabase/server";
// // // // import type { User } from "@supabase/supabase-js";

// // // // export interface AdminMembership {
// // // //   business_id: string;
// // // //   business_name: string | null;
// // // //   role: string;
// // // // }

// // // // /** Returns the current authenticated user, or null if not logged in. */
// // // // export async function getCurrentUser(): Promise<User | null> {
// // // //   const supabase = createClient();
// // // //   const {
// // // //     data: { user },
// // // //   } = await supabase.auth.getUser();
// // // //   return user;
// // // // }

// // // // /**
// // // //  * Looks up whether this user is a registered admin for a business.
// // // //  * Returns null if they're logged in but NOT an admin — that's a
// // // //  * distinct case from "not logged in" and must be handled separately
// // // //  * (access denied, not a redirect loop back to login).
// // // //  */
// // // // export async function getAdminForUser(userId: string): Promise<AdminMembership | null> {
// // // //   const supabase = createClient();

// // // //   const { data, error } = await supabase
// // // //     .from("business_admins")
// // // //     .select("business_id, role, businesses(name)")
// // // //     .eq("user_id", userId)
// // // //     .maybeSingle();

// // // //   if (error || !data) return null;

// // // //   return {
// // // //     business_id: data.business_id,
// // // //     business_name: (data as any).businesses?.name ?? null,
// // // //     role: data.role ?? "admin",
// // // //   };
// // // // }



// // // import {
// // //   createClient,
// // //   createAdminClient,
// // // } from "@/lib/supabase/server";

// // // import type { User } from "@supabase/supabase-js";

// // // export interface AdminMembership {
// // //   business_id: string;
// // //   business_name: string | null;
// // //   role: string;
// // // }

// // // /**
// // //  * Returns the currently authenticated Supabase user.
// // //  *
// // //  * This uses the normal server client because we need
// // //  * the user's real authenticated session/cookies.
// // //  */
// // // export async function getCurrentUser(): Promise<User | null> {
// // //   const supabase = createClient();

// // //   const {
// // //     data: { user },
// // //     error,
// // //   } = await supabase.auth.getUser();

// // //   if (error) {
// // //     console.error(
// // //       "getCurrentUser: failed to read authenticated user",
// // //       error
// // //     );

// // //     return null;
// // //   }

// // //   return user;
// // // }

// // // /**
// // //  * Checks whether an authenticated user belongs to
// // //  * business_admins.
// // //  *
// // //  * The service-role client is used ONLY on the server
// // //  * after authentication, preventing RLS from accidentally
// // //  * hiding the membership row.
// // //  */
// // // export async function getAdminForUser(
// // //   userId: string
// // // ): Promise<AdminMembership | null> {
// // //   const supabase = createAdminClient();

// // //   const { data, error } = await supabase
// // //     .from("business_admins")
// // //     .select(`
// // //       business_id,
// // //       role,
// // //       businesses (
// // //         business_name
// // //       )
// // //     `)
// // //     .eq("user_id", userId)
// // //     .maybeSingle();

// // //   if (error) {
// // //     console.error(
// // //       "getAdminForUser: failed to load admin membership",
// // //       error
// // //     );

// // //     return null;
// // //   }

// // //   if (!data) {
// // //     console.warn(
// // //       "getAdminForUser: no business_admins row for user",
// // //       userId
// // //     );

// // //     return null;
// // //   }

// // //   const business = data.businesses as
// // //     | { business_name?: string | null }
// // //     | null;

// // //   return {
// // //     business_id: data.business_id,
// // //     business_name:
// // //       business?.business_name ?? null,
// // //     role: data.role ?? "admin",
// // //   };
// // // }


// // import {
// //   createClient,
// //   createAdminClient,
// // } from "@/lib/supabase/server";

// // import type { User } from "@supabase/supabase-js";

// // export interface AdminMembership {
// //   business_id: string;
// //   business_name: string | null;
// //   role: string;
// // }

// // export async function getCurrentUser(): Promise<User | null> {
// //   const supabase = createClient();

// //   const {
// //     data: { user },
// //     error,
// //   } = await supabase.auth.getUser();

// //   if (error) {
// //     console.error(
// //       "getCurrentUser: failed to read authenticated user",
// //       error
// //     );

// //     return null;
// //   }

// //   return user;
// // }

// // export async function getAdminForUser(
// //   userId: string
// // ): Promise<AdminMembership | null> {
// //   const supabase = createAdminClient();

// //   const { data, error } = await supabase
// //     .from("business_admins")
// //     .select(`
// //       business_id,
// //       role,
// //       businesses (
// //         business_name
// //       )
// //     `)
// //     .eq("user_id", userId)
// //     .maybeSingle();

// //   if (error) {
// //     console.error(
// //       "getAdminForUser: failed to load admin membership",
// //       error
// //     );

// //     return null;
// //   }

// //   if (!data) {
// //     console.warn(
// //       "getAdminForUser: no business_admins row for user",
// //       userId
// //     );

// //     return null;
// //   }

// //   const business = data.businesses as
// //     | { business_name?: string | null }
// //     | null;

// //   return {
// //     business_id: data.business_id,
// //     business_name:
// //       business?.business_name ?? null,
// //     role: data.role ?? "admin",
// //   };
// // }

// import {
//   createClient,
//   createAdminClient,
// } from "@/lib/supabase/server";

// import type { User } from "@supabase/supabase-js";

// export interface AdminMembership {
//   business_id: string;
//   business_name: string | null;
//   role: string;
// }

// /**
//  * Gets the currently logged-in user from the browser session.
//  */
// export async function getCurrentUser(): Promise<User | null> {
//   const supabase = createClient();

//   const {
//     data: { user },
//     error,
//   } = await supabase.auth.getUser();

//   if (error) {
//     console.error("AUTH USER ERROR:", error);
//     return null;
//   }

//   console.log("CURRENT USER:", user?.id, user?.email);

//   return user;
// }

// /**
//  * Checks whether the logged-in user exists in business_admins.
//  *
//  * We deliberately query business_admins first without any joins.
//  * This makes the authorization check simple and reliable.
//  */
// export async function getAdminForUser(
//   userId: string
// ): Promise<AdminMembership | null> {
//   const supabase = createAdminClient();

//   console.log("CHECKING ADMIN MEMBERSHIP FOR:", userId);

//   // STEP 1 — find the membership
//   const {
//     data: membership,
//     error: membershipError,
//   } = await supabase
//     .from("business_admins")
//     .select("*")
//     .eq("user_id", userId)
//     .maybeSingle();

//   if (membershipError) {
//     console.error(
//       "BUSINESS ADMIN LOOKUP ERROR:",
//       membershipError
//     );

//     return null;
//   }

//   if (!membership) {
//     console.error(
//       "NO BUSINESS_ADMIN ROW FOUND FOR USER:",
//       userId
//     );

//     return null;
//   }

//   console.log(
//     "BUSINESS ADMIN MEMBERSHIP FOUND:",
//     membership
//   );

//   // STEP 2 — get the business separately
//   const {
//     data: business,
//     error: businessError,
//   } = await supabase
//     .from("businesses")
//     .select("*")
//     .eq("id", membership.business_id)
//     .maybeSingle();

//   if (businessError) {
//     console.error(
//       "BUSINESS LOOKUP ERROR:",
//       businessError
//     );
//   }

//   console.log("BUSINESS FOUND:", business);

//   return {
//     business_id: membership.business_id,

//     // Support either possible column name.
//     business_name:
//       business?.business_name ??
//       business?.name ??
//       "Syd Braids",

//     role: membership.role ?? "admin",
//   };
// }




import {
  createClient,
  createAdminClient,
} from "@/lib/supabase/server";

import type { User } from "@supabase/supabase-js";

export interface AdminMembership {
  business_id: string;
  business_name: string | null;
}

/**
 * Returns the currently authenticated user.
 */
export async function getCurrentUser(): Promise<User | null> {
  const supabase = createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  return user;
}

/**
 * Checks whether this authenticated user exists
 * in business_admins.
 */
export async function getAdminForUser(
  userId: string
): Promise<AdminMembership | null> {
  const supabase = createAdminClient();

  // 1. Get membership only
  const {
    data: membership,
    error: membershipError,
  } = await supabase
    .from("business_admins")
    .select("user_id, business_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (membershipError || !membership) {
    return null;
  }

  // 2. Load the business separately
  const {
    data: business,
    error: businessError,
  } = await supabase
    .from("businesses")
    .select("id, business_name, slug")
    .eq("id", membership.business_id)
    .maybeSingle();

  if (businessError || !business) {
    return null;
  }

  // 3. Ensure this is Syd Braids
  if (business.slug !== "syd-braids") {
    return null;
  }

  return {
    business_id: membership.business_id,
    business_name: business.business_name ?? "Syd Braids",
  };
}