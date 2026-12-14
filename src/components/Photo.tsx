import Image from "next/image";
import { SHOW_EMPTY_SLOTS, type ImageSlot } from "@config/images";

/** A photo, or a plain slot of the same size until it is supplied. */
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

/**
 * A decorative photo filling its section, under a flat layer that keeps text readable whatever the photo:
 * white text on "dark" and ink text on "light" both pass AA even over pure white or pure black.
 * The section needs `relative isolate overflow-hidden` and a matching plain background, which shows until the photo loads.
 */
export function Backdrop({ slot, tone }: { slot: ImageSlot; tone: "dark" | "light" }) {
  if (!slot.src) return null;
  return (
    <div className="absolute inset-0 -z-10" aria-hidden="true">
      <Image src={slot.src} alt="" fill sizes="(min-width: 1024px) 100vw, 640px" quality={55} className="object-cover object-[18%_50%] lg:object-center" />
      <div className={`absolute inset-0 ${tone === "dark" ? "bg-ink/70" : "bg-white/50"}`} />
    </div>
  );
}
