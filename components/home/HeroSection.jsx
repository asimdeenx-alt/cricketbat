import Link from "next/link";
import { ArrowRight, Scale, Zap, ShieldCheck } from "lucide-react";
import ProductImagePlaceholder from "@/components/ui/ProductImagePlaceholder";
import { IMAGES } from "@/lib/data/images";
import { getProduct } from "@/lib/products";
import { formatPrice } from "@/lib/format";

const FEATURES = [
  { icon: Scale, label: "Excellent Balance" },
  { icon: Zap, label: "Powerful Stroke" },
  { icon: ShieldCheck, label: "Durable Willow" },
];

/** Floodlit stadium backdrop drawn in CSS: boundary rope + 30-yard circle. */
function StadiumBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-[62%] h-[160%] w-[140%] -translate-x-1/2 rounded-[50%] border border-white/6" />
      <div className="absolute left-1/2 top-[80%] h-full w-[92%] -translate-x-1/2 rounded-[50%] border border-dashed border-white/[0.07]" />
    </div>
  );
}

function HeroTile({ tile, priority }) {
  const product = getProduct(tile.product);
  if (!product) return null;
  return (
    <Link href={`/product/${product.slug}`} className="group relative block h-full overflow-hidden rounded-2xl ring-1 ring-white/10">
      <ProductImagePlaceholder
        src={tile.src}
        alt={product.name}
        aspect="h-full"
        tone="dark"
        priority={priority}
        sizes="(min-width: 1024px) 220px, 33vw"
        className="transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/60 to-transparent p-2.5 pt-10 sm:p-3.5 sm:pt-12">
        <p className="line-clamp-1 text-[12px] font-semibold leading-tight text-white sm:text-sm">{product.name}</p>
        <p className="mt-0.5 text-[12px] font-bold text-brand sm:text-sm">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}

export default function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="stadium-bg relative overflow-hidden text-white">
      <StadiumBackdrop />
      <div className="container-x relative grid items-center gap-8 py-8 sm:py-10 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:py-12">
        <div className="animate-hero-in">
          <h1 id="hero-title" className="font-display text-[44px] font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl xl:text-[68px]">
            Premium <span className="text-brand">Cricket Bats</span>
          </h1>
          <p className="mt-4 max-w-md text-[17px] leading-relaxed text-white/75 sm:text-lg">
            Pro-Level Bats for Every Player From Beginners to Professionals
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5">
            {FEATURES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-semibold text-white/90">
                <Icon className="size-4 text-brand" aria-hidden />
                {label}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex gap-2.5 sm:gap-3">
            <Link href="/cricket-bats" className="btn btn-primary flex-1 whitespace-nowrap px-3 text-sm sm:flex-none sm:px-7 sm:py-4 sm:text-base">
              Shop Cricket Bats
              <ArrowRight className="size-4 sm:size-5" aria-hidden />
            </Link>
            <Link href="/cricket-bats/kashmir-willow-bat" className="btn btn-ghost-light flex-1 whitespace-nowrap px-3 text-sm sm:flex-none sm:px-7 sm:py-4 sm:text-base">
              Kashmir Willow Bats
            </Link>
          </div>
        </div>

        <div className="animate-hero-in grid h-[260px] grid-cols-3 gap-2.5 [animation-delay:120ms] sm:h-[340px] sm:gap-3 lg:h-[400px]">
          {IMAGES.heroTiles.map((tile) => (
            <HeroTile key={tile.src} tile={tile} priority />
          ))}
        </div>
      </div>
    </section>
  );
}
