import { BUSINESS, PHOTOS, TRUST_FACTS } from "./data";
import QuoteForm from "./QuoteForm";
import { ArrowIcon, ClockIcon, HeartIcon, PhoneIcon, PinIcon, ShieldIcon, SparkIcon, TagIcon } from "./ui";

const trustIcons = [PinIcon, ClockIcon, TagIcon, ShieldIcon];

export default function Hero() {
  return (
    <header id="top" className="weave-dark relative overflow-hidden bg-ink-950 text-white">
      {/* ambient depth */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-steam-500/15 blur-[110px]" />
        <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-love-600/15 blur-[110px]" />
        {/* steam wisps */}
        <span className="steam-wisp absolute bottom-24 left-[12%] h-16 w-2 rounded-full bg-white/25 blur-md" style={{ animationDelay: "0s" }} />
        <span className="steam-wisp absolute bottom-16 left-[22%] h-20 w-2 rounded-full bg-white/20 blur-md" style={{ animationDelay: "1.4s" }} />
        <span className="steam-wisp absolute bottom-28 right-[30%] h-14 w-2 rounded-full bg-white/20 blur-md" style={{ animationDelay: "2.6s" }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pt-14 pb-16 sm:px-8 lg:pt-20 lg:pb-24">
        <div className="grid items-start gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          {/* ---- Left: message ---- */}
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-steam-400 uppercase backdrop-blur-sm">
              <HeartIcon className="h-3.5 w-3.5 text-love-500" filled />
              London-based · 7 days a week · Fixed prices
            </p>

            <h1 className="mt-6 font-display text-[2.6rem] leading-[0.98] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-[4.2rem]">
              Carpets cleaned like we <span className="text-love-500">love</span> them. Priced like we <span className="text-steam-400">mean</span> it.
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-100/90">
              Carpet &amp; upholstery cleaning across London with <strong className="font-bold text-white">fixed per-room prices published before you book</strong> —
              living rooms from £15. No surprise charges on the day. That's a promise you can read on our own website.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#quote"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-love-600 px-7 py-4 font-display text-base font-bold text-white shadow-lift transition-all duration-200 hover:-translate-y-0.5 hover:bg-love-500"
              >
                <SparkIcon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" />
                Get my fixed-price quote
              </a>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex items-center gap-2.5 rounded-xl border-2 border-white/20 bg-white/5 px-6 py-[14px] font-display text-base font-bold text-white backdrop-blur-sm transition-all duration-200 hover:border-steam-400 hover:bg-steam-500/10 hover:text-steam-400"
              >
                <PhoneIcon className="h-5 w-5" />
                {BUSINESS.phoneDisplay}
              </a>
            </div>

            {/* Verified trust row */}
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-7 sm:grid-cols-4">
              {TRUST_FACTS.map((t, i) => {
                const Icon = trustIcons[i];
                return (
                  <div key={t.label} className="group">
                    <dt className="flex items-center gap-2 text-sm font-bold text-white">
                      <Icon className="h-4 w-4 text-steam-400 transition-transform duration-300 group-hover:scale-125" />
                      {t.label}
                    </dt>
                    <dd className="mt-1 text-xs leading-snug text-ink-100/70">{t.note}</dd>
                  </div>
                );
              })}
            </dl>
          </div>

          {/* ---- Right: photo + quote form ---- */}
          <div className="relative">
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-lift">
                <img
                  src={PHOTOS.hero.src}
                  alt={PHOTOS.hero.alt}
                  fetchPriority="high"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/95 py-1.5 pr-4 pl-2 text-xs font-bold text-ink-900 shadow-soft">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-steam-600 text-white">
                    <SparkIcon className="h-3.5 w-3.5" />
                  </span>
                  Deep clean · stain treatment · groomed finish
                </div>
              </div>

              {/* floating verified-price chips */}
              <div className="float-soft absolute -top-4 -left-3 rounded-xl border border-ink-100 bg-white px-3.5 py-2 text-ink-900 shadow-lift sm:-left-6" style={{ ["--chip-rot" as string]: "-4deg" }}>
                <p className="text-[10px] font-bold tracking-widest text-ink-800/60 uppercase">Living room</p>
                <p className="font-display text-xl leading-none font-extrabold text-love-600">£15</p>
              </div>
              <div className="float-soft absolute -right-2 top-16 rounded-xl border border-ink-100 bg-white px-3.5 py-2 text-ink-900 shadow-lift sm:-right-4" style={{ ["--chip-rot" as string]: "3deg", animationDelay: "1.2s" }}>
                <p className="text-[10px] font-bold tracking-widest text-ink-800/60 uppercase">Double bedroom</p>
                <p className="font-display text-xl leading-none font-extrabold text-love-600">£45</p>
              </div>
              <div className="float-soft absolute -bottom-4 right-10 rounded-xl border border-ink-100 bg-white px-3.5 py-2 text-ink-900 shadow-lift" style={{ ["--chip-rot" as string]: "-2deg", animationDelay: "2.1s" }}>
                <p className="text-[10px] font-bold tracking-widest text-ink-800/60 uppercase">Armchair</p>
                <p className="font-display text-xl leading-none font-extrabold text-love-600">£15</p>
              </div>
            </div>

            {/* Quote form card */}
            <div id="quote" className="relative z-10 mt-8 scroll-mt-28 rounded-2xl bg-white p-6 text-ink-900 shadow-lift sm:p-7">
              <div className="mb-5 flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-extrabold tracking-tight">Get a fixed-price quote</h2>
                  <p className="mt-1 text-sm text-ink-800/70">Free · no obligation · we ring you back</p>
                </div>
                <span className="hidden shrink-0 rounded-full bg-steam-100 px-3 py-1 text-[11px] font-bold tracking-wide text-steam-600 uppercase sm:block">
                  60 seconds
                </span>
              </div>
              <QuoteForm />
            </div>
          </div>
        </div>
      </div>

      {/* borough marquee strip */}
      <BoroughMarquee />
    </header>
  );
}

import { BOROUGHS } from "./data";

function BoroughMarquee() {
  const items = [...BOROUGHS, ...BOROUGHS];
  return (
    <div className="relative border-t border-white/10 bg-steam-600 py-3" aria-label="Areas of London served (illustrative — confirm coverage)">
      <div className="marquee-track flex w-max items-center gap-6 whitespace-nowrap">
        {items.map((b, i) => (
          <span key={`${b}-${i}`} className="flex items-center gap-6 font-display text-sm font-bold tracking-[0.14em] text-white uppercase">
            {b}
            <HeartIcon className="h-3 w-3 text-white/60" filled />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-steam-600 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-steam-600 to-transparent" />
    </div>
  );
}

export { ArrowIcon };
