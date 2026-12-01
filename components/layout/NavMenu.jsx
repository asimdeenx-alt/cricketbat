"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { MAIN_NAV } from "@/lib/data/navigation";
import { cn } from "@/lib/format";

/** Desktop navigation with hover/keyboard dropdowns. */
export default function NavMenu() {
  const [open, setOpen] = useState(null);
  const pathname = usePathname();
  const closeTimer = useRef(null);

  const show = (label) => {
    clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const hide = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 120);
  };

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {MAIN_NAV.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          const isOpen = open === item.label;
          return (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && show(item.label)}
              onMouseLeave={() => item.children && hide()}
              onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
            >
              <div className="flex items-center">
                <Link
                  href={item.href}
                  onClick={() => setOpen(null)}
                  className={cn(
                    "relative flex h-10 items-center rounded-md px-3 text-[15px] font-semibold transition-colors",
                    active ? "text-brand" : "text-white/90 hover:text-white",
                    item.children && "pr-1"
                  )}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`${item.label} menu`}
                    onClick={() => setOpen(isOpen ? null : item.label)}
                    className="grid h-10 w-6 place-items-center text-white/70 hover:text-white"
                  >
                    <ChevronDown className={cn("size-4 transition-transform", isOpen && "rotate-180")} aria-hidden />
                  </button>
                )}
              </div>

              <AnimatePresence>
                {item.children && isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full z-50 pt-3"
                  >
                    <ul className="w-72 rounded-xl bg-white p-2 text-ink shadow-lift ring-1 ring-black/5">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setOpen(null)}
                            onBlur={(e) => !e.currentTarget.closest("li.relative")?.contains(e.relatedTarget) && setOpen(null)}
                            className="block rounded-lg px-3 py-2.5 hover:bg-surface focus-visible:bg-surface"
                          >
                            <span className="block text-[15px] font-semibold">{child.label}</span>
                            {child.blurb && <span className="block text-[13px] text-muted">{child.blurb}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
