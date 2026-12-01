/**
 * Global store configuration.
 * Change the brand name, URL, contact details and shipping rules here.
 *
 * IMPORTANT: set NEXT_PUBLIC_SITE_URL in production (e.g. https://www.yourdomain.com)
 * so canonical URLs, the sitemap and Open Graph tags point to your real domain.
 */
export const SITE = {
  name: "ZSI",
  legalName: "ZSI",
  tagline: "Premium cricket bats and equipment",
  description:
    "Shop premium English willow and Kashmir willow cricket bats, batting gloves, pads, helmets, kit bags and complete cricket kits. Free shipping above ₹2,999 and easy 7-day returns.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  locale: "en_IN",
  currency: "INR",
  contact: {
    email: "support@yourdomain.com",
    phone: "+91 00000 00000",
    hours: "Mon–Sat, 10:00 AM – 7:00 PM IST",
    address: "Your store address, City, State – PIN",
  },
  // Replace with your real profiles. Entries that still contain "your-" are
  // left out of the Organization structured data automatically.
  social: [
    { name: "Instagram", href: "https://www.instagram.com/your-handle" },
    { name: "Facebook", href: "https://www.facebook.com/your-page" },
    { name: "YouTube", href: "https://www.youtube.com/@your-channel" },
    { name: "X", href: "https://x.com/your-handle" },
  ],
  shipping: {
    freeThreshold: 2999,
    flatRate: 149,
    returnDays: 7,
    dispatchDays: "1–2 business days",
    deliveryDays: "3–7 business days",
  },
};

export const absoluteUrl = (path = "/") => `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
