import { Check } from "lucide-react";
import { ORDER_STEPS } from "@/lib/api/orders";
import { cn } from "@/lib/format";

/** Status timeline. Driven by order.status from the order service. */
export default function OrderStatus({ order }) {
  const current = ORDER_STEPS.findIndex((s) => s.key === order.status);
  return (
    <div>
      <ol className="grid grid-cols-4 gap-1">
        {ORDER_STEPS.map((step, i) => {
          const done = i <= current;
          return (
            <li key={step.key} className="flex flex-col items-center text-center">
              <div className="flex w-full items-center">
                <span className={cn("h-0.5 flex-1", i === 0 ? "invisible" : done ? "bg-success" : "bg-line")} />
                <span className={cn("grid size-7 shrink-0 place-items-center rounded-full", done ? "bg-success text-white" : "border-2 border-line bg-white text-muted")}>
                  {done && <Check className="size-4" strokeWidth={3} aria-hidden />}
                </span>
                <span className={cn("h-0.5 flex-1", i === ORDER_STEPS.length - 1 ? "invisible" : i < current ? "bg-success" : "bg-line")} />
              </div>
              <span className={cn("mt-2 text-[12px] leading-tight sm:text-[13px]", done ? "font-semibold text-ink" : "text-muted")}>{step.label}</span>
            </li>
          );
        })}
      </ol>
      {order.paymentStatus === "not_processed" && (
        <p className="mt-4 text-center text-[13px] text-muted">Awaiting payment — the store&apos;s payment gateway isn&apos;t connected yet.</p>
      )}
    </div>
  );
}
