"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import type { ProductWithMedia } from "@/types/database";

export default function ShopGrid({ products }: { products: ProductWithMedia[] }) {
  const [activeColour, setActiveColour] = useState<string | "all">("all");

  const colours = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) => {
      if (p.colour) map.set(p.colour, p.colour_hex ?? "#999");
    });
    return Array.from(map.entries());
  }, [products]);

  const filtered =
    activeColour === "all" ? products : products.filter((p) => p.colour === activeColour);

  return (
    <>
      <div className="flex gap-2 overflow-x-auto no-scrollbar px-5 md:px-8 lg:px-10 pb-3">
        <button
          onClick={() => setActiveColour("all")}
          className={`flex-none px-3 py-1.5 text-xs font-semibold border ${
            activeColour === "all"
              ? "bg-ink text-canvas border-ink"
              : "bg-card border-line"
          }`}
        >
          All
        </button>
        {colours.map(([name, hex]) => (
          <button
            key={name}
            onClick={() => setActiveColour(name)}
            className={`flex-none flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border ${
              activeColour === name
                ? "bg-ink text-canvas border-ink"
                : "bg-card border-line"
            }`}
          >
            <span className="w-2 h-2 rounded-full" style={{ background: hex }} />
            {name.split(" / ")[0]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4 px-5 md:px-8 lg:px-10">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
        {filtered.length === 0 && (
          <p className="col-span-2 sm:col-span-3 lg:col-span-4 xl:col-span-5 text-sm text-soft py-8 text-center">
            No products in this colour right now.
          </p>
        )}
      </div>
    </>
  );
}
