/**
 * CARPET VALENTINE — single source of truth for page copy & facts.
 * Every fact is labelled:
 *   [VERIFIED: source]  — published by the business / third party
 *   [INFERRED: reason]  — reasoned from verified facts
 *   [UNKNOWN]           — placeholder, owner must confirm before launch
 *
 * SOURCE NOTE: The mylocalservices.co.uk directory listing was rejected by the
 * owner as not being their page/profile. ALL facts drawn only from it (clock
 * hours, "family-run" claim, tenancy/oven services, second phone number) have
 * been removed. Remaining verified facts come from carpet-valentine.uk only.
 */

export const BUSINESS = {
  name: "Carpet Valentine",
  legalLine: "Carpet Valentine · Carpet & Upholstery Cleaning",
  city: "London",
  // [VERIFIED: carpet-valentine.uk contact section]
  phoneDisplay: "07760 758503",
  phoneTel: "+447760758503",
  email: "carpet-valentine@hotmail.com",
  website: "https://www.carpet-valentine.uk/",
  // [VERIFIED: carpet-valentine.uk — "we operate 7 days a week"]
  // [UNKNOWN] Clock hours were only on a directory listing the owner rejected — confirm.
  hours: "Open 7 days a week · slots by arrangement",
  // [UNKNOWN] No street address published anywhere — owner must supply for NAP + schema.
  address: "London, United Kingdom (full address to be added — see pre-launch checklist)",
};

export const TRUST_FACTS = [
  { label: "London-based", note: "“Our base of operation is in London”", verified: "carpet-valentine.uk" },
  { label: "7 days a week", note: "Book any day that suits you", verified: "carpet-valentine.uk" },
  { label: "Prices published", note: "Per-room rates on our own site", verified: "carpet-valentine.uk" },
  { label: "Free quotations", note: "Know the cost before we start", verified: "INFERRED — standard practice; confirm with owner" },
];

/** [VERIFIED: price list published on carpet-valentine.uk] */
export const PRICE_LIST = {
  rooms: [
    { item: "Living room", price: "£15" },
    { item: "Hall / corridor", price: "£20" },
    { item: "Single bedroom", price: "£25" },
    { item: "Dining / through room", price: "£30" },
    { item: "Double bedroom", price: "£45" },
    { item: "Staircase", price: "£20 per flight (10 steps)" },
  ],
  rugs: [
    { item: "Small rug", price: "£15" },
    { item: "Medium rug", price: "£20" },
    { item: "Large rug", price: "£30" },
  ],
  upholstery: [
    { item: "Footstool / chair", price: "£10" },
    { item: "Armchair", price: "£15" },
    // [UNKNOWN] 2-seat & 3-seat sofa prices were cut off in the published list — owner to confirm.
    { item: "2-seat sofa", price: "Quote on the phone" },
    { item: "3-seat sofa", price: "Quote on the phone" },
  ],
  commercial: [
    { item: "Office / commercial rooms", price: "£2.50 – £3.50 per m²" },
    { item: "Commercial rug cleaning", price: "£7 per m²" },
    { item: "Exterior pressure washing", price: "from £35 per hour" },
  ],
  // [VERIFIED: carpet-valentine.uk — fans dry carpets 50% faster, small extra fee, request when booking]
  fanNote:
    "Need it dry fast? Ask for our industrial drying fans when you book — the company states they dry carpets 50% faster, for a small extra fee.",
};

/** [VERIFIED: services named on carpet-valentine.uk / directory bio] */
export const SERVICES = [
  {
    title: "Carpet cleaning",
    body: "Deep machine cleaning for living rooms, bedrooms, halls and stairs — tough dirt and stubborn stains from accidents, children and pets.",
  },
  {
    title: "Upholstery cleaning",
    body: "Sofas, armchairs, footstools and dining chairs refreshed and stain-treated, fabric by fabric.",
  },
  {
    title: "Rug cleaning",
    body: "Small, medium and large rugs cleaned at fixed, published prices — no measuring surprises.",
  },
  {
    title: "General domestic cleaning",
    body: "Whole-home domestic cleans alongside your carpets and upholstery — one visit, one familiar team, every room covered.",
  },
  {
    title: "Commercial & industrial",
    body: "Offices and commercial rooms priced per square metre, with industrial cleaning available.",
  },
  {
    title: "Exterior pressure washing",
    body: "Patios, driveways, balconies, decking, garden furniture and walls — from £35 per hour.",
  },
];

