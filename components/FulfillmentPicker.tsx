import type { FulfillmentType } from "@/types/database";

interface Props {
  fulfillment: FulfillmentType;
  onChange: (type: FulfillmentType) => void;
  address: string;
  onAddressChange: (v: string) => void;
  area: string;
  onAreaChange: (v: string) => void;
  note: string;
  onNoteChange: (v: string) => void;
}

export default function FulfillmentPicker({
  fulfillment,
  onChange,
  address,
  onAddressChange,
  area,
  onAreaChange,
  note,
  onNoteChange,
}: Props) {
  return (
    <div>
      <div className="flex border border-ink">
        <button
          type="button"
          onClick={() => onChange("pickup")}
          className={`flex-1 py-2.5 text-xs font-bold ${
            fulfillment === "pickup" ? "bg-ink text-canvas" : ""
          }`}
        >
          Pickup
        </button>
        <button
          type="button"
          onClick={() => onChange("delivery")}
          className={`flex-1 py-2.5 text-xs font-bold ${
            fulfillment === "delivery" ? "bg-ink text-canvas" : ""
          }`}
        >
          Delivery
        </button>
      </div>

      {fulfillment === "delivery" && (
        <div className="flex flex-col gap-2 mt-3">
          <input
            type="text"
            placeholder="Delivery address"
            value={address}
            onChange={(e) => onAddressChange(e.target.value)}
            className="border border-line bg-card px-3 py-2.5 text-sm"
          />
          <input
            type="text"
            placeholder="Area / location in Makurdi"
            value={area}
            onChange={(e) => onAreaChange(e.target.value)}
            className="border border-line bg-card px-3 py-2.5 text-sm"
          />
          <textarea
            placeholder="Delivery notes (optional)"
            value={note}
            onChange={(e) => onNoteChange(e.target.value)}
            className="border border-line bg-card px-3 py-2.5 text-sm resize-none min-h-[56px]"
          />
        </div>
      )}

      <p className="text-[11.5px] text-soft mt-2 leading-relaxed">
        Delivery charges may vary by location within Makurdi and will be confirmed by Syd.
      </p>
    </div>
  );
}
