import Link from "next/link";

export default function DashboardStatCard({
  label,
  value,
  href,
  tone = "default",
}: {
  label: string;
  value: number | string;
  href?: string;
  tone?: "default" | "warning" | "danger";
}) {
  const toneClass =
    tone === "danger" ? "text-wine" : tone === "warning" ? "text-copper" : "text-ink";

  const content = (
    <div className="border border-line bg-card p-4">
      <div className="text-[10.5px] font-mono uppercase tracking-wide text-soft">{label}</div>
      <div className={`font-display font-semibold text-2xl mt-1.5 ${toneClass}`}>{value}</div>
    </div>
  );

  return href ? (
    <Link href={href} className="block hover:opacity-80 transition-opacity">
      {content}
    </Link>
  ) : (
    content
  );
}
