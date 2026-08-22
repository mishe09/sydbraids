"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProductMedia } from "@/types/database";

export default function ProductGallery({
  media,
  productName,
}: {
  media: ProductMedia[];
  productName: string;
}) {
  const sorted = [...media].sort((a, b) => a.sort_order - b.sort_order);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = sorted[activeIndex] ?? sorted[0];

  return (
    <div>
      <div className="relative w-full aspect-square overflow-hidden bg-ink md:rounded-sm">
        <Link
          href="/shop"
          aria-label="Back to shop"
          className="absolute top-4 left-4 z-10 w-9 h-9 rounded-full bg-card/90 flex items-center justify-center"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#1C1410" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
        {active && (
          <Image
            src={active.storage_path}
            alt={active.alt_text ?? productName}
            fill
            sizes="520px"
            priority
            className="object-cover"
          />
        )}
      </div>

      {sorted.length > 1 && (
        <div className="flex gap-2 px-5 py-2.5 overflow-x-auto no-scrollbar">
          {sorted.map((m, i) => (
            <button
              key={m.id}
              onClick={() => setActiveIndex(i)}
              className={`relative flex-none w-13 h-13 w-[52px] h-[52px] overflow-hidden border-2 ${
                i === activeIndex ? "border-wine opacity-100" : "border-transparent opacity-55"
              }`}
            >
              <Image src={m.storage_path} alt="" fill sizes="52px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
