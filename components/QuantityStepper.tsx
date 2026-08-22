export default function QuantityStepper({
  quantity,
  onChange,
  max,
}: {
  quantity: number;
  onChange: (next: number) => void;
  max?: number;
}) {
  return (
    <div className="inline-flex items-center border border-ink">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, quantity - 1))}
        className="w-9 h-9 text-lg"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <div className="w-10 text-center font-mono font-bold">{quantity}</div>
      <button
        type="button"
        onClick={() => onChange(max ? Math.min(max, quantity + 1) : quantity + 1)}
        className="w-9 h-9 text-lg"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
