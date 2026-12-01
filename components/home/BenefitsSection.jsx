import { Truck, BadgeCheck, RotateCcw, Headset } from "lucide-react";
import { SITE } from "@/lib/site";

const BENEFITS = [
  { icon: Truck, title: "Free Shipping", text: `On orders above ₹${SITE.shipping.freeThreshold.toLocaleString("en-IN")}` },
  { icon: BadgeCheck, title: "Genuine Products", text: "100% Original & Trusted" },
  { icon: RotateCcw, title: "Easy Returns", text: `Hassle-free ${SITE.shipping.returnDays} Day Returns` },
  { icon: Headset, title: "Expert Support", text: "Get help from sports experts" },
];

export default function BenefitsSection() {
  return (
    <section aria-label="Why shop with us" className="border-b border-line bg-surface">
      <div className="container-x py-6 sm:py-8">
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col items-start gap-2.5 rounded-xl border border-line bg-white p-3.5 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-tint text-brand-dark sm:size-12">
                <Icon className="size-5 sm:size-6" aria-hidden />
              </span>
              <div className="min-w-0">
                <h3 className="text-[15px] font-bold leading-tight text-ink sm:text-base">{title}</h3>
                <p className="mt-0.5 text-[13px] leading-snug text-muted sm:text-sm">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
