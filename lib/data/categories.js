/**
 * Category tree. Each top-level category lives at /{slug}
 * and each subcategory at /{category}/{subcategory}.
 * `intro` is shown above the product grid; `seoContent` below it.
 */
export const CATEGORIES = [
  {
    slug: "cricket-bats",
    name: "Cricket Bats",
    navLabel: "Bats",
    metaTitle: "Cricket Bats Online – English & Kashmir Willow Bats",
    metaDescription:
      "Buy English willow and Kashmir willow cricket bats online. Hand-selected grades, balanced pick-up and bats for juniors to professionals. Free shipping above ₹2,999.",
    intro:
      "Hand-selected English willow and Kashmir willow bats, pressed and finished for balance, ping and durability — for academy juniors through to club and professional players.",
    seoContent: [
      {
        heading: "How to choose the right cricket bat",
        body: "Start with willow. English willow is lighter, more responsive and the choice for leather-ball cricket at club and professional level. Kashmir willow is denser and more forgiving on price, which makes it a sound choice for juniors, beginners and practice sessions. Next, pick the size that suits your height — most adults use a Short Handle (SH) — and a weight you can swing comfortably through a full session.",
      },
      {
        heading: "Grains, grades and pick-up",
        body: "Grade describes the look and quality of the cleft. Straighter, evenly spaced grains generally indicate a more consistent blade. Pick-up is how light the bat feels in your hands, and it depends as much on balance and profile as on dead weight. Every bat page lists willow type, grade, profile and the weight ranges available.",
      },
    ],
    subcategories: [
      {
        slug: "english-willow-bat",
        name: "English Willow Bats",
        blurb: "Grade 1–3 clefts for leather-ball cricket",
        metaTitle: "English Willow Cricket Bats – Grade 1 to Grade 3",
        metaDescription:
          "Shop English willow cricket bats with straight grains, big edges and light pick-up. Choose your weight and handle size. Free shipping above ₹2,999.",
        intro:
          "English willow is the standard for serious leather-ball cricket: lighter, softer and more responsive than other willows. Our English willow range spans players' grades down to value-focused club bats.",
      },
      {
        slug: "kashmir-willow-bat",
        name: "Kashmir Willow Bats",
        blurb: "Durable bats for juniors and practice",
        metaTitle: "Kashmir Willow Cricket Bats – Junior & Senior Sizes",
        metaDescription:
          "Durable Kashmir willow cricket bats for beginners, juniors and practice sessions. Available in junior and senior sizes with easy 7-day returns.",
        intro:
          "Kashmir willow bats are tougher and denser, making them ideal for juniors, beginners and regular net sessions where durability matters more than outright weight.",
      },
    ],
  },
  {
    slug: "cricket-accessories",
    name: "Cricket Accessories",
    navLabel: "Accessories",
    metaTitle: "Cricket Accessories – Gloves, Pads, Helmets & Kit Bags",
    metaDescription:
      "Shop cricket accessories online: batting gloves, batting pads, helmets, kit bags, leather balls and bat care. Genuine products with easy returns.",
    intro:
      "Protective gear, kit bags, balls and bat care — everything that goes into the bag alongside your bat, picked for fit, protection and match-day reliability.",
    seoContent: [
      {
        heading: "Getting protective gear right",
        body: "Gloves, pads and helmets should fit snugly without restricting movement. Check the size guide on each product page and choose Youth or Men's sizing based on height rather than age. Helmets should sit level on the head with the grille clear of the eyeline.",
      },
    ],
    subcategories: [
      {
        slug: "batting-gloves",
        name: "Batting Gloves",
        homeName: "Gloves",
        blurb: "Protection with a soft, sure grip",
        metaTitle: "Batting Gloves – Cricket Gloves for Men & Youth",
        metaDescription:
          "Buy cricket batting gloves with high-density protection and soft leather palms. Left and right hand, Men's and Youth sizes.",
        intro:
          "Batting gloves balance finger protection with feel on the handle. Choose by hand (left or right) and size; every pair lists its padding and palm material.",
      },
      {
        slug: "batting-pads",
        name: "Batting Pads",
        homeName: "Pads",
        blurb: "Lightweight, high-density leg guards",
        metaTitle: "Batting Pads – Lightweight Cricket Leg Guards",
        metaDescription:
          "Shop lightweight cricket batting pads with high-density foam and secure straps. Men's and Youth sizes, left and right hand.",
        intro:
          "Modern batting pads use high-density foam and cane reinforcement to stay light without giving up protection. Pick the size that covers knee to ankle comfortably.",
      },
      {
        slug: "cricket-helmets",
        name: "Cricket Helmets",
        homeName: "Helmets",
        blurb: "Steel and titanium grille helmets",
        metaTitle: "Cricket Helmets – Steel & Titanium Grille",
        metaDescription:
          "Buy cricket helmets with steel or titanium grilles, adjustable fit and ventilated shells. Small, Medium and Large sizes.",
        intro:
          "A helmet is the most important piece of protective kit you own. Measure your head circumference and choose the matching size for a secure, level fit.",
      },
      {
        slug: "kit-bags",
        name: "Kit Bags",
        homeName: "Kit Bags",
        blurb: "Wheelie, duffle and backpack bags",
        metaTitle: "Cricket Kit Bags – Wheelie & Duffle Bags",
        metaDescription:
          "Shop cricket kit bags with padded bat compartments, wheels and separate shoe pockets. Built for academy, club and touring cricketers.",
        intro:
          "From compact duffles for net sessions to wheelie bags with dedicated bat sleeves for tours, choose a bag sized for the kit you carry.",
      },
      {
        slug: "cricket-balls",
        name: "Cricket Balls",
        homeName: "Cricket Balls",
        blurb: "Leather match and practice balls",
        metaTitle: "Leather Cricket Balls – Match & Practice",
        metaDescription:
          "Buy leather cricket balls for matches and practice. Hand-stitched four-piece balls in red and white.",
        intro:
          "Hand-stitched leather balls for match days and durable practice balls for the nets, available in red and white.",
      },
      {
        slug: "bat-care",
        name: "Bat Care & Grips",
        homeName: "Bat Care",
        blurb: "Grips, oil and knocking-in tools",
        metaTitle: "Bat Care – Grips, Bat Oil & Mallets",
        metaDescription:
          "Keep your cricket bat in shape with replacement grips, raw linseed oil and knocking-in mallets.",
        intro:
          "Knock in a new bat properly and keep it playing well for seasons with grips, oil and mallets.",
      },
    ],
  },
  {
    slug: "complete-kits",
    name: "Complete Cricket Kits",
    navLabel: "Complete Kits",
    metaTitle: "Complete Cricket Kits – Senior & Junior Kit Sets",
    metaDescription:
      "Buy complete cricket kits with bat, pads, gloves, helmet and kit bag in one set. Senior and junior sizes, free shipping above ₹2,999.",
    intro:
      "Everything a batter needs in one order — bat, pads, gloves, helmet, protection and a bag to carry it all — matched in size and quality.",
    seoContent: [
      {
        heading: "Who a complete kit is for",
        body: "Complete kits are the simplest way to get a new player match-ready, whether that's a junior joining an academy or an adult returning to club cricket. Each kit lists every item included so you can compare value against buying pieces separately.",
      },
    ],
    subcategories: [],
  },
];

