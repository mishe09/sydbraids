// // // "use client";

// // // import { useState } from "react";
// // // import { useRouter } from "next/navigation";
// // // import { createClient } from "@/lib/supabase/client";

// // // export default function AdminLoginPage() {
// // //   const router = useRouter();
// // //   const [email, setEmail] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const [error, setError] = useState<string | null>(null);
// // //   const [loading, setLoading] = useState(false);

// // //   async function handleSubmit(e: React.FormEvent) {
// // //     e.preventDefault();
// // //     setError(null);
// // //     setLoading(true);

// // //     const supabase = createClient();
// // //     const { error: signInError } = await supabase.auth.signInWithPassword({
// // //       email,
// // //       password,
// // //     });

// // //     setLoading(false);

// // //     if (signInError) {
// // //       setError("Incorrect email or password.");
// // //       return;
// // //     }

// // //     router.push("/admin");
// // //     router.refresh();
// // //   }

// // //   return (
// // //     <div className="min-h-screen flex items-center justify-center px-5 bg-canvas">
// // //       <div className="w-full max-w-sm">
// // //         <div className="text-center mb-8">
// // //           <div className="font-display font-bold text-2xl tracking-tight">
// // //             SYD <span className="text-wine italic font-medium">Braids</span>
// // //           </div>
// // //           <p className="text-xs font-mono uppercase tracking-wide text-soft mt-2">
// // //             Admin sign in
// // //           </p>
// // //         </div>

// // //         <form onSubmit={handleSubmit} className="flex flex-col gap-3 bg-card border border-line p-6">
// // //           <div>
// // //             <label className="text-[11px] font-mono uppercase tracking-wide text-soft block mb-1.5">
// // //               Email
// // //             </label>
// // //             <input
// // //               type="email"
// // //               required
// // //               value={email}
// // //               onChange={(e) => setEmail(e.target.value)}
// // //               className="w-full border border-line bg-white px-3 py-2.5 text-sm"
// // //               autoComplete="email"
// // //             />
// // //           </div>
// // //           <div>
// // //             <label className="text-[11px] font-mono uppercase tracking-wide text-soft block mb-1.5">
// // //               Password
// // //             </label>
// // //             <input
// // //               type="password"
// // //               required
// // //               value={password}
// // //               onChange={(e) => setPassword(e.target.value)}
// // //               className="w-full border border-line bg-white px-3 py-2.5 text-sm"
// // //               autoComplete="current-password"
// // //             />
// // //           </div>

// // //           {error && <p className="text-sm text-wine">{error}</p>}

// // //           <button
// // //             type="submit"
// // //             disabled={loading}
// // //             className="mt-2 bg-ink text-canvas py-3 font-mono text-xs font-bold uppercase tracking-wide disabled:opacity-60"
// // //           >
// // //             {loading ? "Signing in…" : "Sign in"}
// // //           </button>
// // //         </form>

// // //         <p className="text-center text-[11px] text-soft mt-5">
// // //           Access is by invitation only. Contact your developer if you need an account.
// // //         </p>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // "use client";

// // import { useState } from "react";
// // import { useRouter } from "next/navigation";
// // import { createClient } from "@/lib/supabase/client";

// // export default function AdminLoginPage() {
// //   const router = useRouter();

// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [error, setError] = useState<string | null>(null);
// //   const [loading, setLoading] = useState(false);

// //   async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
// //     e.preventDefault();

// //     setError(null);
// //     setLoading(true);

// //     try {
// //       const supabase = createClient();

// //       const { data, error: signInError } =
// //         await supabase.auth.signInWithPassword({
// //           email: email.trim(),
// //           password,
// //         });

// //       if (signInError) {
// //         console.error("Supabase login error:", {
// //           message: signInError.message,
// //           status: signInError.status,
// //           code: signInError.code,
// //         });

// //         setError(
// //           `${signInError.message}${
// //             signInError.code ? ` (${signInError.code})` : ""
// //           }`
// //         );

// //         return;
// //       }

// //       if (!data.user || !data.session) {
// //         setError("Login succeeded, but no session was created.");
// //         return;
// //       }

// //       console.log("Login successful:", data.user.email);

// //       router.replace("/admin");
// //       router.refresh();
// //     } catch (err) {
// //       console.error("Unexpected login error:", err);

// //       setError(
// //         err instanceof Error
// //           ? err.message
// //           : "Something went wrong while signing in."
// //       );
// //     } finally {
// //       setLoading(false);
// //     }
// //   }

