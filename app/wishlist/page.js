import WishlistView from "@/components/account/WishlistView";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "My Wishlist",
  description: "Products you've saved for later.",
  path: "/wishlist",
  noIndex: true,
});

export default function WishlistPage() {
  return (
    <div className="container-x py-10 sm:py-14">
      <h1 className="mb-8 font-display text-4xl font-bold tracking-tight sm:text-5xl">My Wishlist</h1>
      <WishlistView />
    </div>
  );
}
