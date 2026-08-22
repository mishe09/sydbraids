import Link from "next/link";
import Image from "next/image";
import { formatNaira, stockLabel } from "@/lib/format";
import type { ProductWithMedia } from "@/types/database";

export default function ProductCard({ product }: { product: ProductWithMedia }) {
  const cover =
    product.product_media.find((m) => m.is_cover) ?? product.product_media[0];

  const stockClass =
    product.stock_status === "out_of_stock"
      ? "text-wine border-wine"
      : product.stock_status === "low_stock"
      ? "text-copper border-copper"
      : "text-[#3E6B4A] border-[#3E6B4A]";

  return (
    <Link
      href={`/shop/${product.slug}`}
      className="block bg-card border border-line active:scale-[0.98] transition-transform"
    >
      <div className="relative w-full aspect-square overflow-hidden">
        <span
          className={`absolute top-2 left-2 z-10 font-mono text-[8.5px] uppercase tracking-wide font-bold px-1.5 py-0.5 bg-card/90 border ${stockClass}`}
        >
          {stockLabel(product.stock_status)}
        </span>
        {cover ? (
          <Image
            src={cover.storage_path}
            alt={cover.alt_text ?? product.name}
            fill
            sizes="(max-width: 520px) 50vw, 260px"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-canvasDeep" />
        )}
      </div>
      <div className="p-3">
        <div className="font-display font-semibold text-sm leading-tight">
          {product.name}
        </div>
        <div className="flex items-center gap-1.5 mt-1.5">
          <span
            className="w-2 h-2 rounded-full border border-ink/25 flex-none"
            style={{ background: product.colour_hex ?? "#999" }}
          />
          <span className="text-[11px] text-soft">{product.colour}</span>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="font-mono font-bold text-[13px]">
            {formatNaira(product.price)}
          </span>
        </div>
      </div>
    </Link>
  );
}
