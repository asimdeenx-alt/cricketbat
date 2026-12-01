/**
 * CENTRAL IMAGE REGISTRY
 * ----------------------------------------------------------------
 * Every image on the site is read from this file. Anything left as
 * `null` shows a clean empty placeholder.
 *
 * To add an image:
 *   1. Put the file in /public/images/... (e.g. /public/images/products/pro-elite-1.jpg)
 *   2. Replace `null` with the public path: "/images/products/pro-elite-1.jpg"
 *
 * Recommended sizes (keep the same aspect ratio to avoid layout shift):
 *   heroTiles       500 x 1000   (1:2, tall) — 3 tiles
 *   promo           1080 x 1200  (9:10, portrait)
 *   trust           900 x 1125   (4:5)
 *   categories      800 x 800    (1:1)
 *   products        1000 x 1250  (4:5, portrait) — first image is the card/cover image
 *   og.default      1200 x 630
 */
export const IMAGES = {
  // Homepage hero: 3 tall tiles (1:2), each linking to a product.
  heroTiles: [
    { src: "/images/hero/hero-1.jpg", product: "master-stroke-edition" },
    { src: "/images/hero/hero-2.jpg", product: "champion-players-edition" },
    { src: "/images/hero/hero-3.jpg", product: "classic-pro-cricket-bat" },
  ],
  promo: "/images/banners/kashmir-willow-bats.jpg",
  trust: "/images/trust/willow-clefts.jpg",
  about: null,
  og: {
    default: null,
  },

  categories: {
    "cricket-bats": "/images/categories/cricket-bats.jpg",
    "batting-gloves": null,
    "batting-pads": null,
    "cricket-helmets": null,
    "kit-bags": null,
    "cricket-balls": null,
    "cricket-accessories": null,
    "complete-kits": null,
    "english-willow-bat": null,
    "kashmir-willow-bat": null,
    "bat-care": null,
  },

  // Up to 4 gallery images per product, keyed by product slug. First = card image.
  products: {
    "pro-elite-english-willow-bat": ["/images/products/pro-elite-english-willow-bat-1.jpg", "/images/products/pro-elite-english-willow-bat-2.jpg"],
    "champion-players-edition": [
      "/images/products/champion-players-edition-1.jpg",
      "/images/products/champion-players-edition-2.jpg",
      "/images/products/champion-players-edition-3.jpg",
    ],
    "classic-pro-cricket-bat": ["/images/products/classic-pro-cricket-bat-1.jpg", "/images/products/classic-pro-cricket-bat-2.jpg"],
    "master-stroke-edition": ["/images/products/master-stroke-edition-1.jpg", "/images/products/master-stroke-edition-2.jpg"],
    "power-hitter-english-willow-bat": ["/images/products/power-hitter-english-willow-bat-1.jpg"],
    "tournament-kashmir-willow-bat": ["/images/products/tournament-kashmir-willow-bat-1.jpg"],
    "academy-kashmir-willow-bat": [],
    "junior-kashmir-willow-bat": ["/images/products/junior-kashmir-willow-bat-1.jpg"],
  },
};

const GALLERY_SIZE = 4;

/**
 * Gallery images for a product: the real images if it has any,
 * otherwise 4 empty placeholder slots.
 */
export function getProductImages(slug) {
  const list = (IMAGES.products[slug] || []).filter(Boolean).slice(0, GALLERY_SIZE);
  return list.length ? list : Array.from({ length: GALLERY_SIZE }, () => null);
}

export const getProductCover = (slug) => getProductImages(slug)[0];

export const getCategoryImage = (slug) => IMAGES.categories[slug] ?? null;
