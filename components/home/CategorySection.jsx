import SectionHeading from "@/components/ui/SectionHeading";
import CategoryCard from "@/components/home/CategoryCard";
import { HOME_CATEGORIES } from "@/lib/data/categories";

export default function CategorySection() {
  return (
    <section aria-labelledby="categories-title" className="py-14 sm:py-20">
      <div className="container-x">
        <SectionHeading id="categories-title" title="Shop by Category" href="/shop" linkLabel="Shop all" />
        {/* Mobile: horizontal scroll. md: 3 columns. lg: 6 in a row. */}
        <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-6">
          {HOME_CATEGORIES.map((cat) => (
            <li key={cat.key} className="w-[44%] shrink-0 snap-start sm:w-[30%] md:w-auto">
              <CategoryCard category={cat} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
