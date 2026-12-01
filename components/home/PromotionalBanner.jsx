import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import ProductImagePlaceholder from "@/components/ui/ProductImagePlaceholder";
import { IMAGES } from "@/lib/data/images";

const FEATURES = ["Seasoned Kashmir Willow", "Hard-Hitting Power", "Perfect Balance", "Built to Last"];

export default function PromotionalBanner() {
  return (
    <section aria-labelledby="promo-title" className="bg-navy text-white">
      <div className="container-x grid items-center gap-8 py-10 sm:py-12 lg:grid-cols-[1fr_360px] lg:gap-14 xl:grid-cols-[1fr_380px]">
        <div>
          <h2 id="promo-title" className="font-display text-[34px] font-bold leading-[1.05] tracking-tight sm:text-[42px] lg:text-[48px]">
            Handcrafted <span className="text-brand">Kashmir Willow</span> Bats
          </h2>
          <p className="mt-3 text-lg text-white/70">Seasoned willow from the Kashmir Valley, trusted by serious cricketers</p>
          <ul className="mt-6 grid max-w-md grid-cols-2 gap-x-6 gap-y-3">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-[15px] font-semibold">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-navy-deep">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                {f}
              </li>
            ))}
          </ul>
          <Link href="/cricket-bats/kashmir-willow-bat" className="btn btn-primary btn-lg mt-7">
            Shop Kashmir Willow Bats
            <ArrowRight className="size-5" aria-hidden />
          </Link>
        </div>
        <ProductImagePlaceholder
          src={IMAGES.promo}
          alt="ZSI Kashmir willow cricket bats with batting gloves"
          aspect="aspect-[9/10]"
          tone="dark"
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 384px, 100vw"
          className="mx-auto max-w-sm rounded-3xl lg:max-w-none"
        />
      </div>
    </section>
  );
}
