// "use client";

// import { useRouter } from "next/navigation";
// import { createClient } from "@/lib/supabase/client";

// export default function LogoutButton({ className }: { className?: string }) {
//   const router = useRouter();

//   async function handleLogout() {
//     const supabase = createClient();
//     await supabase.auth.signOut();
//     router.push("/admin/login");
//     router.refresh();
//   }

//   return (
//     <button onClick={handleLogout} className={className}>
//       Logout
//     </button>
//   );
// }
"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LogoutButton({
  className,
}: {
  className?: string;
}) {
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();

    await supabase.auth.signOut();

    router.replace("/admin/login");
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className={className}
    >
      Logout
    </button>
  );
}