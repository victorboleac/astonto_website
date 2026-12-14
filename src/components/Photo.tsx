import Image from "next/image";
import { SHOW_EMPTY_SLOTS, type ImageSlot } from "@config/images";

/** One of Victor's photos, or a plain slot of the same size until it is supplied. */
export function Photo({ slot, sizes, priority = false, className = "" }: { slot: ImageSlot; sizes: string; priority?: boolean; className?: string }) {
  if (slot.src) {
    return (
      <Image src={slot.src} alt={slot.alt} width={slot.width} height={slot.height} sizes={sizes} priority={priority} className={`h-auto w-full rounded-md object-cover ${className}`} />
    );
  }
  if (!SHOW_EMPTY_SLOTS) return null;
  return (
    <div
      className={`flex w-full items-end rounded-md border border-dashed border-line-strong bg-panel p-5 ${className}`}
      style={{ aspectRatio: `${slot.width} / ${slot.height}` }}
      data-image-slot
    >
      <p className="max-w-[34ch] text-[14px] leading-snug text-slate">Photo to come: {slot.alt}</p>
    </div>
  );
}
