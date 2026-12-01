import Link from "next/link";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/format";

/**
 * Text logo. Change SITE.name in lib/site.js to rename the brand.
 * To use an image logo instead, put it in /public and replace the
 * wordmark below with <Image src="/logo.png" … />.
 */
export default function Logo({ className, onClick }) {
  return (
    <Link href="/" onClick={onClick} aria-label={`${SITE.name} home`} className={cn("flex items-center gap-2.5", className)}>
      <span aria-hidden className="grid size-9 place-items-center rounded-lg bg-brand">
        {/* Simple bat-and-ball mark */}
        <svg viewBox="0 0 24 24" className="size-5 text-navy-deep" fill="currentColor">
          <path d="M17.6 2.3a1.2 1.2 0 0 1 1.7 0l2.4 2.4a1.2 1.2 0 0 1 0 1.7l-1.6 1.6-.9-.9-8.9 8.9a2 2 0 0 1-.6.4l-3.1 1.3a1 1 0 0 1-1.3-1.3l1.3-3.1c.1-.2.2-.4.4-.6l8.9-8.9-.9-.9z" />
          <circle cx="5.5" cy="5.5" r="2.5" />
        </svg>
      </span>
      <span className="font-display text-[30px] font-extrabold leading-none tracking-wide text-white">{SITE.name}</span>
    </Link>
  );
}
