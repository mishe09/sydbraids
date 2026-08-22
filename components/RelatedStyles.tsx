import Image from "next/image";
import type { RelatedStyle } from "@/types/database";

export default function RelatedStyles({
  styles,
  selectedServiceId,
  onSelect,
}: {
  styles: RelatedStyle[];
  selectedServiceId: string | null;
  onSelect: (serviceId: string) => void;
}) {
  if (styles.length === 0) return null;

  return (
    <div className="flex gap-2.5 overflow-x-auto no-scrollbar px-5 py-1">
      {styles.map(({ service }) => {
        const active = service.id === selectedServiceId;
        return (
          <button
            key={service.id}
            type="button"
            onClick={() => onSelect(service.id)}
            className="flex-none w-[118px] text-left"
          >
            <div
              className={`relative w-full aspect-[3/4] overflow-hidden border-2 ${
                active ? "border-wine" : "border-transparent"
              }`}
            >
              {service.cover_image_path ? (
                <Image
                  src={service.cover_image_path}
                  alt={service.name}
                  fill
                  sizes="118px"
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full bg-canvasDeep" />
              )}
            </div>
            <div className="text-[11.5px] font-bold mt-1.5 leading-snug">{service.name}</div>
            <div className="text-[9.5px] font-mono uppercase tracking-wide text-gold mt-0.5">
              {active ? "Selected" : "Select this look"}
            </div>
          </button>
        );
      })}
    </div>
  );
}
