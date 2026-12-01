import { useState } from "react";
import BeforeAfter from "./BeforeAfter";
import {
  BUSINESS,
  FAQS,
  GUARANTEE,
  PAINS,
  PHOTOS,
  PRICE_LIST,
  PROOF_LANGUAGE,
  REVIEW_SLOTS,
  SERVICES,
  STEPS,
  WHY_US,
} from "./data";
import {
  ArrowIcon,
  CheckIcon,
  ChevronIcon,
  ClockIcon,
  FanIcon,
  HeartIcon,
  PhoneIcon,
  PinIcon,
  Reveal,
  SectionHead,
  ShieldIcon,
  SofaIcon,
  SparkIcon,
  StarIcon,
  TagIcon,
} from "./ui";

/* ================= 1. BEFORE / AFTER ================= */
export function BeforeAfterSection() {
  return (
    <section id="results" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 lg:py-24" aria-labelledby="ba-heading">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <SectionHead
          kicker="See the difference"
          title={<>Drag the handle. <span className="text-love-600">Watch the years lift off.</span></>}
          lede="This is what a proper deep clean does to a tired London carpet."
        />
        <Reveal delay={150}>
          <a href="#prices" className="group inline-flex items-center gap-2 font-display text-sm font-bold text-steam-600 transition-colors hover:text-love-600">
            See the fixed prices <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
      <Reveal delay={100}>
        <BeforeAfter />
        <p className="mt-3 text-center text-xs text-ink-800/50">
          Illustrative image (stock photo, {PHOTOS.beforeAfter.credit}) — owner to replace with real job photos.
        </p>
      </Reveal>
    </section>
  );
}

