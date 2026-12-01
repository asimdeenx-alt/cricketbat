import { Check } from "lucide-react";
import { cn } from "@/lib/format";

/**
 * Horizontal progress stepper.
 * steps: [{ label, hint }]; current: index; onSelect(index) for completed steps.
 */
export default function CheckoutStepper({ steps, current, onSelect }) {
  const pct = (current / (steps.length - 1)) * 100;
  return (
    <nav aria-label="Checkout progress" className="card px-4 py-4 sm:px-8">
      <div className="relative">
        {/* Track + animated fill, drawn between the first and last circle centres */}
        <div
          aria-hidden
          className="absolute top-5 h-1 -translate-y-1/2 rounded-full bg-line"
          style={{ left: `${50 / steps.length}%`, right: `${50 / steps.length}%` }}
        >
          <div className="h-full rounded-full bg-navy transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
        </div>

        <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
          {steps.map((step, i) => {
            const done = i < current;
            const active = i === current;
            const Tag = done ? "button" : "div";
            return (
              <li key={step.label} className="flex flex-col items-center text-center">
                <Tag
                  {...(done ? { type: "button", onClick: () => onSelect(i), "aria-label": `Go back to ${step.label}` } : {})}
                  aria-current={active ? "step" : undefined}
                  className={cn(
                    "grid size-10 place-items-center rounded-full text-[15px] font-bold transition-all duration-300",
                    done && "bg-navy text-white hover:bg-navy-soft",
                    active && "bg-brand text-navy-deep shadow-[0_0_0_6px_rgb(255_149_0_/_0.18)]",
                    !done && !active && "border-2 border-line bg-white text-muted"
                  )}
                >
                  {done ? <Check className="size-5" strokeWidth={3} aria-hidden /> : i + 1}
                </Tag>
                <span className={cn("mt-2 text-[13px] font-semibold leading-tight sm:text-[15px]", active || done ? "text-ink" : "text-muted")}>
                  {step.label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
