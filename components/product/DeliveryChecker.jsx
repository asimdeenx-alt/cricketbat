"use client";

import { useState } from "react";
import { MapPin, Truck } from "lucide-react";
import { SITE } from "@/lib/site";

/**
 * PIN code check. Validates the format and shows the store's standard
 * delivery window. Swap `checkServiceability` for your courier's API
 * (Shiprocket, Delhivery…) to return real serviceability per PIN.
 */
async function checkServiceability(pin) {
  return { serviceable: true, window: SITE.shipping.deliveryDays, pin };
}

export default function DeliveryChecker({ price }) {
  const [pin, setPin] = useState("");
  const [state, setState] = useState({ status: "idle" });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!/^[1-9][0-9]{5}$/.test(pin)) {
      setState({ status: "error", message: "Enter a valid 6-digit PIN code." });
      return;
    }
    setState({ status: "loading" });
    const res = await checkServiceability(pin);
    setState({ status: "done", ...res });
  };

  const freeShipping = price >= SITE.shipping.freeThreshold;

  return (
    <div className="rounded-xl border border-line p-4">
      <h2 className="flex items-center gap-2 text-[15px] font-semibold">
        <MapPin className="size-4 text-brand-dark" aria-hidden /> Check delivery
      </h2>
      <form onSubmit={onSubmit} className="mt-3 flex gap-2" noValidate>
        <label htmlFor="pin" className="sr-only">
          PIN code
        </label>
        <input
          id="pin"
          inputMode="numeric"
          maxLength={6}
          placeholder="Enter PIN code"
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
          aria-invalid={state.status === "error" ? "true" : "false"}
          aria-describedby="pin-result"
          className="field h-11 flex-1"
        />
        <button type="submit" className="btn btn-outline h-11 py-0" disabled={state.status === "loading"}>
          Check
        </button>
      </form>
      <div id="pin-result" aria-live="polite" className="text-sm">
        {state.status === "error" && <p className="field-error">{state.message}</p>}
        {state.status === "done" && (
          <p className="mt-2.5 flex gap-2 text-ink/80">
            <Truck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
            <span>
              Delivers to <strong>{state.pin}</strong> in {state.window} after dispatch.{" "}
              {freeShipping ? "Free shipping on this item." : `Free shipping on orders above ₹${SITE.shipping.freeThreshold.toLocaleString("en-IN")}.`}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
