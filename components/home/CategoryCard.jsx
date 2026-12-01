import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductImagePlaceholder from "@/components/ui/ProductImagePlaceholder";
import { getCategoryImage } from "@/lib/data/images";

export default function CategoryCard({ category }) {
  return (
    <Link
      href={category.href}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-200 hover:-translate-y-1 hover:border-brand/50 hover:shadow-lift"
    >
      <ProductImagePlaceholder
        src={getCategoryImage(category.key)}
        alt={`${category.name} category`}
        fit="contain"
        sizes="(min-width: 1024px) 200px, 45vw"
      />
      <div className="flex flex-1 items-end justify-between gap-2 p-3.5 sm:p-4">
        <div className="min-w-0">
          <h3 className="font-display text-lg font-bold leading-tight text-ink sm:text-xl">{category.name}</h3>
          <p className="mt-0.5 text-[13px] leading-snug text-muted">{category.blurb}</p>
        </div>
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface text-ink transition-colors group-hover:bg-brand group-hover:text-navy-deep">
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
