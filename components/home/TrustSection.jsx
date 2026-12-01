import ProductImagePlaceholder from "@/components/ui/ProductImagePlaceholder";
import TrustStatistics from "@/components/home/TrustStatistics";
import CustomerReviews from "@/components/home/CustomerReviews";
import { IMAGES } from "@/lib/data/images";

export default function TrustSection() {
  return (
    <section aria-labelledby="trust-title" className="py-14 sm:py-20">
      <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-[1fr_1.1fr_1.1fr] lg:gap-8">
        <ProductImagePlaceholder
          src={IMAGES.trust}
          alt="ZSI cricket bat standing against stacked willow clefts"
          aspect="aspect-[4/3] md:aspect-[4/5] lg:aspect-auto lg:h-full"
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="rounded-2xl lg:min-h-[320px]"
        />
        <TrustStatistics />
        <div className="md:col-span-2 lg:col-span-1">
          <CustomerReviews />
        </div>
      </div>
    </section>
  );
}
