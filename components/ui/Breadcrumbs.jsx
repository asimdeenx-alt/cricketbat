import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { cn } from "@/lib/format";

/** items: [{ name, href }] — the last item is the current page. */
export default function Breadcrumbs({ items, tone = "light", className }) {
  const dark = tone === "dark";
  return (
    <>
      <nav aria-label="Breadcrumb" className={cn("text-sm", className)}>
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <li key={item.href} className="flex items-center gap-1.5">
                {last ? (
                  <span aria-current="page" className={cn("line-clamp-1", dark ? "text-white" : "text-ink font-medium")}>
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link href={item.href} className={dark ? "text-white/60 hover:text-white" : "text-muted hover:text-ink"}>
                      {item.name}
                    </Link>
                    <ChevronRight className={cn("size-3.5", dark ? "text-white/40" : "text-muted/60")} aria-hidden />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(items)} />
    </>
  );
}
