import { Star } from "lucide-react";
import { cn } from "@/lib/format";

export default function RatingStars({ value, count, size = "sm", className }) {
  const px = size === "sm" ? "size-3.5" : "size-[18px]";
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <span className="flex" role="img" aria-label={`Rated ${value} out of 5`}>
        {[1, 2, 3, 4, 5].map((i) => {
          const fill = Math.max(0, Math.min(1, value - (i - 1)));
          return (
            <span key={i} className={cn("relative", px)}>
              <Star className={cn("absolute inset-0 text-line", px)} fill="currentColor" strokeWidth={0} aria-hidden />
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star className={cn("text-brand", px)} fill="currentColor" strokeWidth={0} aria-hidden />
              </span>
            </span>
          );
        })}
      </span>
      {count != null && (
        <span className={cn("text-muted", size === "sm" ? "text-xs" : "text-sm")}>
          {value.toFixed(1)} ({count})
        </span>
      )}
    </div>
  );
}
