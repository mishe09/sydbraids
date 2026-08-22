
import AdminMobileNav from "./AdminMobileNav";

export default function AdminHeader({
  pageTitle,
  subtitle,
  adminEmail,
}: {
  pageTitle: string;
  subtitle?: string;
  adminEmail?: string | null;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/95 backdrop-blur">
      <div className="mx-auto flex min-h-16 items-center justify-between gap-4 px-4 sm:px-5 md:px-6 lg:px-8">

        {/* LEFT */}
        <div className="flex min-w-0 items-center gap-3">

          {/* Mobile menu */}
          <AdminMobileNav />

          <div className="min-w-0">
            <h1 className="truncate font-display text-lg font-semibold text-ink sm:text-xl">
              {pageTitle}
            </h1>

            {subtitle && (
              <p className="mt-0.5 hidden truncate text-[11px] text-soft sm:block">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex shrink-0 items-center gap-3">

          {/* STATUS */}
          <div className="hidden items-center gap-2 rounded-full border border-line bg-white px-3 py-2 sm:flex">
            <span className="h-2 w-2 rounded-full bg-[#3E6B4A]" />

            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-soft">
              Admin online
            </span>
          </div>

          {/* PROFILE */}
          <div className="flex items-center gap-2.5">
            <div className="hidden text-right md:block">
              <div className="font-mono text-[8px] font-bold uppercase tracking-[0.15em] text-soft">
                Signed in
              </div>

              <div className="mt-0.5 max-w-[180px] truncate text-[11px] font-medium text-ink">
                {adminEmail ?? "Syd Braids Admin"}
              </div>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-display text-[11px] font-bold text-white">
              SB
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}


