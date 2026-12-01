import { Users, Star, Package, Truck } from "lucide-react";
import { STATS } from "@/lib/data/content";

const ICONS = { users: Users, star: Star, package: Package, truck: Truck };

export default function TrustStatistics() {
  return (
    <div className="flex h-full flex-col">
      <h2 id="trust-title" className="section-title">
        Trusted by Cricketers Across India
      </h2>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">
        Every bat is graded, weighed and checked by hand before it ships.
      </p>
      <dl className="mt-7 grid flex-1 grid-cols-2 gap-3 sm:gap-4">
        {STATS.map((s) => {
          const Icon = ICONS[s.icon];
          return (
            <div key={s.label} className="flex flex-col justify-between rounded-2xl border border-line bg-white p-4 sm:p-5">
              <Icon className="size-6 text-brand-dark" aria-hidden />
              <div className="mt-5 flex flex-col-reverse">
                <dt className="mt-1.5 text-sm text-muted">{s.label}</dt>
                <dd className="font-display text-[32px] font-bold leading-none text-ink sm:text-4xl">{s.value}</dd>
              </div>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
