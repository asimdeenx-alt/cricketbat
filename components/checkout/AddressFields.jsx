"use client";

import { INDIAN_STATES, PATTERNS } from "@/lib/data/india";

function Field({ id, label, error, children, className }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children}
      {error && (
        <p className="field-error" role="alert">
          {error.message}
        </p>
      )}
    </div>
  );
}

/** Reusable address block for shipping and billing. `prefix` namespaces the fields. */
export default function AddressFields({ prefix, register, errors }) {
  const e = errors?.[prefix] || {};
  const id = (name) => `${prefix}-${name}`;
  const reg = (name, rules) => register(`${prefix}.${name}`, rules);

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field id={id("line1")} label="Flat, house no., building" error={e.line1} className="sm:col-span-2">
        <input id={id("line1")} className="field" autoComplete={`${prefix} address-line1`} aria-invalid={e.line1 ? "true" : "false"} {...reg("line1", { required: "Enter your address." })} />
      </Field>
      <Field id={id("line2")} label="Area, street, landmark (optional)" className="sm:col-span-2">
        <input id={id("line2")} className="field" autoComplete={`${prefix} address-line2`} {...reg("line2")} />
      </Field>
      <Field id={id("city")} label="City" error={e.city}>
        <input id={id("city")} className="field" autoComplete={`${prefix} address-level2`} aria-invalid={e.city ? "true" : "false"} {...reg("city", { required: "Enter your city." })} />
      </Field>
      <Field id={id("pin")} label="PIN code" error={e.pin}>
        <input
          id={id("pin")}
          inputMode="numeric"
          maxLength={6}
          className="field"
          autoComplete={`${prefix} postal-code`}
          aria-invalid={e.pin ? "true" : "false"}
          {...reg("pin", { required: "Enter your PIN code.", pattern: { value: PATTERNS.pin, message: "Enter a valid 6-digit PIN code." } })}
        />
      </Field>
      <Field id={id("state")} label="State" error={e.state} className="sm:col-span-2">
        <select id={id("state")} className="field" autoComplete={`${prefix} address-level1`} aria-invalid={e.state ? "true" : "false"} defaultValue="" {...reg("state", { required: "Select your state." })}>
          <option value="" disabled>
            Select state
          </option>
          {INDIAN_STATES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </Field>
    </div>
  );
}

export { Field };
