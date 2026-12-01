# ZSI — Cricket Equipment Store (Next.js)

A Next.js 16 (App Router, JavaScript, Tailwind CSS v4) e-commerce frontend for a premium cricket equipment store. The UI is complete and ready to connect to a backend.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Create `.env.local` (and set the same variables in production):

```bash
NEXT_PUBLIC_SITE_URL=https://www.yourdomain.com   # canonical URLs, sitemap, Open Graph (required for production)
NEXT_PUBLIC_API_URL=                             # leave empty until your backend is live
```

## Adding your images

All image areas are empty placeholders right now. Every image path is set in **one file**: `lib/data/images.js`.

1. Put the file in `public/images/...`
2. Replace `null` with its path, for example `hero: "/images/hero.jpg"`.

The `ProductImagePlaceholder` component switches from the empty container to an optimised `next/image` automatically. Alt text is already in place. The recommended sizes are listed at the top of `images.js`. Product images you add are also included in the Product JSON-LD and the sitemap.

## Where to change things

| What | File |
| --- | --- |
| Brand name, contact details, shipping rules, social links | `lib/site.js` |
| Colours and fonts (design tokens) | `app/globals.css` (`@theme`) and `app/layout.js` |
| Products, brands, variants | `lib/data/products.js` |
| Categories, SEO copy per category | `lib/data/categories.js` |
| Navigation and footer links | `lib/data/navigation.js` |
| Homepage stats, reviews and FAQs | `lib/data/content.js` |
| Coupons | `lib/coupons.js` |

**Before launch, replace these sample values:** product ratings and review counts, homepage stats (10,000+ customers and so on), the homepage customer reviews, the placeholder brand names, contact details and social links. Ratings and reviews are deliberately left out of structured data.

## Routes

- `/` homepage
- `/shop` all products, with filters, sorting, search (`?q=`) and load more
- `/cricket-bats`, `/cricket-accessories`, `/complete-kits` categories
- `/cricket-bats/english-willow-bat`, `/cricket-accessories/batting-gloves` and the other subcategories
- `/product/[slug]` product detail
- `/cart`, `/checkout`, `/checkout/confirmation`, `/wishlist`, `/login`, `/account`, `/account/orders`, `/track-order`
- `/about-us`, `/contact-us`, `/faqs`, `/brands`, `/offers`
- `/shipping-policy`, `/return-refund-policy`, `/privacy-policy`, `/terms-and-conditions`
- `/sitemap.xml`, `/robots.txt`, `/opengraph-image`

Unknown category and product URLs return a real HTTP 404 (`proxy.js`). If you add a new top-level page, add its slug to `STATIC_PAGES` in `proxy.js`.

## Backend integration

All network operations go through `lib/api/`:

- `client.js`: `apiRequest()` and `isBackendConnected`
- `auth.js`: register, login, logout, update profile
- `orders.js`: create order, order history, tracking
- `forms.js`: newsletter, contact form

While `NEXT_PUBLIC_API_URL` is empty, the site runs in **local mode**:

- Cart, wishlist, accounts and orders are stored in the browser (localStorage).
- Passwords are never stored.
- Orders are saved with `paymentStatus: "not_processed"`. The checkout and confirmation pages say clearly that no payment was taken.
- The contact form opens the visitor's email app.

Once you set the API URL, these services call your endpoints instead. The endpoints are listed in `lib/api/client.js`. Integrate your payment gateway (Razorpay, Cashfree and so on) in the `POST /orders` flow. The delivery PIN checker (`components/product/DeliveryChecker.jsx`) has one function to swap for your courier's API.

Cart totals and coupons are calculated on the client for the UI. **Your server must recalculate prices, coupons and shipping** when it creates an order.

## Architecture notes

- Pages are Server Components and prerendered as static HTML (`cacheComponents` is enabled). Client Components are used only for interactive parts: cart, wishlist, filters, search, forms and menus.
- Client state uses `useSyncExternalStore` on top of localStorage (`lib/store/`), so there are no hydration mismatches.
- SEO: the Metadata API sets a unique title, description, canonical, Open Graph and Twitter Card for every page (`lib/seo.js`). JSON-LD covers Organization, WebSite (with SearchAction), BreadcrumbList, Product, ItemList and FAQPage. Cart, checkout, account, login and wishlist are `noindex`.