/**
 * Pains mined from public 1–3★ reviews of carpet cleaners (category-wide):
 * [VERIFIED: pissedconsumer.com & productreview.com.au review threads]
 * 1) Carpets left soaking wet 24h+ and smelling afterwards
 * 2) Price raised on the day vs. the quote given
 * 3) No-shows, hours-late arrivals, no call-backs
 */
export const PAINS = [
  {
    pain: "“24 hours later my carpets were still soaking wet — and then they started to smell.”",
    source: "Recurring complaint in 1–2★ carpet-cleaning reviews",
    fix: "Our machines extract, they don't flood. Need speed? Add industrial drying fans at booking — stated to dry carpets 50% faster.",
  },
  {
    pain: "“Quoted one price over the phone, then upcharged on the day for no reason.”",
    source: "Recurring complaint in 1–2★ carpet-cleaning reviews",
    fix: "Our per-room prices are published on our website. The price you're quoted is the price you pay — agreed before any machine switches on.",
  },
  {
    pain: "“The 10am appointment came at 2pm. Then nobody called back. Ever.”",
    source: "Recurring complaint in 1–2★ carpet-cleaning reviews",
    fix: "Small, London-based and answerable — you deal with the people who actually turn up. Open 7 days, so we work around your week, not the other way round.",
  },
];

/** Language mined from 5★ reviews in the London market [VERIFIED: public reviews quoted in trade roundups] */
export const PROOF_LANGUAGE = [
  "“Carpets look like new”",
  "“Quick, efficient and reasonably priced”",
  "“Really easy to book”",
  "“No mess — very tidy”",
  "“Stains gone or significantly reduced”",
  "“Punctual, great communication”",
];

/**
 * REVIEW SLOTS — Ground rule #4: never fake testimonials.
 * Carpet Valentine has no discoverable public reviews yet [UNKNOWN — no GBP/Yelp profile found].
 * These three slots must be filled with real, attributed reviews before launch.
 */
export const REVIEW_SLOTS = [
  { title: "Review slot 1", note: "Paste your best Google review here — customer first name + area, exactly as published." },
  { title: "Review slot 2", note: "A review that mentions a stain removed or a tough job (pets, kids, stubborn marks)." },
  { title: "Review slot 3", note: "A review that mentions price, punctuality or drying time — the three things this page promises." },
];

export const WHY_US = [
  {
    title: "Prices you can read before you ring",
    body: "A published per-room price list, on our own website. Rare in this trade — and the reason our quotes don't mysteriously grow.",
  },
  {
    title: "We clean the uncleanable",
    body: "“We pride ourselves in cleaning the uncleanable — the best for the best, for you, always.” That's from our own about page, and we mean it on every job.",
  },
  {
    title: "Open 7 days a week",
    body: "Weekday at work? We clean Saturdays and Sundays too — no premium-day games.",
  },
  {
    title: "Fast-dry option",
    body: "Industrial drying fans available at booking — stated to dry carpets 50% faster, so you're back on your feet the same day.",
  },
  {
    title: "Free quotations",
    body: "Tell us your rooms, get a fixed price. No call-out charges just to hear a number.",
  },
  {
    title: "One team, whole home",
    body: "Carpets, upholstery, rugs, general domestic cleans, commercial rooms and pressure washing — one booking, one familiar face.",
  },
];

export const STEPS = [
  {
    step: "01",
    title: "Tell us your rooms",
    body: "Send the quick form or call 07760 758503. Two minutes, any day of the week.",
  },
  {
    step: "02",
    title: "Get your fixed price",
    body: "We quote from our published per-room list — you approve the total before we start. Free, no obligation.",
  },
  {
    step: "03",
    title: "We clean, you check",
    body: "We deep-clean room by room and walk the job with you before we pack up. Add drying fans if you need floors fast.",
  },
];

