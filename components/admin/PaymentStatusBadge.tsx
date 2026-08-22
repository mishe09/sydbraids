const STYLES: Record<string, string> = {
  pending: "text-copper border-copper",
  partial: "text-copper border-copper",
  paid: "text-[#3E6B4A] border-[#3E6B4A]",
};

const LABELS: Record<string, string> = {
  pending: "Pending",
  partial: "Partial",
  paid: "Paid",
};

export default function PaymentStatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-block font-mono text-[10px] uppercase tracking-wide font-bold px-2 py-1 border ${
        STYLES[status] ?? "text-soft border-line"
      }`}
    >
      {LABELS[status] ?? status}
    </span>
  );
}
