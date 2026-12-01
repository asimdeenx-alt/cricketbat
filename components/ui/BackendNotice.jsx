import { Info } from "lucide-react";
import { isBackendConnected } from "@/lib/api/client";
import { cn } from "@/lib/format";

/**
 * Shown only while no backend is configured (NEXT_PUBLIC_API_URL unset),
 * so shoppers are never told something happened that didn't.
 */
export default function BackendNotice({ children, className }) {
  if (isBackendConnected) return null;
  return (
    <p className={cn("flex gap-2.5 rounded-lg border border-brand/30 bg-brand-tint px-3.5 py-3 text-sm text-ink/80", className)}>
      <Info className="mt-0.5 size-4 shrink-0 text-brand-dark" aria-hidden />
      <span>{children}</span>
    </p>
  );
}
