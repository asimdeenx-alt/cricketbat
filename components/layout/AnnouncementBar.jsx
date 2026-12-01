import Link from "next/link";
import { Truck, ShieldCheck, RefreshCw, PackageSearch, LifeBuoy } from "lucide-react";
import { SITE } from "@/lib/site";

const MESSAGES = [
  { icon: Truck, text: `Free Shipping on Orders Above ₹${SITE.shipping.freeThreshold.toLocaleString("en-IN")}` },
  { icon: ShieldCheck, text: "100% Genuine Products" },
  { icon: RefreshCw, text: "Easy Returns & Exchanges" },
];

export default function AnnouncementBar() {
  return (
    <div className="border-b border-white/10 bg-navy-deep text-[13px] text-white/80">
      <div className="container-x flex h-10 items-center justify-between gap-4">
        <ul className="flex min-w-0 items-center gap-6">
          {MESSAGES.map(({ icon: Icon, text }, i) => (
            <li key={text} className={i === 0 ? "flex items-center gap-2 truncate" : "hidden items-center gap-2 md:flex"}>
              <Icon className="size-3.5 shrink-0 text-brand" aria-hidden />
              <span className="truncate">{text}</span>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-5">
          <Link href="/track-order" className="flex items-center gap-1.5 hover:text-white">
            <PackageSearch className="size-3.5" aria-hidden />
            Track Order
          </Link>
          <Link href="/faqs" className="hidden items-center gap-1.5 hover:text-white sm:flex">
            <LifeBuoy className="size-3.5" aria-hidden />
            Help
          </Link>
        </div>
      </div>
    </div>
  );
}
