import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/format";

export default function SectionHeading({ title, subtitle, href, linkLabel = "View all", id, className }) {
  return (
    <div className={cn("mb-7 flex items-end justify-between gap-4 sm:mb-9", className)}>
      <div>
        <h2 id={id} className="section-title">
          {title}
        </h2>
        {subtitle && <p className="mt-1.5 text-[15px] text-muted">{subtitle}</p>}
      </div>
      {href && (
        <Link href={href} className="group flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy hover:text-brand-dark">
          {linkLabel}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      )}
    </div>
  );
}
