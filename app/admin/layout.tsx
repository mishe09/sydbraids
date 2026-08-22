// Intentionally minimal. The real auth check + sidebar/header shell
// lives in app/admin/(protected)/layout.tsx. This file exists only
// because /admin/login and /admin/(protected)/** are siblings and
// both need a shared root — putting the auth check here would also
// wrap /admin/login and redirect it to itself in a loop.
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-canvas">{children}</div>;
}
