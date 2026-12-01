"use client";

import { useState } from "react";
import ProductImagePlaceholder from "@/components/ui/ProductImagePlaceholder";
import { cn } from "@/lib/format";

/** Main image + thumbnails. `images` is an array of paths or nulls (placeholders). */
export default function ProductGallery({ images, name }) {
  const [active, setActive] = useState(0);
  const showThumbs = images.length > 1;
  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:gap-4">
      {showThumbs && (
        <ul className="flex gap-2.5 sm:w-20 sm:flex-col" aria-label="Product images">
          {images.map((src, i) => (
            <li key={i} className="w-1/4 sm:w-full">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1} of ${images.length}`}
                aria-current={active === i}
                className={cn(
                  "block w-full overflow-hidden rounded-lg ring-offset-2 transition",
                  active === i ? "ring-2 ring-navy" : "ring-1 ring-line hover:ring-muted"
                )}
              >
                <ProductImagePlaceholder src={src} alt="" aspect="aspect-square" fit="contain" sizes="80px" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="mx-auto w-full max-w-[460px] flex-1">
        <ProductImagePlaceholder
          src={images[active]}
          alt={`${name}${active ? ` – view ${active + 1}` : ""}`}
          aspect="aspect-square"
          fit="contain"
          priority={active === 0}
          sizes="(min-width: 1024px) 460px, 100vw"
          className="rounded-2xl"
        />
      </div>
    </div>
  );
}
