import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata = {
  ...buildMetadata({ title: "Page Not Found", description: "The page you were looking for doesn't exist.", path: "/404", noIndex: true }),
  alternates: undefined,
};

export default function NotFound() {
  return (
    <section className="stadium-bg text-white">
      <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-display text-[120px] font-extrabold leading-none text-brand">404</p>
        <h1 className="mt-2 font-display text-4xl font-bold">That one went out of the ground</h1>
        <p className="mt-3 max-w-md text-white/70">The page you were looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Back to home
          </Link>
          <Link href="/shop" className="btn btn-ghost-light">
            Browse all products
          </Link>
        </div>
      </div>
    </section>
  );
}