/** The six category cards shown on the homepage, in display order. */
export const HOME_CATEGORIES = [
  { key: "cricket-bats", name: "Cricket Bats", blurb: "English & Kashmir willow", href: "/cricket-bats" },
  { key: "batting-gloves", name: "Gloves", blurb: "Grip, feel and protection", href: "/cricket-accessories/batting-gloves" },
  { key: "batting-pads", name: "Pads", blurb: "Light, high-density guards", href: "/cricket-accessories/batting-pads" },
  { key: "cricket-helmets", name: "Helmets", blurb: "Steel & titanium grilles", href: "/cricket-accessories/cricket-helmets" },
  { key: "kit-bags", name: "Kit Bags", blurb: "Wheelie & duffle bags", href: "/cricket-accessories/kit-bags" },
  { key: "cricket-balls", name: "Cricket Balls", blurb: "Match & practice leather", href: "/cricket-accessories/cricket-balls" },
];

export function getCategory(slug) {
  return CATEGORIES.find((c) => c.slug === slug) || null;
}

export function getSubcategory(categorySlug, subSlug) {
  const cat = getCategory(categorySlug);
  return cat?.subcategories.find((s) => s.slug === subSlug) || null;
}

export function getAllSubcategories() {
  return CATEGORIES.flatMap((c) => c.subcategories.map((s) => ({ ...s, category: c.slug, categoryName: c.name })));
}

export const categoryHref = (category, sub) => (sub ? `/${category}/${sub}` : `/${category}`);