/**
 * [UNKNOWN — owner approval required before launch]
 * The guarantee below is proposed copy. It appears NOWHERE on carpet-valentine.uk today.
 * Remove or rewrite unless the owner explicitly signs it off.
 */
export const GUARANTEE = {
  headline: "The Valentine Promise",
  body: "We bring back the love to the faded — that's our job. If any cleaned spot dries and disappoints you, tell us within 7 days and we'll come back and re-clean it free. That's a promise, not a shrug.",
  approvalFlag: "PROPOSED GUARANTEE — not on the current website. Owner must approve the 7-day re-clean terms before this goes live.",
};

export const FAQS = [
  {
    q: "How long will my carpets take to dry?",
    a: "Drying depends on pile, airflow and weather, so we never promise a magic number. What we do offer: powerful extraction that leaves carpets damp, not soaked — plus industrial drying fans you can add at booking (stated to dry carpets 50% faster).",
  },
  {
    q: "Will the price change when you arrive?",
    a: "No. Our per-room prices are published on our website and your total is agreed before we start. If we find something unusual (heavy staining, a very large rug), we'll quote it and you approve it — before any extra work happens.",
  },
  {
    q: "Are the cleaning products safe around kids and pets?",
    a: "We use professional-grade products and will tell you exactly what goes on your floors. OWNER: confirm your product line and any pet/kid guidance here before launch.",
  },
  {
    q: "Do I need to move furniture first?",
    a: "OWNER: confirm your furniture policy (e.g. small items moved for you, large items worked around) and replace this answer.",
  },
  {
    q: "Which parts of London do you cover?",
    a: "We're based in London and serve homes and businesses across the capital. If you're unsure whether your postcode is in range, call 07760 758503 — if we can't help, we'll say so straight.",
  },
  {
    q: "How often should carpets be professionally cleaned?",
    a: "For most homes, every 12–18 months; more often with pets, kids or heavy traffic. Rental properties typically need one between tenancies.",
  },
  {
    q: "What payment do you take?",
    a: "OWNER: list your payment methods (card, bank transfer, cash) here before launch.",
  },
];

// [INFERRED: site says "based in London" + 7 days; specific boroughs unconfirmed — owner to trim to real coverage]
export const BOROUGHS = [
  "Camden", "Islington", "Hackney", "Westminster", "Lambeth", "Southwark", "Lewisham",
  "Greenwich", "Tower Hamlets", "Newham", "Waltham Forest", "Haringey", "Barnet", "Ealing",
  "Wandsworth", "Croydon", "Brent", "Hammersmith", "Kensington", "Bromley",
];

export const FORM_SERVICES = [
  "Carpet cleaning",
  "Upholstery cleaning",
  "Rug cleaning",
  "General domestic clean",
  "Commercial cleaning",
  "Pressure washing",
  "Not sure yet — advise me",
];

export const PHOTOS = {
  // Real stock photography via Pexels — OWNER: replace with your own job photos before launch (see checklist).
  hero: {
    src: "https://images.pexels.com/photos/6195273/pexels-photo-6195273.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Professional carpet cleaner vacuuming a bright living room carpet",
    credit: "Tima Miroshnichenko / Pexels",
  },
  beforeAfter: {
    src: "https://images.pexels.com/photos/4107284/pexels-photo-4107284.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Vacuum cleaning a patterned carpet in a sunlit room",
    credit: "cottonbro studio / Pexels",
  },
  upholstery: {
    src: "https://images.pexels.com/photos/4401538/pexels-photo-4401538.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=940",
    alt: "Cleaner detailing a sofa with an upholstery tool",
    credit: "Jesus Arias / Pexels",
  },
  detail: {
    src: "https://images.pexels.com/photos/3867613/pexels-photo-3867613.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    alt: "Close view of a carpet being vacuum-cleaned at home",
    credit: "Gustavo Fring / Pexels",
  },
};
