const STYLES: Record<string, string> = {
  requested: "text-copper border-copper",
  confirmed: "text-[#3E6B4A] border-[#3E6B4A]",
  preparing: "text-[#3E6B4A] border-[#3E6B4A]",
  ready_for_pickup: "text-[#3E6B4A] border-[#3E6B4A]",
  out_for_delivery: "text-[#3E6B4A] border-[#3E6B4A]",
  completed: "text-soft border-soft",
  cancelled: "text-wine border-wine",
};

const LABELS: Record<string, string> = {
  requested: "Requested",
  confirmed: "Confirmed",
  preparing: "Preparing",
  ready_for_pickup: "Ready",
  out_for_delivery: "Out for delivery",
  completed: "Completed",
  cancelled: "Cancelled",
};

export default function OrderStatusBadge({ status }: { status: string }) {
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
