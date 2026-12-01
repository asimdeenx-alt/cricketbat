import { Suspense } from "react";
import AuthForms from "@/components/account/AuthForms";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Log in or Create an Account",
  description: "Log in to track orders, save your wishlist and check out faster.",
  path: "/login",
  noIndex: true,
});

export default function LoginPage() {
  return (
    <div className="bg-surface">
      <div className="container-x py-12 sm:py-16">
        <h1 className="mb-8 text-center font-display text-4xl font-bold tracking-tight">Your Account</h1>
        <Suspense fallback={<div className="mx-auto h-[480px] max-w-md animate-pulse rounded-2xl bg-placeholder" />}>
          <AuthForms />
        </Suspense>
      </div>
    </div>
  );
}
