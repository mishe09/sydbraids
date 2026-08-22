// import { createServerClient } from "@supabase/ssr";
// import { cookies } from "next/headers";

// // Used in Server Components / Server Actions. Still runs as the
// // anon role by default (RLS applies) unless you swap in the
// // service role key for a specific trusted admin operation.
// export function createClient() {
//   const cookieStore = cookies();

//   return createServerClient(
//     process.env.NEXT_PUBLIC_SUPABASE_URL!,
//     process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
//     {
//       cookies: {
//         get(name: string) {
//           return cookieStore.get(name)?.value;
//         },
//         set(name: string, value: string, options) {
//           try {
//             cookieStore.set({ name, value, ...options });
//           } catch {
//             // called from a Server Component with no writable cookie store — ignore
//           }
//         },
//         remove(name: string, options) {
//           try {
//             cookieStore.set({ name, value: "", ...options });
//           } catch {
//             // ignore
//           }
//         },
//       },
//     }
//   );
// }

// // ADMIN ONLY — bypasses RLS entirely using the service role key.
// // Only ever import this inside code that already checks the user
// // is a logged-in business admin (e.g. /app/admin/** server actions).
// // Never import this into anything reachable by an anonymous visitor.
// export function createAdminClient() {
//   const { createClient: createRawClient } = require("@supabase/supabase-js");
//   return createRawClient(
//     process.env.NEXT_PUBLIC_SUPABASE_URL!,
//     process.env.SUPABASE_SERVICE_ROLE_KEY!,
//     { auth: { persistSession: false } }
//   );
// }

import {
  createServerClient,
  type CookieOptions,
} from "@supabase/ssr";

import { cookies } from "next/headers";

export function createClient() {
  const cookieStore = cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },

        set(
          name: string,
          value: string,
          options: CookieOptions
        ) {
          try {
            cookieStore.set({
              name,
              value,
              ...options,
            });
          } catch {
            /*
             * Setting cookies from a Server Component
             * can fail. Middleware handles session
             * refreshing for us.
             */
          }
        },

        remove(
          name: string,
          options: CookieOptions
        ) {
          try {
            cookieStore.set({
              name,
              value: "",
              ...options,
            });
          } catch {
            /*
             * Ignore cookie writes from Server Components.
             */
          }
        },
      },
    }
  );
}

/* =========================================================
   ADMIN CLIENT
========================================================= */

export function createAdminClient() {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      cookies: {
        get() {
          return undefined;
        },

        set() {},

        remove() {},
      },
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}