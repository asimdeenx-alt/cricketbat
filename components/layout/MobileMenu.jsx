"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, UserRound, PackageSearch, Heart, LifeBuoy } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { MAIN_NAV } from "@/lib/data/navigation";
import { cn } from "@/lib/format";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="-ml-2 grid size-10 place-items-center rounded-lg text-white hover:bg-white/10"
      >
        <Menu className="size-6" aria-hidden />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-navy-deep/60"
              onClick={close}
              aria-hidden
            />
            <motion.div
              key="panel"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.22 }}
              className="fixed inset-y-0 left-0 z-50 flex w-[86%] max-w-sm flex-col bg-navy text-white"
            >
              <div className="flex h-[68px] items-center justify-between border-b border-white/10 px-4">
                <Logo onClick={close} />
                <button type="button" onClick={close} aria-label="Close menu" className="grid size-10 place-items-center rounded-lg hover:bg-white/10">
                  <X className="size-6" aria-hidden />
                </button>
              </div>

              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-2 py-3">
                <ul>
                  {MAIN_NAV.map((item) => (
                    <li key={item.label} className="border-b border-white/5">
                      <div className="flex items-center">
                        <Link href={item.href} onClick={close} className="flex-1 px-3 py-3.5 text-[17px] font-semibold">
                          {item.label}
                        </Link>
                        {item.children && (
                          <button
                            type="button"
                            onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                            aria-expanded={expanded === item.label}
                            aria-label={`Show ${item.label} sections`}
                            className="grid size-12 place-items-center text-white/70"
                          >
                            <ChevronDown className={cn("size-5 transition-transform", expanded === item.label && "rotate-180")} aria-hidden />
                          </button>
                        )}
                      </div>
                      {item.children && expanded === item.label && (
                        <ul className="pb-2 pl-3">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link href={child.href} onClick={close} className="block rounded-md px-3 py-2.5 text-[15px] text-white/75 hover:bg-white/5 hover:text-white">
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>

                <ul className="mt-4 space-y-0.5 px-1 text-[15px] text-white/80">
                  {[
                    { href: "/account", label: "My Account", icon: UserRound },
                    { href: "/wishlist", label: "Wishlist", icon: Heart },
                    { href: "/track-order", label: "Track Order", icon: PackageSearch },
                    { href: "/faqs", label: "Help & FAQs", icon: LifeBuoy },
                  ].map(({ href, label, icon: Icon }) => (
                    <li key={href}>
                      <Link href={href} onClick={close} className="flex items-center gap-3 rounded-md px-2 py-2.5 hover:bg-white/5 hover:text-white">
                        <Icon className="size-[18px] text-brand" aria-hidden />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
