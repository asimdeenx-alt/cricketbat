"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Lock } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { SITE } from "@/lib/site";

/**
 * Pages that use the distraction-free header/footer instead of the full site chrome.
 * back: where the ← arrow goes; badge: the secure label on the right.
 */
const MINIMAL_PAGES = {
  "/checkout": { back: "/cart", backLabel: "Back to cart", badge: "Secure Checkout" },
  "/login": { back: "/", backLabel: "Back to home", badge: "Secure Login" },
};

const useMinimal = () => MINIMAL_PAGES[usePathname()] || null;

function MinimalHeader({ back, backLabel, badge }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy text-white">
      <div className="container-x flex h-[68px] items-center justify-between gap-4">
        <div className="flex items-center gap-3 sm:gap-5">
          <Link href={back} aria-label={backLabel} className="-ml-2 grid size-10 place-items-center rounded-lg text-white/80 hover:bg-white/10 hover:text-white">
            <ArrowLeft className="size-5" aria-hidden />
          </Link>
          <Logo />
        </div>
        <p className="flex items-center gap-2 text-sm font-semibold text-white/90">
          <span className="grid size-8 place-items-center rounded-full bg-success/20 text-[#4ade80]">
            <Lock className="size-4" aria-hidden />
          </span>
          <span>
            {badge}
            <span className="hidden font-normal text-white/50 sm:inline"> · your details are safe with us</span>
          </span>
        </p>
      </div>
    </header>
  );
}

function CheckoutFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-x flex flex-col gap-2 py-5 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {SITE.legalName}. Prices in INR, inclusive of all taxes.</p>
        <nav aria-label="Policies" className="flex flex-wrap gap-x-4 gap-y-1">
          <Link href="/shipping-policy" className="hover:text-ink">
            Shipping
          </Link>
          <Link href="/return-refund-policy" className="hover:text-ink">
            Returns
          </Link>
          <Link href="/privacy-policy" className="hover:text-ink">
            Privacy
          </Link>
          <Link href="/contact-us" className="hover:text-ink">
            Help
          </Link>
        </nav>
      </div>
    </footer>
  );
}

/** Renders the full site header, or the minimal header on checkout and login. */
export function HeaderGate({ children }) {
  const minimal = useMinimal();
  return minimal ? <MinimalHeader {...minimal} /> : children;
}

/** Renders the full site footer, or a slim footer on checkout and login. */
export function FooterGate({ children }) {
  return useMinimal() ? <CheckoutFooter /> : children;
}
