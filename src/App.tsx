import { useEffect, useState } from "react";
import Hero from "./Hero";
import {
  BeforeAfterSection,
  FaqSection,
  FinalCtaSection,
  Footer,
  GuaranteeSection,
  PainsSection,
  PricesSection,
  ProofSection,
  StepsSection,
  WhySection,
} from "./Sections";
import { BUSINESS } from "./data";
import { PhoneIcon, SparkIcon, Wordmark } from "./ui";

const NAV = [
  { label: "Prices", href: "#prices" },
  { label: "Reviews", href: "#reviews" },
  { label: "Why us", href: "#why" },
  { label: "How it works", href: "#how" },
  { label: "FAQ", href: "#faq" },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setShowBar(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* ---------- Sticky header ---------- */}
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "border-b border-white/10 bg-ink-950/90 py-2.5 shadow-lift backdrop-blur-md" : "bg-transparent py-4"
        }`}
        aria-label="Main navigation"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Wordmark dark />
          <div className="hidden items-center gap-7 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-bold text-ink-100/80 transition-colors duration-200 hover:text-steam-400"
              >
                {n.label}
              </a>
            ))}
          </div>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="inline-flex items-center gap-2 rounded-lg bg-love-600 px-4 py-2.5 font-display text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-love-500 sm:px-5"
          >
            <PhoneIcon className="h-4 w-4" />
            <span className="hidden sm:inline">{BUSINESS.phoneDisplay}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </nav>

      <main>
        <Hero />
        <BeforeAfterSection />
        <PainsSection />
        <PricesSection />
        <ProofSection />
        <WhySection />
        <StepsSection />
        <GuaranteeSection />
        <FaqSection />
        <FinalCtaSection />
      </main>

      <Footer />

      {/* ---------- Sticky mobile conversion bar ---------- */}
      <div
        className={`fixed inset-x-0 bottom-0 z-50 border-t border-ink-100 bg-white/95 px-3 pt-2.5 backdrop-blur-md transition-transform duration-300 md:hidden ${
          showBar ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ paddingBottom: "calc(0.625rem + env(safe-area-inset-bottom))" }}
        aria-label="Quick contact"
      >
        <div className="flex gap-2.5">
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-love-600 py-3.5 font-display text-sm font-bold text-white shadow-soft transition-colors active:bg-love-700"
          >
            <PhoneIcon className="h-4.5 w-4.5" /> Call now
          </a>
          <a
            href="#quote"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-ink-950 py-3.5 font-display text-sm font-bold text-white shadow-soft transition-colors active:bg-ink-800"
          >
            <SparkIcon className="h-4 w-4 text-steam-400" /> Fixed quote
          </a>
        </div>
      </div>

      {/* spacer so sticky bar never covers footer content on mobile */}
      <div className="h-16 md:hidden" aria-hidden="true" />
    </div>
  );
}
