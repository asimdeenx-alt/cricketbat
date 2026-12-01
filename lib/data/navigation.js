import { CATEGORIES } from "@/lib/data/categories";
import { BRANDS } from "@/lib/data/products";

const bats = CATEGORIES.find((c) => c.slug === "cricket-bats");
const accessories = CATEGORIES.find((c) => c.slug === "cricket-accessories");

/** Main navigation. Items with `children` render as dropdowns. */
export const MAIN_NAV = [
  {
    label: "Bats",
    href: "/cricket-bats",
    children: [
      ...bats.subcategories.map((s) => ({ label: s.name, href: `/cricket-bats/${s.slug}`, blurb: s.blurb })),
      { label: "All Cricket Bats", href: "/cricket-bats", blurb: "Browse the full bat range" },
    ],
  },
  {
    label: "Accessories",
    href: "/cricket-accessories",
    children: [
      ...accessories.subcategories.map((s) => ({ label: s.name, href: `/cricket-accessories/${s.slug}`, blurb: s.blurb })),
      { label: "All Accessories", href: "/cricket-accessories", blurb: "Everything for your kit bag" },
    ],
  },
  { label: "Complete Kits", href: "/complete-kits" },
  {
    label: "Brands",
    href: "/brands",
    children: [
      ...BRANDS.map((b) => ({ label: b.name, href: `/shop?brand=${b.slug}` })),
      { label: "All Brands", href: "/brands" },
    ],
  },
  { label: "Offers", href: "/offers" },
];

export const FOOTER_LINKS = {
  shop: [
    { label: "Cricket Bats", href: "/cricket-bats" },
    { label: "English Willow Bats", href: "/cricket-bats/english-willow-bat" },
    { label: "Kashmir Willow Bats", href: "/cricket-bats/kashmir-willow-bat" },
    { label: "Batting Gloves", href: "/cricket-accessories/batting-gloves" },
    { label: "Batting Pads", href: "/cricket-accessories/batting-pads" },
    { label: "Helmets", href: "/cricket-accessories/cricket-helmets" },
    { label: "Complete Kits", href: "/complete-kits" },
  ],
  support: [
    { label: "Contact Us", href: "/contact-us" },
    { label: "Track Order", href: "/track-order" },
    { label: "FAQs", href: "/faqs" },
    { label: "My Account", href: "/account" },
    { label: "About Us", href: "/about-us" },
  ],
  policies: [
    { label: "Shipping Policy", href: "/shipping-policy" },
    { label: "Return & Refund Policy", href: "/return-refund-policy" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
};
