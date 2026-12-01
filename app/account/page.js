import AccountView from "@/components/account/AccountView";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "My Account",
  description: "Manage your profile, orders and wishlist.",
  path: "/account",
  noIndex: true,
});

export default function AccountPage() {
  return (
    <div className="bg-surface">
      <div className="container-x py-10 sm:py-14">
        <h1 className="mb-8 font-display text-4xl font-bold tracking-tight sm:text-5xl">My Account</h1>
        <AccountView />
      </div>
    </div>
  );
}
