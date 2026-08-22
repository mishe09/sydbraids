import { createBrowserClient } from "@supabase/ssr";

// Uses the public anon key — safe to call from client components.
// Row Level Security (see sql/002_rls.sql) controls what this can
// actually read/write: active products (read), orders (insert only).
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