// //   return (
// //     <div className="flex min-h-screen items-center justify-center bg-canvas px-5">
// //       <div className="w-full max-w-sm">

// //         {/* LOGO / TITLE */}

// //         <div className="mb-8 text-center">
// //           <div className="font-display text-2xl font-bold tracking-tight">
// //             SYD{" "}
// //             <span className="font-medium italic text-wine">
// //               Braids
// //             </span>
// //           </div>

// //           <p className="mt-2 font-mono text-xs uppercase tracking-wide text-soft">
// //             Admin sign in
// //           </p>
// //         </div>

// //         {/* LOGIN FORM */}

// //         <form
// //           onSubmit={handleSubmit}
// //           className="flex flex-col gap-4 border border-line bg-card p-6"
// //         >
// //           {/* EMAIL */}

// //           <div>
// //             <label
// //               htmlFor="email"
// //               className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-soft"
// //             >
// //               Email
// //             </label>

// //             <input
// //               id="email"
// //               name="email"
// //               type="email"
// //               required
// //               value={email}
// //               onChange={(e) => setEmail(e.target.value)}
// //               autoComplete="email"
// //               placeholder="Enter your email"
// //               className="
// //                 w-full
// //                 border
// //                 border-line
// //                 bg-white
// //                 px-3
// //                 py-3
// //                 text-sm
// //                 text-ink
// //                 outline-none
// //                 transition
// //                 focus:border-wine
// //               "
// //             />
// //           </div>

// //           {/* PASSWORD */}

// //           <div>
// //             <label
// //               htmlFor="password"
// //               className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-soft"
// //             >
// //               Password
// //             </label>

// //             <input
// //               id="password"
// //               name="password"
// //               type="password"
// //               required
// //               value={password}
// //               onChange={(e) => setPassword(e.target.value)}
// //               autoComplete="current-password"
// //               placeholder="Enter your password"
// //               className="
// //                 w-full
// //                 border
// //                 border-line
// //                 bg-white
// //                 px-3
// //                 py-3
// //                 text-sm
// //                 text-ink
// //                 outline-none
// //                 transition
// //                 focus:border-wine
// //               "
// //             />
// //           </div>

// //           {/* ERROR */}

// //           {error && (
// //             <div
// //               className="
// //                 border
// //                 border-wine/20
// //                 bg-wine/5
// //                 px-3
// //                 py-3
// //                 text-sm
// //                 leading-5
// //                 text-wine
// //               "
// //             >
// //               {error}
// //             </div>
// //           )}

// //           {/* LOGIN BUTTON */}

// //           <button
// //             type="submit"
// //             disabled={loading}
// //             className="
// //               mt-1
// //               bg-ink
// //               py-3
// //               font-mono
// //               text-xs
// //               font-bold
// //               uppercase
// //               tracking-wide
// //               text-canvas
// //               transition
// //               hover:bg-wine
// //               disabled:cursor-not-allowed
// //               disabled:opacity-60
// //             "
// //           >
// //             {loading ? "Signing in..." : "Sign in"}
// //           </button>
// //         </form>

// //         <p className="mt-5 text-center text-[11px] leading-5 text-soft">
// //           Access is by invitation only.
// //         </p>

// //       </div>
// //     </div>
// //   );
// // }

// import { redirect } from "next/navigation";

// import { createClient, createAdminClient } from "@/lib/supabase/server";
// import AdminSidebar from "@/components/admin/AdminSidebar";

// export default async function ProtectedAdminLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   // 1. Get currently authenticated user
//   const supabase = createClient();

//   const {
//     data: { user },
//     error: userError,
//   } = await supabase.auth.getUser();

//   if (userError || !user) {
//     redirect("/admin/login");
//   }

//   // 2. Check business_admins directly using service-role client
//   let adminClient;

//   try {
//     adminClient = createAdminClient();
//   } catch (error) {
//     return (
//       <DebugError
//         title="Admin client failed"
//         message={
//           error instanceof Error
//             ? error.message
//             : "Could not create Supabase admin client."
//         }
//         userEmail={user.email ?? ""}
//         userId={user.id}
//       />
//     );
//   }

//   const {
//     data: membership,
//     error: membershipError,
//   } = await adminClient
//     .from("business_admins")
//     .select("*")
//     .eq("user_id", user.id)
//     .maybeSingle();

