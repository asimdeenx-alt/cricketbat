import Image from "next/image";
import { cn } from "@/lib/format";

/**
 * Central image component used for EVERY image on the site.
 *
 * - When `src` is null it renders a clean, empty container at the correct
 *   aspect ratio — no broken image icons, no text, no layout shift.
 * - When `src` is set it renders an optimised next/image.
 *
 * fit:
 *   "cover"   fills the box; edges of the photo may be cropped.
 *   "contain" shows the WHOLE photo whatever its size or shape. The empty
 *             space is filled with a soft blurred copy of the same photo
 *             (same URL, so the browser downloads it only once).
 *
 * tone: "light" (product/category cards) | "dark" (navy hero/promo areas)
 */
export default function ProductImagePlaceholder({
  src = null,
  alt = "",
  aspect = "aspect-square",
  sizes = "(min-width: 1024px) 25vw, 50vw",
  priority = false,
  tone = "light",
  fit = "cover",
  className,
}) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden",
        aspect,
        tone === "dark" ? "bg-white/[0.04] ring-1 ring-inset ring-white/10" : "bg-placeholder",
        className
      )}
    >
      {src && fit === "contain" && (
        <Image
          src={src}
          alt=""
          aria-hidden
          fill
          sizes={sizes}
          priority={priority}
          className="scale-110 object-cover opacity-60 blur-xl"
        />
      )}
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={fit === "contain" ? "object-contain" : "object-cover"}
        />
      ) : null}
    </div>
  );
}