/* ================= 2. PAIN → SOLUTION ================= */
export function PainsSection() {
  return (
    <section className="border-y border-ink-100 bg-white py-16 lg:py-24" aria-labelledby="pains-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          kicker="Sound familiar?"
          title="The carpet-cleaning horror stories. And how we answer each one."
          lede="We read the 1-star reviews of this trade — the wet-for-days carpets, the quote that grew legs, the no-show. This page is built around not being them."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PAINS.map((p, i) => (
            <Reveal key={p.pain} delay={i * 120}>
              <article className="group flex h-full flex-col rounded-2xl border border-ink-100 bg-paper p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-love-600/30 hover:shadow-lift">
                <span className="font-display text-5xl leading-none font-extrabold text-love-600/25 transition-colors duration-300 group-hover:text-love-600/50">
                  “
                </span>
                <p className="-mt-4 text-[15px] leading-relaxed font-semibold text-ink-800 italic">{p.pain}</p>
                <p className="mt-2 text-[11px] font-medium tracking-wide text-ink-800/45 uppercase">{p.source}</p>
                <div className="my-5 h-px w-full bg-gradient-to-r from-ink-100 via-steam-400/50 to-transparent" />
                <p className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-900">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-steam-600 text-white">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {p.fix}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= 3. PRICES + SERVICES ================= */
const priceGroups = [
  { name: "Rooms", rows: PRICE_LIST.rooms, icon: SparkIcon },
  { name: "Rugs", rows: PRICE_LIST.rugs, icon: TagIcon },
  { name: "Upholstery", rows: PRICE_LIST.upholstery, icon: SofaIcon },
  { name: "Commercial & exterior", rows: PRICE_LIST.commercial, icon: ShieldIcon },
] as const;

export function PricesSection() {
  return (
    <section id="prices" className="weave-dark scroll-mt-20 bg-ink-950 py-16 text-white lg:py-24" aria-labelledby="prices-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            dark
            kicker="The price list"
            title={<>Fixed prices. <span className="text-steam-400">Printed here.</span> The same on the day.</>}
            lede="Published on carpet-valentine.uk for anyone to check. If a competitor won't show you their prices, ask yourself why."
          />
          <Reveal delay={150}>
            <p className="max-w-[220px] rounded-xl border border-steam-400/30 bg-steam-500/10 p-4 text-xs leading-relaxed text-steam-100">
              <strong className="block font-display text-sm text-steam-400">Why publish prices?</strong>
              Because “the quote grew on the day” is the #1 complaint in this trade's bad reviews.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {priceGroups.map((g, gi) => (
            <Reveal key={g.name} delay={gi * 100}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-steam-400/40 hover:bg-white/[0.07]">
                <h3 className="mb-4 flex items-center gap-2.5 font-display text-lg font-bold">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-love-600/90 text-white">
                    <g.icon className="h-4.5 w-4.5" />
                  </span>
                  {g.name}
                </h3>
                <ul className="space-y-2.5">
                  {g.rows.map((r) => (
                    <li key={r.item} className="group flex items-baseline gap-2 text-sm">
                      <span className="text-ink-100/85 transition-colors group-hover:text-white">{r.item}</span>
                      <span className="mx-1 flex-1 border-b border-dotted border-white/20 transition-colors group-hover:border-steam-400/50" />
                      <span className="font-display font-extrabold whitespace-nowrap text-steam-400">{r.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Fan note */}
        <Reveal delay={200}>
          <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-steam-400/30 bg-gradient-to-r from-steam-600/20 to-transparent p-6 sm:flex-row sm:items-center">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-steam-500 text-white shadow-soft">
              <FanIcon className="h-6 w-6" />
            </span>
            <p className="text-sm leading-relaxed text-ink-100 sm:text-[15px]">{PRICE_LIST.fanNote}</p>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-2.5 font-display text-sm font-bold text-ink-900 transition-all hover:-translate-y-0.5 hover:shadow-lift"
            >
              <PhoneIcon className="h-4 w-4 text-love-600" /> Ask when booking
            </a>
          </div>
        </Reveal>

        {/* Services strip */}
        <div className="mt-14">
          <Reveal>
            <h3 className="mb-5 text-center font-display text-xs font-bold tracking-[0.24em] text-steam-400 uppercase">
              One familiar team, your whole home
            </h3>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div className="group h-full rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-love-500/40">
                  <h4 className="flex items-center gap-2 font-display text-base font-bold text-white">
                    <HeartIcon className="h-3.5 w-3.5 text-love-500 transition-transform duration-300 group-hover:scale-125" filled />
                    {s.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-100/75">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= 4. SOCIAL PROOF (placeholder slots — real reviews required) ================= */
export function ProofSection() {
  return (
    <section id="reviews" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 lg:py-24" aria-labelledby="proof-heading">
      <SectionHead
        center
        kicker="Word of mouth"
        title={<>London's verdict, <span className="text-love-600">in their words</span></>}
        lede="Real reviews only — we don't write our own praise. These slots are reserved for verified customer reviews."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {REVIEW_SLOTS.map((slot, i) => (
          <Reveal key={slot.title} delay={i * 120}>
            <figure className="flex h-full flex-col rounded-2xl border-2 border-dashed border-ink-900/15 bg-white p-7 transition-colors duration-300 hover:border-steam-500/50">
              <div className="mb-4 flex gap-1 text-ink-900/15" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, s) => (
                  <StarIcon key={s} className="h-4.5 w-4.5" />
                ))}
              </div>
              <blockquote className="flex-1 text-sm leading-relaxed text-ink-800/50 italic">
                {slot.note}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-ink-50 font-display text-sm font-extrabold text-ink-900/30">?</span>
                <span className="text-xs font-bold tracking-wide text-ink-800/40 uppercase">
                  {slot.title} · attribution pending
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <Reveal delay={200}>
        <p className="mt-8 text-center text-xs text-ink-800/50">
          What London customers praise in 5★ reviews of great cleaners — the standard we clean to:
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2.5">
          {PROOF_LANGUAGE.map((q) => (
            <span key={q} className="rounded-full border border-steam-500/30 bg-steam-100/60 px-4 py-1.5 text-sm font-semibold text-ink-800 transition-transform duration-200 hover:-translate-y-0.5">
              {q}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ================= 5. WHY US ================= */
export function WhySection() {
  return (
    <section id="why" className="scroll-mt-20 border-y border-ink-100 bg-white py-16 lg:py-24" aria-labelledby="why-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-2xl shadow-lift">
                <img
                  src={PHOTOS.upholstery.src}
                  alt={PHOTOS.upholstery.alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="absolute -right-4 -bottom-5 rounded-xl bg-ink-950 px-5 py-4 text-white shadow-lift sm:-right-6">
                <p className="text-[10px] font-bold tracking-widest text-steam-400 uppercase">Upholstery from</p>
                <p className="font-display text-3xl font-extrabold">£10 <span className="text-sm font-bold text-ink-100/70">/ item</span></p>
              </div>
              <span className="absolute -top-4 -left-3 grid h-12 w-12 place-items-center rounded-full bg-love-600 text-white shadow-lift" aria-hidden="true">
                <HeartIcon className="h-6 w-6" filled />
              </span>
            </div>
          </Reveal>

          <div>
            <SectionHead
              kicker="Why Carpet Valentine"
              title={<>The firm that <span className="text-love-600">cleans the uncleanable.</span></>}
              lede="“We pride ourselves in cleaning the uncleanable… bringing back the love to the faded, making it as good as new.” — that's from our own about page, and it's the whole business in one line."
            />
            <ul className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {WHY_US.map((w, i) => (
                <Reveal as="li" key={w.title} delay={i * 90} className="group flex gap-3.5">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-steam-100 text-steam-600 transition-all duration-300 group-hover:bg-love-600 group-hover:text-white">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-[15px] font-bold text-ink-900">{w.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-800/70">{w.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= 6. HOW IT WORKS ================= */
export function StepsSection() {
  return (
    <section id="how" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 lg:py-24" aria-labelledby="steps-heading">
      <SectionHead
        center
        kicker="How it works"
        title="Booked, quoted, cleaned. Three steps, zero drama."
      />
      <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
        <div className="absolute top-7 right-[16%] left-[16%] hidden border-t-2 border-dashed border-ink-900/15 md:block" aria-hidden="true" />
        {STEPS.map((s, i) => (
          <Reveal as="li" key={s.step} delay={i * 140} className="relative text-center md:px-4">
            <span className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-ink-950 font-display text-lg font-extrabold text-steam-400 shadow-lift transition-transform duration-300 hover:rotate-6">
              {s.step}
            </span>
            <h3 className="mt-5 font-display text-xl font-bold text-ink-900">{s.title}</h3>
            <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-ink-800/70">{s.body}</p>
          </Reveal>
        ))}
      </ol>
      <Reveal delay={250} className="mt-12 text-center">
        <a
          href="#quote"
          className="group inline-flex items-center gap-2.5 rounded-xl bg-ink-950 px-7 py-4 font-display text-base font-bold text-white shadow-lift transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink-800"
        >
          Start step 01 now <ArrowIcon className="h-4 w-4 text-steam-400 transition-transform group-hover:translate-x-1" />
        </a>
      </Reveal>
    </section>
  );
}

/* ================= 7. GUARANTEE (owner-approval pending — see checklist) ================= */
export function GuaranteeSection() {
  return (
    <section className="relative overflow-hidden bg-love-600 py-16 text-white lg:py-20" aria-labelledby="guarantee-heading">
      <div className="weave-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <HeartIcon className="pointer-events-none absolute -top-10 -right-10 h-56 w-56 text-white/10" filled />
      <HeartIcon className="pointer-events-none absolute -bottom-16 -left-10 h-64 w-64 text-white/10" filled />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <span className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-white text-love-600 shadow-lift">
            <ShieldIcon className="h-8 w-8" />
          </span>
          <h2 id="guarantee-heading" className="font-display text-3xl font-extrabold tracking-tight text-balance sm:text-5xl">
            {GUARANTEE.headline}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">{GUARANTEE.body}</p>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="mt-8 inline-flex items-center gap-2.5 rounded-xl bg-white px-7 py-4 font-display text-base font-bold text-love-700 shadow-lift transition-all duration-200 hover:-translate-y-0.5 hover:bg-steam-100"
          >
            <PhoneIcon className="h-5 w-5" /> Book with confidence: {BUSINESS.phoneDisplay}
          </a>
          <p className="mt-4 text-xs text-white/60">Re-clean terms confirmed when you book.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= 8. FAQ ================= */
export function FaqSection() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-5 py-16 sm:px-8 lg:py-24" aria-labelledby="faq-heading">
      <SectionHead center kicker="Straight answers" title="Questions Londoners actually ask" />
      <div className="mt-10 space-y-3">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={f.q} delay={i * 60}>
              <div
                className={`rounded-xl border transition-all duration-300 ${
                  isOpen ? "border-steam-500/40 bg-white shadow-soft" : "border-ink-100 bg-white/60 hover:border-ink-900/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left"
                >
                  <span className="font-display text-[15px] font-bold text-ink-900 sm:text-base">{f.q}</span>
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen ? "rotate-180 bg-love-600 text-white" : "bg-ink-50 text-ink-900"}`}>
                    <ChevronIcon className="h-4 w-4" />
                  </span>
                </button>
                <div className={`faq-body ${isOpen ? "open" : ""}`}>
                  <div>
                    <p className="px-6 pb-5 text-sm leading-relaxed text-ink-800/80">{f.a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ================= 9. FINAL CTA + NAP ================= */
export function FinalCtaSection() {
  return (
    <section className="weave-dark relative overflow-hidden bg-ink-950 py-16 text-white lg:py-24" aria-labelledby="final-cta-heading">
      <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-steam-500/15 blur-[100px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHead
              dark
              kicker="Ready when you are"
              title={<>Your carpets could be <span className="text-love-500">tonight-fresh</span>. The quote takes 60 seconds.</>}
              lede="Open 7 days a week across London. Fixed per-room prices — the ones published on our site, not bigger ones invented at your door."
            />
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#quote"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-love-600 px-7 py-4 font-display text-base font-bold text-white shadow-lift transition-all duration-200 hover:-translate-y-0.5 hover:bg-love-500"
              >
                <SparkIcon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" /> Get my fixed-price quote
              </a>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="pulse-ring inline-flex items-center gap-2.5 rounded-xl border-2 border-white/20 px-6 py-[14px] font-display text-base font-bold text-white transition-colors hover:border-steam-400 hover:text-steam-400"
              >
                <PhoneIcon className="h-5 w-5" /> {BUSINESS.phoneDisplay}
              </a>
            </div>
            <p className="mt-6 text-sm text-ink-100/70">
              Prefer email?{" "}
              <a href={`mailto:${BUSINESS.email}`} className="font-bold text-steam-400 underline-offset-4 hover:underline">
                {BUSINESS.email}
              </a>
            </p>
          </div>

          {/* NAP card — must match Google Business Profile exactly (checklist) */}
          <Reveal delay={150}>
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-7 backdrop-blur-sm sm:p-8">
              <h3 className="flex items-center gap-2.5 font-display text-lg font-bold">
                <HeartIcon className="h-5 w-5 text-love-500" filled /> {BUSINESS.legalLine}
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-ink-100/85">
                <li className="flex items-start gap-3">
                  <PinIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-steam-400" />
                  <span>Based in {BUSINESS.city}, serving homes &amp; businesses across the capital</span>
                </li>
                <li className="flex items-start gap-3">
                  <ClockIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-steam-400" />
                  <span>{BUSINESS.hours}</span>
                </li>
                <li className="flex items-start gap-3">
                  <PhoneIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-steam-400" />
                  <a href={`tel:${BUSINESS.phoneTel}`} className="font-bold text-white hover:text-steam-400">{BUSINESS.phoneDisplay}</a>
                </li>
                <li className="flex items-start gap-3">
                  <SparkIcon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-steam-400" />
                  <a href={`mailto:${BUSINESS.email}`} className="hover:text-steam-400">{BUSINESS.email}</a>
                </li>
              </ul>
              <div className="mt-6 border-t border-white/10 pt-5">
                <a href={BUSINESS.website} target="_blank" rel="noreferrer" className="text-xs text-ink-100/60 underline-offset-4 hover:text-steam-400 hover:underline">
                  Full price list &amp; more at carpet-valentine.uk ↗
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================= FOOTER ================= */
export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-950 py-8 text-ink-100/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center text-xs sm:flex-row sm:px-8 sm:text-left">
        <p>
          © {new Date().getFullYear()} {BUSINESS.name} · Carpet &amp; upholstery cleaning in London · {BUSINESS.phoneDisplay}
        </p>
        <p className="flex items-center gap-1.5">
          Made with <HeartIcon className="h-3 w-3 text-love-500" filled /> in London · Photography: Pexels (replace with own job photos)
        </p>
      </div>
    </footer>
  );
}