//   if (membershipError) {
//     return (
//       <DebugError
//         title="business_admins query failed"
//         message={membershipError.message}
//         userEmail={user.email ?? ""}
//         userId={user.id}
//       />
//     );
//   }

//   if (!membership) {
//     return (
//       <DebugError
//         title="No admin membership found"
//         message="The logged-in user's UUID does not match any row in business_admins."
//         userEmail={user.email ?? ""}
//         userId={user.id}
//       />
//     );
//   }

//   // 3. Load business separately
//   const {
//     data: business,
//     error: businessError,
//   } = await adminClient
//     .from("businesses")
//     .select("*")
//     .eq("id", membership.business_id)
//     .maybeSingle();

//   if (businessError) {
//     return (
//       <DebugError
//         title="Business lookup failed"
//         message={businessError.message}
//         userEmail={user.email ?? ""}
//         userId={user.id}
//       />
//     );
//   }

//   const businessName =
//     business?.business_name ??
//     business?.name ??
//     "Syd Braids";

//   // 4. Everything worked
//   return (
//     <div className="flex min-h-screen">
//       <AdminSidebar businessName={businessName} />

//       <div className="min-w-0 flex-1">
//         {children}
//       </div>
//     </div>
//   );
// }

// function DebugError({
//   title,
//   message,
//   userEmail,
//   userId,
// }: {
//   title: string;
//   message: string;
//   userEmail: string;
//   userId: string;
// }) {
//   return (
//     <div className="flex min-h-screen items-center justify-center px-5">
//       <div className="w-full max-w-lg border border-red-200 bg-white p-6">
//         <h1 className="font-display text-xl font-semibold text-red-700">
//           {title}
//         </h1>

//         <p className="mt-3 text-sm text-gray-700">
//           {message}
//         </p>

//         <div className="mt-5 border-t pt-4 text-xs text-gray-600">
//           <p>
//             <strong>Logged in email:</strong> {userEmail}
//           </p>

//           <p className="mt-2 break-all">
//             <strong>Logged in user ID:</strong> {userId}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();

      const {
        data,
        error: signInError,
      } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError(signInError.message);
        return;
      }

      if (!data.user || !data.session) {
        setError(
          "Login succeeded, but no session was created."
        );
        return;
      }

      // Only redirect after Supabase confirms
      // that a real session exists.
      router.replace("/admin");
    } catch (err) {
      console.error(
        "Unexpected admin login error:",
        err
      );

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while signing in."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-5">
      <div className="w-full max-w-sm">

        {/* BRAND */}

        <div className="mb-8 text-center">
          <div className="font-display text-2xl font-bold tracking-tight">
            SYD{" "}
            <span className="font-medium italic text-wine">
              Braids
            </span>
          </div>

          <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-soft">
            Admin sign in
          </p>
        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="
            flex
            flex-col
            gap-4
            rounded-2xl
            border
            border-line
            bg-white
            p-6
            shadow-[0_20px_50px_rgba(28,20,16,0.06)]
          "
        >
          {/* EMAIL */}

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-wide text-soft"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              autoComplete="email"
              placeholder="Enter admin email"
              className="
                w-full
                rounded-xl
                border
                border-line
                bg-canvas
                px-3.5
                py-3
                text-sm
                text-ink
                outline-none
                transition
                focus:border-wine
                focus:bg-white
              "
            />
          </div>

          {/* PASSWORD */}

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-wide text-soft"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              autoComplete="current-password"
              placeholder="Enter password"
              className="
                w-full
                rounded-xl
                border
                border-line
                bg-canvas
                px-3.5
                py-3
                text-sm
                text-ink
                outline-none
                transition
                focus:border-wine
                focus:bg-white
              "
            />
          </div>

          {/* ERROR */}

          {error && (
            <div className="rounded-xl border border-wine/20 bg-wine/5 px-3 py-3 text-sm leading-5 text-wine">
              {error}
            </div>
          )}

          {/* SIGN IN */}

          <button
            type="submit"
            disabled={loading}
            className="
              mt-1
              rounded-xl
              bg-ink
              py-3.5
              font-mono
              text-[10px]
              font-bold
              uppercase
              tracking-[0.14em]
              text-white
              transition
              hover:bg-wine
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            {loading
              ? "Signing in..."
              : "Sign in"}
          </button>
        </form>

        <p className="mt-5 text-center text-[11px] leading-5 text-soft">
          Syd Braids internal management system.
        </p>

      </div>
    </div>
  );
}