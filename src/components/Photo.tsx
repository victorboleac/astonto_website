import Image, { getImageProps } from "next/image";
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

/**
 * The photo behind the hero, with its subject on the right on wide screens and at the bottom right on smaller ones.
 * A white layer keeps the text side plain. The browser downloads only the version that fits its screen.
 */
export function HeroPhoto({ wide, tall, phone }: { wide: ImageSlot; tall: ImageSlot; phone: ImageSlot }) {
  if (!wide.src || !tall.src || !phone.src) return null;
  const common = { alt: "", fill: true, quality: 60, priority: true } as const;
  const { props: wideProps } = getImageProps({ ...common, src: wide.src, sizes: "100vw" });
  const { props: tallProps } = getImageProps({ ...common, src: tall.src, sizes: "100vw" });
  const { props: phoneProps } = getImageProps({ ...common, src: phone.src, sizes: "560px" });
  return (
    <div className="absolute inset-0 -z-10" aria-hidden="true">
      <picture>
        <source media="(min-width: 1280px)" srcSet={wideProps.srcSet} sizes={wideProps.sizes} />
        <source media="(min-width: 768px)" srcSet={tallProps.srcSet} sizes={tallProps.sizes} />
        <img {...phoneProps} alt="" className="object-cover object-right-bottom xl:object-right" />
      </picture>
      <div className="absolute inset-0 bg-[linear-gradient(150deg,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0.84)_82%,rgba(255,255,255,0)_96%)] md:bg-[linear-gradient(90deg,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0.84)_62%,rgba(255,255,255,0)_84%)] xl:bg-[linear-gradient(90deg,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0.84)_52%,rgba(255,255,255,0)_74%)]" />
    </div>
  );
}
