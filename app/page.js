import HeroSection from "@/components/home/HeroSection";
import BenefitsSection from "@/components/home/BenefitsSection";
import CategorySection from "@/components/home/CategorySection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import PromotionalBanner from "@/components/home/PromotionalBanner";
import TrustSection from "@/components/home/TrustSection";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: `${SITE.name} – Premium Cricket Bats & Equipment Online in India`,
  absoluteTitle: true,
  description:
    "Buy premium English willow and Kashmir willow cricket bats, gloves, pads, helmets, kit bags and complete kits online. Free shipping above ₹2,999 and easy 7-day returns.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <CategorySection />
      <FeaturedProducts />
      <PromotionalBanner />
      <TrustSection />
    </>
  );
}
