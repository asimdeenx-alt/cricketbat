import { SITE, absoluteUrl } from "@/lib/site";
import { IMAGES, getProductImages } from "@/lib/data/images";
import { getBrand } from "@/lib/products";

const DEFAULT_OG = { url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE.name} – ${SITE.tagline}` };

/**
 * Builds a complete, unique metadata object for a page:
 * title, description, canonical, Open Graph and Twitter Card.
 */
export function buildMetadata({ title, description, path = "/", image, noIndex = false, type = "website", absoluteTitle = false }) {
  const ogImage = image ? { url: image, alt: title } : IMAGES.og.default ? { ...DEFAULT_OG, url: IMAGES.og.default } : DEFAULT_OG;
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: SITE.name,
      locale: SITE.locale,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

/* ---------------- JSON-LD builders ---------------- */

export function organizationSchema() {
  const sameAs = SITE.social.map((s) => s.href).filter((h) => !h.includes("your-"));
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.legalName,
    url: SITE.url,
    email: SITE.contact.email,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: SITE.contact.email,
      telephone: SITE.contact.phone,
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    publisher: { "@id": `${SITE.url}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE.url}/shop?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

/**
 * Product schema with real catalogue facts only. Ratings, reviews and
 * stock availability are deliberately omitted until they come from real data.
 */
export function productSchema(product, categoryName) {
  const images = getProductImages(product.slug).filter(Boolean).map((src) => absoluteUrl(src));
  const brand = getBrand(product.brand);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description.join(" "),
    sku: product.slug,
    category: categoryName,
    url: absoluteUrl(`/product/${product.slug}`),
    ...(images.length ? { image: images } : {}),
    ...(brand ? { brand: { "@type": "Brand", name: brand.name } } : {}),
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/product/${product.slug}`),
      priceCurrency: SITE.currency,
      price: product.price,
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": `${SITE.url}/#organization` },
    },
  };
}

export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function itemListSchema(products) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/product/${p.slug}`), name: p.name })),
  };
}
