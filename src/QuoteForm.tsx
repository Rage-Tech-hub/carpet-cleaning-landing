import { useState, type FormEvent } from "react";
import { BUSINESS, FORM_SERVICES } from "./data";
import { CheckIcon, HeartIcon, PhoneIcon, SparkIcon } from "./ui";

/**
 * Primary conversion action: quote request (4 fields max per spec).
 * No backend wired — OWNER: point this at your form handler / email service
 * (see tracking plan). Success state shown inline.
 */
export default function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border-2 border-steam-500/40 bg-steam-100/60 px-6 py-12 text-center">
        <span className="pulse-ring mb-4 grid h-14 w-14 place-items-center rounded-full bg-steam-600 text-white">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h3 className="font-display text-2xl font-bold text-ink-900">Thanks{name ? `, ${name.split(" ")[0]}` : ""}!</h3>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-800/80">
          Your quote request is in. We'll ring you back to confirm rooms, price and a slot that suits.
        </p>
        <p className="mt-4 text-xs font-semibold text-ink-800/60">
          In a hurry? Call{" "}
          <a href={`tel:${BUSINESS.phoneTel}`} className="text-love-600 underline underline-offset-2">
            {BUSINESS.phoneDisplay}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={compact ? "" : "space-y-3.5"}>
      <div className="grid gap-3.5 sm:grid-cols-2">
        <Field label="Your name">
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Sam Taylor"
            className="field-input"
          />
        </Field>
        <Field label="Phone">
          <input
            required
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="07___  ___ ___"
            className="field-input"
          />
        </Field>
      </div>
      <div className="grid gap-3.5 sm:grid-cols-2">
        <Field label="Postcode">
          <input
            required
            type="text"
            name="postcode"
            autoComplete="postal-code"
            placeholder="E1 6AN"
            className="field-input uppercase"
          />
        </Field>
        <Field label="What needs cleaning?">
          <select required name="service" defaultValue="" className="field-input">
            <option value="" disabled>
              Choose a service…
            </option>
            {FORM_SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <button
        type="submit"
        className="group mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-love-600 px-6 py-4 font-display text-base font-bold text-white shadow-lift transition-all duration-200 hover:-translate-y-0.5 hover:bg-love-700 active:translate-y-0"
      >
        <SparkIcon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" />
        Get my fixed-price quote
      </button>

      <p className="flex items-center justify-center gap-1.5 text-center text-xs font-medium text-ink-800/60">
        <HeartIcon className="h-3.5 w-3.5 text-love-600" filled />
        Free quote · no obligation ·{" "}
        <a href={`tel:${BUSINESS.phoneTel}`} className="inline-flex items-center gap-1 font-bold text-ink-900 underline-offset-2 hover:underline">
          <PhoneIcon className="h-3 w-3" /> or call {BUSINESS.phoneDisplay}
        </a>
      </p>

      <style>{`
        .field-input {
          width: 100%;
          border-radius: 0.65rem;
          border: 1.5px solid rgba(12, 45, 63, 0.18);
          background: #fff;
          padding: 0.72rem 0.9rem;
          font-size: 0.925rem;
          color: var(--color-ink-900);
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .field-input::placeholder { color: rgba(12,45,63,0.35); }
        .field-input:focus {
          border-color: var(--color-steam-500);
          box-shadow: 0 0 0 3px rgba(20, 163, 179, 0.18);
        }
      `}</style>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-bold tracking-[0.14em] uppercase text-ink-800/70">{label}</span>
      {children}
    </label>
  );
}
