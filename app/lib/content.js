export const COMPANY = {
  name: "Carolux Insulation LLC",
  // Header wordmark (owner-approved 2026-12-14, option A: INSULATION stacked under CAROLUX).
  wordmark: "Carolux",
  wordmarkSub: "Insulation",
  phone: "(704) 228-2729",
  phoneHref: "tel:7042282729",
  email: "team@caroluxinsulation.com",
  emailHref: "mailto:team@caroluxinsulation.com",
  // Online self-book lane → the SAME cal.com event the AI receptionist (Caroline) books into
  // → Juan's Google Calendar. "Free In-Home Estimate", 60 min, in-person at the customer's address.
  bookingUrl: "https://cal.com/carolux-xzktck/free-in-home-estimate",
  // SMS: the texting number IS the main line (correct). The "Text Us" button stays
  // HIDDEN until the business's SMS compliance registration (A2P/10DLC) is approved.
  // When approved, set smsEnabled: true — that's the only change needed to reveal it.
  smsPhone: "(704) 228-2729",
  smsHref: "sms:7042282729",
  smsEnabled: false,
  instagram: "https://instagram.com/caroluxinsulation",
  // Social profiles (all confirmed 2026-06-11). SEO note: app/lib/schema.js `sameAs`
  // should list these same four profiles (coordinate with the SEO lane).
  facebook: "https://www.facebook.com/caroluxinsulation",
  // Canonical Google Business Profile URL, taken from the LIVE listing 2026-09-29.
  // The old https://g.page/caroluxinsulation was a vanity short-link that was NEVER
  // created: it redirected to a generic Google search, so the footer button and the
  // schema `sameAs` both pointed at a dead URL. The CID form is derived from the place
  // id in the live Maps URL (hex 0xd1e5500193eaaa6) and is verified to resolve.
  googleBusiness: "https://www.google.com/maps?cid=945286430706281126",
  nextdoor: "https://nextdoor.com/page/carolux-insulation-gastonia-nc/",
  // Yelp: footer icon link ONLY (owner-approved 2026-12-14, spec from the seo lane).
  // Official Yelp favicon, unaltered (yelp.com/brand: "Use the Yelp 'favicon' as a
  // footer..."). NEVER pair it with review wording: Yelp bans asking for reviews.
  yelp: "https://www.yelp.com/biz/carolux-insulation-gastonia-3",
  yelpLabel: "Carolux Insulation on Yelp",
  serviceArea: "Charlotte & Gastonia, NC",
  owners: "Tony Kermis and Juan Gonzalez",
  year: "2026",
};

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Carolux", href: "#why-us" },
  { label: "Packages", href: "#packages" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  eyebrow: "Cold Floors? Drafty Rooms? Hot Upstairs?", // owner 2026-12-28: year-round; winter cold-floor calls lead
  // The page's single <h1> (SEO lane handoff 2026-12-31): says what we do and where.
  // The big "Owner-run." lines below look the same but render as a div.
  h1: "Attic & Crawl Space Insulation in Charlotte, NC",
  headline: ["Owner-run.", "Owner-checked.", "Every job."],
  subheading:
    "An owner, or a directly supervised team member, on every job. Tony's a former NC home inspector; Juan runs the schedule and the follow-through.",
  primaryCta: "Book Your Free In-Home Estimate",
  // Hero image alt text (SEO lane handoff 2026-12-24, item 9). Illustrative house, not a
  // Carolux job, so no town is named.
  houseAlt: "Two-story home with a front porch on a wooded lot",
  thermalAlt: "Thermal camera view of the same home, with heat showing through the roof and windows",
  secondaryCta: "Call (704) 228-2729",
  secondaryPre:  "Your attic could be",
  secondaryMain: "Quietly Costing You",
  secondaryPost: "money. Every single month.",
};

export const TRUST_BADGES = [
  "An owner, or a directly supervised team member, on every job",
  "Air sealing on every full install",
  "Fully insured",
  "5-Year workmanship guarantee",
];

// One dominant figure, two supporting facts. Index 0 is the hero stat (the
// homeowner's bill); 1 and 2 are demoted context. The four-up "stat strip" was
// retired — a single message per section, not four co-equal numbers.
export const STATS = [
  {
    // HERO — the number tied to the visitor's energy bill.
    prefix: "",
    qualifier: "up to",
    countTo: 15,
    suffix: "%",
    label: "lower heating & cooling costs",
    source: "EPA ENERGY STAR",
  },
  {
    // Supporting — the hidden-problem hook.
    prefix: "",
    countTo: 90,
    suffix: "%+",
    label: "of U.S. homes are under-insulated",
  },
  {
    // Supporting — the technical benchmark (Tony's inspector edge).
    prefix: "R-",
    countTo: 49,
    suffix: "",
    label: "recommended attic level for North Carolina",
  },
];

// ─── 16 CFR 460.19(a) REASONABLE BASIS — the documented substantiation. READ BEFORE EDITING ANY % ───
// The Rule needs TWO separate things and they are easy to confuse:
//   (a) a documented REASONABLE BASIS for any claim that insulation cuts fuel bills or fuel use,
//       retained for three years per (f)  → this block
//   (b) the verbatim R-value DISCLOSURE wherever such a claim appears → FTC_SAVINGS_DISCLAIMER below
// The (g) exemption covers only TV, radio and space-constrained ads, and only from (b). It does NOT
// rescue a web page and it NEVER waives (a).
//
// ⚠️ VERIFIED LIVE 2026-09-30 by site-dev, after a cross-lane report that the source was dead and the
// figures should be dropped. THE SOURCE IS NOT DEAD — IT MOVED. Do not drop these figures on the
// strength of a 404 against the old path:
//     DEAD : energystar.gov/campaign/seal_insulate/methodology   → 404
//     LIVE : https://www.energystar.gov/saveathome/seal_insulate/methodology → 200
//
// The live page substantiates BOTH figures in one sentence, verbatim:
//     "homeowners can save an average of 15% on heating and cooling costs (or an average of 11% on
//      total energy costs) ... by air sealing their homes and adding insulation in attics, floors
//      over crawl spaces, and accessible basement rim joists"
// ENERGY STAR's stated method: energy modelling of cost-effective improvements to "typical" existing
// US homes (Beacon Residential), corroborated by contractor field experience; typical-home
// assumptions from RECS, housing stock 1970-1989.
//
// So 15% and 11% are NOT competing or drifting figures — they are the SAME finding on two different
// denominators (heating+cooling vs total bill), which is exactly how the site states it. And the
// cited scope (attics, floors over crawl spaces, rim joists) is an exact match for the work Carolux
// actually performs, which is a stronger substantiation position than a generic citation.
export const ENERGY_STAR_SAVINGS_SOURCE =
  "https://www.energystar.gov/saveathome/seal_insulate/methodology";

// WI-059: FTC R-Value Rule (16 CFR 460.19) — REQUIRED verbatim disclaimer wherever the site makes a
// quantified energy-savings claim (the "up to 15%" / "~11%" ENERGY STAR figures). Do NOT paraphrase.
// Single-sourced so every savings claim carries the identical text. Carolux must also keep an R-value
// fact sheet available (today /cost-guide carries the R-value facts; a dedicated fact sheet is an
// owner/content follow-up). Spec: carolux-legal/NC-CONSULT-ANSWERS.md #12.
export const FTC_SAVINGS_DISCLAIMER =
  "Savings vary. Find out why in the seller's fact sheet on R-values. Higher R-values mean greater insulating power.";

// Shown beneath the stat numbers. Keeps the brand promise that every figure is
// an average, never a guarantee (legal + honesty rule) + the FTC 460.19 disclaimer (WI-059).
export const STATS_CAVEAT =
  "EPA/DOE averages, not a guarantee. " + FTC_SAVINGS_DISCLAIMER;

export const SERVICES_HEADING = "Blown-in attic, crawl space and batt insulation"; // SEO handoff 2026-12-31

export const SERVICES = [
  {
    number: "01",
    title: "Blown-In Attic Insulation",
    description:
      "We install fiberglass or cellulose blown-in insulation in your attic, filling every gap and cavity to reach the R-49 level recommended by the Department of Energy for North Carolina. On every full install, before we blow a single bag, we seal the air leaks (around light fixtures, plumbing penetrations, and top plates) because insulation without air sealing is money left on the table. Proper air sealing and insulation can save up to ~15% on heating and cooling (EPA ENERGY STAR), though every home is different.",
    cta: "Get a Free Attic Assessment",
    learnMore: "/services/attic-insulation",
    learnMoreLabel: "Learn more about attic insulation",
  },
  {
    number: "02",
    title: "Crawl Space & Vapor Barrier",
    description:
      "A wet or open crawl space drives up your energy bills, causes wood rot, and pulls humid air into your living space. We lay a heavy-duty, professional-grade vapor barrier across the crawl space floor to block ground moisture from rising into the structure, and fit fiberglass batt between the floor joists to hold conditioned air where it belongs. Every job includes a full inspection, drainage assessment, and attention to building code. No shortcuts, no surprises.",
    cta: "Get a Free Crawl Space Quote",
    learnMore: "/services/crawl-space-insulation",
    learnMoreLabel: "Learn more about crawl space insulation",
  },
  {
    number: "03",
    title: "Fiberglass Batt Insulation",
    description:
      "Hand-fitted fiberglass batt set snug between your crawl space floor joists — no gaps, no slumping, no air slipping through. It steadies the floors above, softens sound between levels, and keeps conditioned air where it belongs. Every piece is cut to fit its bay.",
    cta: "Get a Batt Quote",
    learnMore: "/services/crawl-space-insulation",
    learnMoreLabel: "See crawl space insulation details",
  },
];

// Canonical {slug, name} list for the dedicated service pages — single source for
// internal links (footer Services column, any future nav/mesh). Mirrors the
// CITY_LINKS pattern in cities.js so a link can never point at a page that
// doesn't exist.
export const SERVICE_LINKS = [
  { slug: "/services/attic-insulation", name: "Attic Insulation" },
  { slug: "/services/crawl-space-insulation", name: "Crawl Space Insulation" },
  { slug: "/services/air-sealing", name: "Air Sealing" },
  { slug: "/services/blown-in-insulation", name: "Blown-In Insulation" },
  { slug: "/services/cellulose-insulation", name: "Cellulose Insulation" },
];

// /services hub copy, keyed by SERVICE_LINKS slug. Every SERVICE_LINKS entry MUST have
// a row here, or the hub throws at build time (that is deliberate: a service page
// can't ship without its hub entry).
export const SERVICE_HUB = {
  intro:
    "Five ways we can help, with an owner, or a directly supervised team member, on every job. Tony is a former North Carolina home inspector, so every job starts with reading the house instead of guessing from the driveway. Fully insured, with a 5-year workmanship guarantee on the work we do.",
  copy: {
    "/services/attic-insulation": {
      num: "01",
      blurb:
        "Blown-in fiberglass or cellulose installed to R-49, the level the U.S. Department of Energy recommends for North Carolina. Air sealing goes in first on every full install, at no extra charge.",
      forYou: "Hot upstairs, high summer bills, or insulation you can see the joists through.",
    },
    "/services/crawl-space-insulation": {
      num: "02",
      blurb:
        "A heavy-duty ground vapor barrier across the crawl space floor to block soil moisture, plus fiberglass batt fitted between the floor joists. Every visit includes a moisture and drainage inspection.",
      forYou: "Cold floors, musty air, or a bare-dirt crawl space under the house.",
    },
    "/services/air-sealing": {
      num: "03",
      blurb:
        "Sealing the air bypasses insulation can't stop: around recessed lights, the attic hatch, top plates, and penetrations. Included with every full insulation install, at no extra charge.",
      forYou: "Drafts, uneven room temperatures, and insulation that never seemed to work.",
    },
    "/services/blown-in-insulation": {
      num: "04",
      blurb:
        "Loose-fill fiberglass or cellulose blown across the attic floor, either on top of what is already there or after the old material comes out. Installed to the bag count and depth on the manufacturer's chart.",
      forYou: "Thin or uneven attic insulation, or old material that has flattened over the years.",
    },
    "/services/cellulose-insulation": {
      num: "05",
      blurb:
        "Loose-fill cellulose blown onto the attic floor of an occupied home, over existing insulation or after removal. Same R-49 target and the same air sealing on a full install as fiberglass.",
      forYou: "Homeowners who prefer cellulose, or attics that already have cellulose in them.",
    },
  },
};

export const WHY_US = [
  {
    roman: "I",
    title: "Owner-Operated",
    description:
      "An owner, or a directly supervised team member, is on every job. You get the owners' cell numbers, and they pick up the phone.",
  },
  {
    roman: "II",
    title: "Air Sealing, Not Upsold",
    description:
      "We include air sealing on every full installation, at no extra charge. Many contractors skip it or charge extra. It's the highest-impact step in the job, and the one that separates a real upgrade from a temporary fix.",
  },
  {
    roman: "III",
    // WI-035: "Workmanship Guarantee" (not a broad performance guarantee) per NC consult #14/#24.
    title: "5-Year Workmanship Guarantee",
    description:
      "We stand behind our workmanship. If something we installed isn't done right within five years, we come back and make it right. No questions, no hassle. This covers our work, not pre-existing conditions in your home.",
  },
  {
    roman: "IV",
    title: "Inspector-Grade Diagnosis",
    description:
      "Before Carolux, co-owner Tony spent years as a North Carolina home inspector. He reads the whole house — moisture, airflow, and where your money is actually escaping — before we recommend a thing.",
  },
];

export const PACKAGES = [
  {
    name: "Attic Insulation",
    tagline: "The foundation of home comfort",
    features: [
      "Blown-in fiberglass or cellulose",
      "Pre-job air leak sealing included",
      "R-49 DOE target for NC",
      "Post-install performance check",
      "5-year workmanship guarantee",
    ],
    cta: "Get an Attic Quote",
    featured: false,
  },
  {
    name: "Whole Home Bundle",
    tagline: "Maximum savings, one visit",
    features: [
      "Complete attic insulation + air seal",
      "Crawl space vapor barrier + batt",
      "Priority scheduling",
      "An owner, or a directly supervised team member, on every job",
      "5-year workmanship guarantee",
    ],
    cta: "Get a Bundle Quote",
    featured: true,
  },
  {
    name: "Crawl Space",
    tagline: "Stop moisture before it starts",
    features: [
      "Heavy-duty vapor barrier",
      "Fiberglass batt between floor joists",
      "Full moisture & drainage inspection",
      "Code-compliant installation",
      "5-year workmanship guarantee",
    ],
    cta: "Get a Crawl Space Quote",
    featured: false,
  },
];

// ─── REAL CUSTOMER REVIEWS — verbatim from the Google Business Profile ───────────────
// WENT LIVE 2026-10-11 (owner instruction). These replaced the WI-003 placeholders, and
// the section no longer says "reviews coming soon", which had become false.
//
// ⚠️ EVERY WORD IS VERBATIM, transcribed from the live profile. The typos are the
// customers' own and are KEPT DELIBERATELY: 16 CFR 465 and the FTC Endorsement Guides
// turn on an endorsement being the endorser's honest words, and "tidying" a review is
// exactly the edit that creates exposure. Do NOT fix "the remover", "safe some money",
// "haven't", or remove the emoji. Whitespace normalisation only.
//
// ATTRIBUTION = first name + last initial, deliberately, after a research pass:
//   · NO law prescribes a format — not the FTC, not North Carolina.
//   · NC has no right-of-publicity statute but DOES have a common-law appropriation tort
//     (Flake v. Greensboro News Co.; Hall v. Post): name used for commercial benefit
//     WITHOUT consent. A customer's own words about us is the weakest possible form of
//     that claim, but consent is a fact question and no NC case covers reviews. First
//     name + last initial shrinks that surface to near nothing.
//   · Credibility is NOT lost, because credibility does not come from the name — it comes
//     from being CHECKABLE. The Google profile is linked under the grid, where the full
//     names live. We borrow Google's verification instead of republishing identities.
//   · It is also the verified industry norm (Thumbtack displays exactly this shape).
//   TO USE FULL NAMES: ask the customers first. Consent removes the only real legal
//   question. Do not upgrade the names without it.
//
// 🔴 DO NOT ADD Review OR AggregateRating SCHEMA. This REPLACES the old note here that
// said to add it — that instruction was wrong, and genuineness was never the issue.
// Google: "If the entity that's being reviewed controls the reviews about itself, their
// pages that use LocalBusiness or any other type of Organization structured data are
// ineligible for star review feature" — and that explicitly covers embedded third-party
// widgets too. It earns zero stars and reads as markup spam. The stars belong on the
// Business Profile, which already shows 5.0. This page shows the words and links out.
//
// 🔴 NO hardcoded review COUNT or AVERAGE anywhere in the copy. A number here goes stale
// silently the moment a review lands. The link carries the live truth instead.
//
// ⚠️ INCOMPLETE BY ONE: a 4th genuine review (Bradford V.) exists on the profile but sits
// behind Google's "More reviews" pagination and could not be transcribed reliably from
// the browser. Add it from the GBP dashboard, same shape, verbatim. Omitting a POSITIVE
// review is not an FTC problem — the suppression rules target hiding NEGATIVES — it is
// just incomplete. Showing every review that exists is the strongest posture available.
export const REVIEWS_LIVE = true;

export const REVIEWS = [
  {
    name: "Bradford V.",
    source: "Google review",
    rating: 5,
    text:
      "Carolux Insulation did an excellent job!  Both Tony and Juan were professional, communicative, timely, and neat. They identified insulation problems, came up with creative and cost effective solutions, showed up on time and completed the job ad proposed. Highly recommend.",
  },
  {
    name: "Ben S.",
    source: "Google review",
    rating: 5,
    text:
      "You will make an excellent choice if you have Carolux provide insulation services for your home. Juan and Tony are reputable, knowledgeable, punctual, thorough and work efficiently with great integrity. I am beyond pleased with every step of the job, from bid to completion. Thank you guys!",
  },
  {
    name: "Yuliani S.",
    source: "Google review",
    rating: 5,
    text:
      "We had a great experience with Carolux Insulation. From start to finish, the team was professional, knowledgeable, friendly, and dedicated to providing excellent service.The quality of their workmanship speaks for itself, it’s clear that this team goes above and beyond to make sure every job is done right. Their prices are very reasonable, excellent service with all our questions and requirements, affordable prices, and amazing results. Thanks again!!!",
  },
  {
    name: "Chase R.",
    source: "Google review",
    rating: 5,
    text:
      "They’re amazing! Pros & very knowledgeable they cleaned up everything before they left! Top notch customer service! Thanks guys !",
  },
  {
    name: "Linda M.",
    source: "Google review",
    rating: 5,
    text:
      "I got a free estimate to see if I could get new insulation in our attic, and the price was better than other places I tried. Juan and Tony were helpful, answered all our questions and guided us through the whole process. I’m sure I’m going to safe some money this summer 💸 the room next to the attic feels Way cooler. Good customer service, fast, efficient and good pricing.",
  },
  {
    name: "Marely D.",
    source: "Google review",
    rating: 5,
    text:
      "Carolux was great! They showed up on time and gave me a quote the same day. I live in an older home (1970s) the remover all of the old insulation and air sealed the attic and installed upgraded insulation. Time will tell but I have noticed my air conditioning haven’t been running as much since the new installation.",
  },
];

export const PROCESS = {
  eyebrow: "How We Work",
  title: "Four steps. No surprises.",
  steps: [
    {
      step: "01",
      title: "Assessment",
      description:
        "We measure your existing R-values and inspect the attic and crawl space ourselves. The plan starts with what's actually up there, not a guess from the driveway.",
    },
    {
      step: "02",
      title: "Recommendations",
      description:
        "You get a clear, written scope the same day — what we'll do, why it matters, and the exact price you'll pay. No pressure, no upsell.",
    },
    {
      step: "03",
      title: "Installation",
      description:
        "Tony and Juan do the work. We air seal first where it counts, then insulate to the R-49 level the Department of Energy recommends for North Carolina.",
    },
    {
      step: "04",
      title: "Clean-Up & Walkthrough",
      description:
        "We leave the space cleaner than we found it and walk the finished job with you, so you see exactly what changed and why it will hold up.",
    },
  ],
};

export const OWNERS = {
  eyebrow: "Owner-Operated",
  title: "The two people behind the work",
  intro:
    "Hire Carolux and you get an owner-run company, not a rotating crew you have never met. An owner, or a directly supervised team member, is on every job, and an owner is the one who picks up when you call.",
  people: [
    {
      name: "Tony Kermis",
      role: "Co-Owner · Former NC Home Inspector",
      photo: "/images/tony-profile-1.webp",
      bio: "A former North Carolina home inspector, Tony reads a house the way few insulation crews can. He knows where the heat is escaping before the first bag goes in.",
    },
    {
      name: "Juan Gonzalez",
      role: "Co-Owner · Operations & Customer Care",
      photo: "/images/juan-profile-1.webp",
      bio: "Juan runs the schedule, the follow-through, and the part many contractors drop: keeping you in the loop from the first call to the final walkthrough.",
    },
  ],
};

// Savings estimator. Cited benchmark (WI-056) = EPA ENERGY STAR for combined air sealing +
// insulation: an average of 15% on heating and cooling, ~11% of the total energy bill
// (Claim A, verbatim — carolux-legal/SAVINGS-METHODOLOGY.md §3A). The calculator below
// intentionally shows a CONSERVATIVE personalized range (rates < 11%, keyed to the home's
// insulation state) that sits under that benchmark — defensible, never overstated.
// Email capture POSTs to /api/lead (Resend). Status copy lives in `email*` below.
export const ESTIMATOR = {
  eyebrow: "The Real Cost of an Open Attic",
  title: "Your attic costs you three ways. Only one shows up on your bill.",
  intro:
    "Most Charlotte homes leak conditioned air through the attic all year. You feel it three ways — an AC that works harder, moisture where you don't want it, and a higher bill every month. Enter your average monthly bill and we'll put a number on the one we can measure.",
  billLabel: "Your average monthly energy bill",
  billHint: "Electric, gas, or combined — whatever you pay each month.",
  insulationLabel: "Your attic insulation right now",
  insulationHint: "Most homes here were last insulated 10–20 years ago — it's worth checking.",
  insulationOptions: [
    { key: "under", label: "Under-insulated" },
    { key: "unsure", label: "Not sure" },
    { key: "good", label: "Well-insulated" },
  ],
  resultLabel: "Estimated annual savings",
  tenYearLabel: "Roughly this much back over 10 years",
  cta: "Book Your Free In-Home Estimate",
  // WI-002: honest copy. The form notifies the owners (team@); it does NOT send the
  // homeowner an automated email. (Option B = build an outbound homeowner email — still open.)
  emailPrompt:
    "Want us to follow up? Leave your email and an owner will reach out, usually within a few hours, to set up your free in-home assessment.",
  emailPlaceholder: "you@email.com",
  emailCta: "Send my estimate",
  emailSending: "Sending",
  emailDone: "Got it. We'll be in touch.",
  emailDoneSub: "An owner will reach out within a few hours to set up your free assessment, usually by phone or email.",
  emailRetry: "Try again",
  // NC-honest rates [low, high] applied to the TOTAL annual bill (ENERGY STAR CZ3 methodology).
  rates: { under: [0.06, 0.08], unsure: [0.05, 0.07], good: [0.02, 0.04] },
  billMin: 50,
  billMax: 600,
  source:
    "Air sealing and attic insulation can reduce heating and cooling costs by an average of 15%, or about 11% of your total energy bill, based on EPA ENERGY STAR data for combined air sealing and insulation improvements. Results vary by home, climate zone, and existing insulation level. The figure above is a conservative estimate based on the bill you entered. " +
    FTC_SAVINGS_DISCLAIMER,
};

// The "three ways" module — sourced, reusable across Estimator, Stats, Services,
// /cost-guide, and city pages. Keep the source attributions; they earn the claims.
export const THREE_WAYS = [
  {
    label: "Your AC works harder",
    body:
      "Every degree that escapes through the attic, your system has to make again — so it runs longer and wears out sooner. Ducts in a hot attic can lose over 20% of the cooled air before it ever reaches the room.",
    source: "U.S. Department of Energy · ENERGY STAR",
  },
  {
    label: "Moisture moves in",
    body:
      "In our humid summers, an unsealed attic or crawl space can develop moisture problems and biological growth within weeks — damaging wood and quietly ruining the insulation you already have.",
    source: "U.S. EPA",
  },
  {
    label: "You pay for it monthly",
    body:
      "The cooled air you're paying for leaks out the top of the house. That's the one below — the part we can estimate.",
    source: "",
  },
];

// Contact / final CTA. On submit the form POSTs to /api/lead (Resend) and the
// lead emails to team@. Status copy lives in `form.*` below. The direct call/email
// CTAs stay as an always-available fallback.
// WI-041: SMS/TCPA consent. Versioned so the exact text shown IS the stored record. Spine ruling +
// label verbatim: carolux-legal/SITE-LEGAL-RULINGS.md. Checkbox is unchecked by default (affirmative
// opt-in); form submission is NEVER blocked on it. Covers TRANSACTIONAL / relationship texts only —
// marketing texts would need a separate, distinct checkbox. `COMPANY.smsEnabled` stays false until SMS
// actually launches; this only CAPTURES consent ahead of that. The durable authoritative record (a
// private store) is gated on the WI-014 storage decision; until then consent is recorded in the
// /api/lead email to team@ (server timestamp + IP + user-agent + exact text + version + scope).
export const SMS_CONSENT = {
  version: "sms-consent-v1",
  date: "2026-06-14",
  scope: "transactional+relationship",
  lead: "Text me about my request.",
  body:
    "I agree to receive text messages from Carolux Insulation LLC at the number I provided about my estimate, scheduling, and appointment updates. Consent is not a condition of any purchase. Message frequency varies; message & data rates may apply. Reply STOP to opt out or HELP for help. See our Privacy Policy.",
};

export const CONTACT = {
  eyebrow: "Free, No-Obligation",
  title: "Book your free in-home estimate",
  intro:
    "Tell us about your attic or crawl space and an owner gets back to you, usually within a few hours. No call centers, no runaround.",
  // Online self-book lane (cal.com → Juan's Google Calendar). Shown above the form as the fast path.
  // ⚠️ KEEP IN SYNC WITH THE LIVE CAL.COM AVAILABILITY — this copy is a promise about slots.
  // CURRENT (owner instruction 2026-10-23, verified on the public booking page same day):
  //   schedule window = Mon-Sat 9:00 AM - 5:00 PM, SUNDAY OFF, America/New_York.
  //   The event is 60 MINUTES, so the visible bookable STARTS are 9am through 4pm.
  //   THE WINDOW AND THE SLOTS ARE NOT THE SAME NUMBER: the window must run one event-length
  //   past the last slot you want shown. The old 6:00-12:00 window is exactly why the owner
  //   reported seeing "6am to 11am". Mind that trap when changing this again.
  // The EARLY-MORNING claim is gone with the 6am slots. The SATURDAY claim stays and is still a
  // real differentiator (verified 2026-08-13: the Charlotte insulation specialists run Mon-Fri
  // 8-5 and close weekends). Stated as OUR availability, never as a competitor knock — brand
  // rule + the WI-027 comparative-claim precedent.
  bookLead:
    "Know when you're free? Pick your own time, no phone tag. We book Saturdays too, 9 to 5 like any other day.",
  bookCta: "Book my free in-home estimate",
  formOr: "Or send your info and an owner will reach out",
  form: {
    nameLabel: "Name",
    namePlaceholder: "Your name",
    phoneLabel: "Phone",
    phonePlaceholder: "(704) 000-0000",
    addressLabel: "Property address",
    addressPlaceholder: "Street, city",
    messageLabel: "What's going on at your place?",
    messagePlaceholder: "Hot upstairs, high bills, drafty rooms, crawl space moisture...",
    submit: "Send My Request",
    submitting: "Sending",
    fallbackNote:
      "We'll never share your details. Prefer to talk? Call or email us directly, any time.",
    requiredNote: "Please add your name and phone so an owner can reach you.",
    successTitle: "Request sent.",
    successBody:
      "Thanks. An owner will get back to you, usually within a few hours. No call centers, no runaround.",
    errorRetry: "Try again",
  },
  // Risk-reversal, repeated right at the ask. "Fully insured" never "licensed".
  reassurance: [
    "5-Year workmanship guarantee",
    "No-pressure, same-day written quote",
    "An owner replies, usually within hours",
    "Fully insured",
  ],
  serving: "Serving Charlotte, Gastonia & the surrounding Piedmont",
};

// ── /estimate qualified-lead funnel (Meta ad traffic) ────────────────────────
// Brief: carolux-marketing/BRIEF-QUALIFIED-LEAD-FUNNEL-2026-11-23.md. Rules that bite here:
// no savings numbers on these pages (keeps 16 CFR 460.19 out of them), "insured" never
// "licensed", no "mold", no spray foam, no SC towns, no capacity claims (SETTLED 12).
// The out-of-area line must stay LITERALLY true (legal/risk L3): "not yet", never "never".
// The SMS consent text is NOT here: it is SMS_CONSENT above, rendered unchanged (L4).
export const ESTIMATE_FUNNEL = {
  // ?service=attic | crawl picks the headline so each ad lands on a page that matches it.
  intro: {
    attic: {
      title: "Book a free attic insulation estimate",
      sub: "We measure what's up there, show you where the heat gets in, and hand you a written quote the same day.",
    },
    crawl: {
      title: "Book a free crawl space estimate",
      sub: "We check the insulation, the vapor barrier and the moisture under your floors, and hand you a written quote the same day.",
    },
    default: {
      title: "Book a free in-home insulation estimate",
      sub: "Attic or crawl space, we measure, show you what we find, and hand you a written quote the same day.",
    },
  },
  eyebrow: "Free · No obligation",
  owners: {
    caption: "Tony & Juan, owners",
    line: "An owner gets back to you, not a call center.",
  },
  step1: {
    label: "Step 1 of 2",
    nameLabel: "Your name",
    phoneLabel: "Mobile number",
    submit: "Continue",
    submitting: "Saving",
    required: "Please add your name and a phone number so we can reach you.",
    failed: "That didn't go through. Try again, or call us.",
  },
  step2: {
    label: "Step 2 of 2",
    title: "A few quick questions",
    sub: "So we can tell you right away whether we can help.",
    // Only shown when the link did not already say attic or crawl (/estimate?service=...).
    // Values feed the webhook `service` field: attic | crawl | unsure (NorthKeep, 2026-12-19).
    serviceLegend: "What do you need insulated?",
    service: [
      { value: "attic", label: "Attic" },
      { value: "crawl", label: "Crawl space" },
      { value: "unsure", label: "Not sure yet" },
    ],
    zipLabel: "ZIP code of the home",
    zipHint: "So we know we can get to you.",
    zipError: "Please enter the 5-digit ZIP code.",
    ownsLegend: "Do you own the home?",
    owns: [
      { value: "yes", label: "Yes, I own it" },
      { value: "no", label: "No, I rent or I'm asking for someone" },
    ],
    timingLegend: "When do you want the work done?",
    timing: [
      { value: "30days", label: "Within 30 days" },
      { value: "1to3months", label: "In 1 to 3 months" },
      { value: "researching", label: "Just researching for now" },
    ],
    missing: "Please answer every question.",
    restart: (name) => `Not ${name}? Start over`,
    // Neutral on purpose: out-of-area visitors press it too, so it must not promise a calendar.
    submit: "Continue",
    submitting: "Checking",
    failed: "That didn't go through. Try again, or call us.",
  },
  reassurance: ["5-year workmanship guarantee", "Fully insured", "Written quote the same day"],
  book: {
    eyebrow: "Last step",
    title: "Pick a time for your free estimate",
    // Visit length: owner 2026-12-28, "about 30 minutes" (the Cal.com slot stays 60 min as a buffer).
    // ⚠️ Same availability promise as CONTACT.bookLead. Cal.com is authoritative; change both together.
    sub: "About 30 minutes at your home. We book Monday through Saturday, 9 to 5.",
    loading: "Loading the calendar",
    // Not "confirmed": bookingSuccessfulV2 can fire for a booking that still needs approval.
    // Owner-call line (Marketing request, Juan 2026-12-28): unknown numbers go unanswered,
    // so tell them which number calls. No call time, no text promise (WI-155/156).
    booked: `You're booked. One of the owners will call you from ${COMPANY.phone} before the visit to confirm it and ask a couple of questions, so save that number. If you have a home inspection report, keep it handy. Cal.com will also email you the details.`,
    fallback: "Rather talk it through?",
    slow: "Calendar not showing up?",
    openCal: "Open it in a new tab",
  },
  notFit: {
    area: {
      title: "We don't serve your area yet",
      body: (zip) =>
        `ZIP ${zip} is outside the area we cover right now. We work across Charlotte, Gastonia and nearby towns in North Carolina.`,
      aside: "If you think we got your ZIP wrong, call us and we'll check by hand.",
    },
    owner: {
      title: "This one needs the homeowner",
      body: () =>
        "We book estimates with the homeowner, since they make the call on work to the house. If the owner wants a quote, they can book online or call us.",
      aside: "Have a question in the meantime? We're glad to talk it through.",
    },
    timing: {
      title: "No rush. We're here when you're ready",
      body: () =>
        "We won't push you to book while you're still looking around. Our cost guide covers what goes into a Charlotte-area insulation job.",
      aside: "If your timing changes, call us and we'll set up a visit.",
      guide: { label: "Read the cost guide", href: "/cost-guide" },
    },
    saved: "We've saved your details, so there's nothing else to fill in.",
  },
  // Optional "how did you hear" (Marketing request, owner go 2026-12-29: after the form,
  // hidden when the visit carried utm_source). Shown on /estimate/book and /estimate/not-a-fit.
  // Values are the webhook contract with NorthKeep: change one only with them.
  heard: {
    legend: "Optional: how did you hear about us?",
    thanks: "Thanks, that helps us.",
    options: [
      { value: "google_search", label: "Google search" },
      { value: "google_maps", label: "Google Maps" },
      { value: "facebook_instagram", label: "Facebook or Instagram" },
      { value: "yelp", label: "Yelp" },
      { value: "nextdoor", label: "Nextdoor" },
      { value: "friend_neighbor", label: "A neighbor or friend" },
      { value: "realtor_inspector", label: "A realtor or home inspector" },
      { value: "sign_card", label: "A yard sign or card" },
      { value: "other", label: "Other" },
    ],
  },
  callCta: "Call",
  footer: "Carolux Insulation LLC · Insured · 5-year workmanship guarantee",
  privacyLabel: "Privacy Policy",
  // Legal/risk G2 (WI-153): a layered notice AT the form. Rendered only while the Meta
  // pixel is actually on (same env check as MetaPixel.js), so it is never a false statement
  // while the pixel is dark, and the two switch on in the same deploy.
  pixelNotice: "We use cookies and the Meta pixel to measure our advertising. See our",
};

export const BEFORE_AFTER = {
  eyebrow: "See the Work",
  title: "Drag to see the difference",
  intro:
    "Before and after, on the kind of attic and crawl space work we do every week. Grab the handle and slide.",
  pairs: [
    {
      label: "Attic Insulation",
      caption: "Blown-in attic insulation + air sealing",
      location: "Ballantyne, Charlotte NC",
      before: "/images/attic-before-2.png",
      after: "/images/attic-after-2.png",
    },
    {
      label: "Crawl Space",
      caption: "Vapor barrier + crawl space insulation",
      location: "Matthews, NC",
      before: "/images/crawlspace-before.jpg",
      after: "/images/crawlspace-after.png",
    },
  ],
};

export const SERVICE_AREA = {
  eyebrow: "Service Area",
  title: "Insulation across Charlotte and nearby NC towns", // SEO handoff 2026-12-31
  note: "We cover the Lake Norman area too. Don't see your town? Give us a call. If you're near the metro, chances are we cover you.",
  cities: [
    "Charlotte",
    "Huntersville",
    "Pineville",
    "Matthews",
    "Mint Hill",
    "Concord",
    "Harrisburg",
    "Belmont",
    "Cramerton",
    "Gastonia",
    "Lowell",
    "Mount Holly",
    "Stanley",
    // Added 2026-09-30 (owner: "lake norman mooresville yes we go there"). Caroline has
    // offered the Lake Norman area on the phone for months while the site did not list it.
    // NOTE: this list feeds `areaServed` in schema.js and the on-page service-area display.
    // It deliberately does NOT create a city PAGE — the 13 existing city pages earn single
    // digit impressions each (GSC, 3 months), so a 14th would be effort against a query
    // shape nobody searches.
    "Mooresville",
    // Added 2026-12-24 (SEO lane handoff, item 1): the six remaining towns on the owner-approved
    // Business Profile list (live 2026-12-10). Every ZIP is already in serviceZips.js, so the
    // /estimate verdict agrees. No city pages yet.
    "Cornelius",
    "Davidson",
    "Monroe",
    "Stallings",
    "Indian Trail",
    "Waxhaw",
  ],
};

// Privacy Policy. Base text from Carolux_Privacy_Policy.pdf; updated 2026-06-15 with the spine-
// reconciled accuracy edits (§6 analytics WI-044 + §7 security WI-011 edit 2 + §8 deletion WI-011
// edit 3), the A2P carrier blocks 3/4 (WI-057, VERBATIM — do not paraphrase), and the §6 Vercel
// Web Analytics disclosure (WI-045 — cookieless analytics now live; spine to bless wording). The "Service
// Providers" section (WI-011 edit 1) is intentionally HELD OUT until the A2P registration clears
// (its "we share with vendors" language conflicts with the carrier's verbatim "no transfer" block
// the validator is vetting). Keep this in sync with the live Wix policy. Sources of truth:
// carolux-legal/PRIVACY-POLICY-EDITS-RECONCILED.md + A2P-POLICY-BLOCKS.md.
export const PRIVACY_POLICY = {
  org: "Carolux Insulation LLC",
  title: "Privacy Policy & Messaging Terms and Conditions",
  lastUpdated: "November 23, 2026",
  sections: [
    {
      heading: "1. Who We Are",
      body: [
        "Carolux Insulation LLC is a residential insulation contractor serving the Charlotte, NC metro area. We provide blown-in attic insulation, crawl space batt insulation, vapor barrier installation, and air sealing services to homeowners. This Privacy Policy explains how we collect, use, and protect your information when you visit our website or contact us about our services.",
      ],
    },
    {
      heading: "2. Information We Collect",
      body: [
        "When you submit a contact or estimate request form on our website, we collect: your name, email address, phone number, property address, and information about your insulation needs. When we visit your property for an estimate, we may take photos of your attic, crawl space, or exterior for documentation and quality control purposes.",
      ],
    },
    {
      heading: "3. How We Use Your Information",
      body: ["We use the information you provide to:"],
      list: [
        "Respond to your estimate or service requests",
        "Schedule and confirm appointments",
        "Communicate with you about your job before, during, and after completion",
        "Send text messages if you have opted in to SMS communications",
        "Improve our services",
      ],
      after: [
        "We do not sell, rent, or share your personal information with third parties for marketing purposes.",
      ],
    },
    {
      // WI-011 Edit 1 (Service Providers / AI-processing disclosure) — ported VERBATIM from
      // carolux-legal/PRIVACY-POLICY-EDITS-RECONCILED.md. A2P APPROVED 2026-06-30 → hold lifted.
      // The carve-out (2nd body paragraph) defines processors as NOT "external organizations," which
      // reconciles this with the verbatim carrier "Data Protection" block below so the two do not
      // contradict (FTC §5 internal consistency). Carrier blocks left verbatim per that doc's rules.
      // NC-attorney glance on this wording = recommended FAST-FOLLOW, not a launch blocker.
      heading: "Service Providers",
      body: [
        "To operate our business and deliver the services you request, we share limited information with the categories of service providers below, who act on our behalf and process your information only as needed to perform services for Carolux Insulation LLC.",
        "For clarity, these service providers are not \"external organizations\" or third parties to whom we sell or transfer your data; giving them information so they can perform services for us is not a sale or transfer of your personal information.",
      ],
      list: [
        // WI-076 (2026-09-29, legal/risk wording): this was ONE line naming a single "AI
    // provider" and promising no phone number was shared. A second AI (Retell, the voice
    // receptionist "Caroline") went live on the (704) 228-2729 no-answer rollover and does
    // receive the caller's number and the whole call, so the singular framing had become
    // misleading. Split into two SCOPED disclosures so the Anthropic promise stays true of
    // the estimate-drafting use and the voice agent is disclosed on its own terms.
    // Verified against the live Caroline greeting before publishing: it opens with the AI
    // disclosure, states the call is recorded and transcribed, and offers "say representative".
    "AI in our written estimates: an AI provider (Anthropic) helps draft estimate narratives using only your name, property address, year built, and job date. No photos, phone number, or email are shared with this estimate-drafting AI, and pricing is never set by AI — a person reviews every estimate before it reaches you.",
    "AI on our phone line: if your call is answered by our automated assistant, the call is handled, recorded, and transcribed by our voice-AI provider (Retell), which receives your phone number and the content of the call in order to answer questions and take messages. You can ask for a person at any time.",
        "Document storage: proposal documents and job-site photos are stored with a cloud storage provider (Vercel).",
        "Voice assistant / call handling: Retell (records and transcribes inbound calls answered by our automated assistant).",
    "E-signature: service agreements are delivered and signed through an electronic signature platform (SignWell).",
        "Email delivery: customer communications are sent via Resend and Google Workspace.",
        // WI-076 minor: Pipedrive is named here but is NOT in use (register WI-055 records the
    // roadmap moving to Twenty; scheduling is Google Calendar). Naming a processor we do not
    // use is the same class of defect as the §506 line, so the false vendor name is removed
    // rather than swapped for a guess. OWNER: tell site-dev the CRM actually in use and it
    // gets named here.
    // 2026-09-30, owner: there is NO CRM in use right now ("no crm atm; when budget
    // increases we will turn Pipedrive on again"). So this names what actually holds
    // customer records today rather than a product nobody is paying for. If Pipedrive
    // is switched back on, it must be named here BEFORE it starts receiving records.
    "Customer records: job and customer records are kept in Google Workspace (email, documents, and calendar). Carolux does not currently use a separate customer-relationship-management product.",
    // cal.com receives a customer NAME, PHONE and PROPERTY ADDRESS on every booking —
    // from the website self-book lane and from the Caroline voice agent alike — and was
    // an undisclosed processor until 2026-09-30. Same defect class as the Retell gap in
    // WI-076, found while fixing that one. Flagged to legal/risk for wording review.
    "Appointment scheduling: in-home estimates are booked through a scheduling provider (Cal.com), which receives your name, phone number, and property address in order to place the appointment on our calendar.",
        "Billing: payment records are maintained in Wave.",
      ],
      after: [
        "Each provider is permitted to use your information only to provide services to Carolux Insulation LLC, as set out in our agreements with them.",
      ],
    },
    {
      heading: "4. Text Message (SMS) Communications",
      body: [
        "If you provide your phone number and consent to receive text messages, we may send you appointment confirmations, job scheduling updates, estimate follow-ups, and service-related communications. Message and data rates may apply. You can opt out at any time by replying STOP to any text message. Reply HELP for assistance. Message frequency varies based on your service interaction.",
      ],
    },
    {
      heading: "5. Job-Site Photos",
      body: [
        "Job-site photos showing only insulation, attic, or crawl space conditions — with no identifying personal property or people — may be used in our portfolio or marketing materials unless you opt out. You may opt out by notifying us in writing at team@caroluxinsulation.com.",
      ],
    },
    {
      // WI-153 / L2-CORRECTION (legal/risk, 2026-11-23): REPLACED, not appended. The old body denied
      // advertising cookies and trackers three times, which goes false the moment the Meta pixel
      // fires. VERBATIM from carolux-legal/SITE-LEGAL-RULINGS.md "L2 — CORRECTION": Variant A
      // (pixel on the /estimate funnel ONLY, mounted in app/estimate/layout.js) + the GPC sentence.
      // Do not edit; legal/risk owns the wording. KEEP IT TRUE TO THE BUILD:
      //  - If the pixel ever loads outside /estimate, this must become Variant B.
      //  - The GPC sentence is only true while app/estimate/MetaPixel.js refuses to load on GPC.
      //  - Meta is disclosed HERE on purpose, not in Service Providers: that section's opening
      //    paragraph says every listed provider acts only on our behalf, which is false for Meta.
      // This replacement is also the spine glance the old comment flagged before WI-012.
      heading: "6. Cookies and Analytics",
      body: [
        "Across most of our website we use only Vercel Web Analytics, a privacy-respecting, cookieless tool that measures anonymized, aggregate traffic without cookies and without tracking you across other websites. Apart from strictly necessary cookies required for the site to function, we do not place advertising or analytics cookies on those pages.",
        "On our online estimate pages — the pages our ads link to — we also use the Meta pixel, a cookie-based advertising tool from Meta Platforms, Inc. (Facebook and Instagram). On those pages the pixel sets cookies and may collect your device and browser information, your IP address, and the pages you view and actions you take in the estimate flow, and it shares that information with Meta. We use it to measure which of our ads reach genuine local homeowners: if you reach our booking page after answering our qualifying questions, we send Meta a \"Lead\" event; if you are not a fit, we send no advertising event. We may also use Meta's Conversions API to send Meta these same advertising events from our own servers, including a hashed (irreversible) version of the phone number or email you provide, used only to match the event to your ad interaction.",
        "Unlike the providers in our \"Service Providers\" section, who act only on our behalf, Meta also uses the information it receives through the pixel and Conversions API for its own purposes, as described in Meta's privacy policy. We share this information only to measure and improve our own advertising; we do not sell your information and we do not share it for any other company's marketing. You can control this through your Meta account's ad settings and your browser's cookie controls.",
        "We honor the Global Privacy Control (GPC) signal: when your browser sends GPC, we do not load the Meta pixel or share advertising data for that visit. We do not otherwise respond to 'Do Not Track' signals.",
      ],
    },
    {
      heading: "7. Data Security",
      body: [
        "We take reasonable steps to protect your information. Proposals and job-site photos are stored with our cloud providers and shared with you through unique, hard-to-guess web links. We limit access to your personal information to personnel who need it to perform their job functions.",
      ],
    },
    {
      heading: "8. Your Rights",
      body: [
        "You may contact us at any time to request access to or correction of your personal information. You may also request deletion of your personal information, which we will honor to the extent reasonably practicable and subject to any legal, warranty, or business records obligations. Email team@caroluxinsulation.com or call (704) 228-2729.",
      ],
    },
    {
      heading: "9. Changes to This Policy",
      body: [
        "We may update this policy as our practices change. The 'last updated' date at the top of this document reflects the most recent version.",
      ],
    },
    {
      heading: "Data Sharing",
      body: ["The following disclosures are required for SMS messaging compliance:"],
      list: [
        "Customer data is not shared with 3rd parties for promotional or marketing purposes.",
        "Mobile opt-in and consent are never shared with anyone for any purpose. Any information sharing that may be mentioned elsewhere in this policy excludes mobile opt-in data.",
      ],
    },
    {
      // WI-057: carrier-required A2P block 3 (verbatim — do not paraphrase). Source of truth:
      // carolux-legal/A2P-POLICY-BLOCKS.md.
      heading: "Contact for Messaging Support",
      body: [
        "If you have questions about this messaging program, contact us at team@caroluxinsulation.com or call (704) 228-2729.",
      ],
    },
    {
      // WI-057: carrier-required A2P block 4 (verbatim — do not paraphrase). NOTE: the "safeguards
      // to prevent unauthorized access" claim is only fully accurate once the proposal/photo storage
      // hardening (WI-013, tools) is deployed — that must land before DNS cutover (WI-012). The
      // Service-Providers disclosure (WI-011 edit 1) is intentionally HELD until A2P clears, so this
      // "no transfer ... under any circumstances" absolute does not yet conflict with it.
      heading: "Data Protection",
      body: [
        "We do not transfer consumer data to external organizations under any circumstances. We maintain administrative, technical, and physical safeguards to prevent unauthorized access, use, or disclosure of personal information. Mobile opt-in data is never shared with third parties for any purpose, including with consent.",
      ],
    },
  ],
  messagingTerms: {
    heading: "Carolux Insulation Messaging Terms and Conditions",
    items: [
      "The messaging program consists of general conversational messaging to answer questions and provide support to customers.",
      "You can cancel the SMS service at any time. Just text 'STOP' to the phone number from which you received messages. After you send the SMS message 'STOP' to us, we will send you an SMS message to confirm that you have been unsubscribed. After this, you will no longer receive SMS messages from us. If you want to join again, just sign up as you did the first time and we will start sending SMS messages to you again.",
      "If you are experiencing issues with the messaging program you can reply with the keyword HELP for more assistance, or you can get help directly at team@caroluxinsulation.com.",
      "Carriers are not liable for delayed or undelivered messages.",
      "As always, message and data rates may apply for any messages sent to you from us and to us from you. Message frequency will vary based on communication needs. If you have any questions about your text plan or data plan, it is best to contact your wireless provider.",
      "If you have any questions regarding privacy, please read our privacy policy contained in the rest of this document/page.",
    ],
  },
  disclaimer:
    "This policy does not constitute legal advice. Carolux Insulation LLC recommends periodic review by a qualified attorney.",
};

// Website Terms of Use (WI-047). NOT the Service Agreement — the signed Service Agreement v4 governs
// the actual work. Server-rendered + indexable (like the privacy policy). Full text is the spine
// ruling in carolux-legal/SITE-LEGAL-RULINGS.md (§1–§15). ⚠️ Sections 11 (Disclaimer) and 12
// (Limitation of Liability) are flagged [ATTORNEY REVIEW] — an NC attorney must glance at both
// BEFORE the public DNS cutover (WI-012). Deploying to the Vercel URL (not the apex) is fine now.
// No arbitration / class-action waiver — deliberately omitted, consistent with the Service Agreement.
export const TERMS_OF_SERVICE = {
  org: "Carolux Insulation LLC",
  title: "Terms of Use",
  lastUpdated: "June 15, 2026",
  sections: [
    {
      heading: "1. Acceptance of These Terms",
      body: [
        "By accessing or using caroluxinsulation.com (the \"Site\"), you agree to these Terms of Use. If you do not agree, please do not use the Site.",
      ],
    },
    {
      heading: "2. Who We Are",
      body: [
        "The Site is operated by Carolux Insulation LLC (\"Carolux,\" \"we,\" \"us\"), a North Carolina limited liability company serving the Charlotte and Gastonia, NC area. Contact: team@caroluxinsulation.com, (704) 228-2729.",
      ],
    },
    {
      heading: "3. The Site Is Informational; Estimates Are Not Binding Quotes",
      body: [
        "The Site provides general information about our insulation services and tools (including an online estimator) to help you understand options and approximate costs. Any prices, cost ranges, savings figures, or estimates shown on the Site or produced by the estimator are general estimates for planning only and are not a binding quote or an offer to contract. A binding price and scope are set only in a written Service Agreement signed by you and Carolux.",
      ],
    },
    {
      heading: "4. No Professional or Guaranteed-Results Advice",
      body: [
        "Energy-savings, cost, and R-value figures on the Site are general industry estimates (for example, from the U.S. Department of Energy or EPA ENERGY STAR), and actual results vary by home; we do not guarantee specific savings. The Site does not provide engineering, legal, tax, or other professional advice.",
      ],
    },
    {
      heading: "5. Acceptable Use",
      body: [
        "You agree not to misuse the Site, including attempting to disrupt it, access it or its data without authorization, scrape or harvest data, submit false information, or use it to violate any law. The estimator and contact forms are for genuine service inquiries.",
      ],
    },
    {
      heading: "6. Submissions and the Estimator",
      body: [
        "Information you submit through a form is a request, not a contract. You agree the information you provide is accurate. Our written estimates may be drafted with the help of AI and are reviewed by a person before they reach you; figures remain estimates (see Sections 3 and 4).",
      ],
    },
    {
      heading: "7. Intellectual Property",
      body: [
        "The Site's content, design, text, and logos are owned by Carolux or used with permission and are protected by law. You may not copy, reproduce, or reuse them without our written permission. Third-party product and manufacturer names are the trademarks of their respective owners and are used only to describe the products we install; their use does not imply any partnership or endorsement.",
      ],
    },
    {
      heading: "8. Third-Party Links and Services",
      body: [
        "The Site may link to or rely on third-party services we do not control. We are not responsible for third-party content, and your use of third-party services is governed by their terms.",
      ],
    },
    {
      heading: "9. Text Messages and Communications",
      body: [
        "If you opt in to text messages, your consent and our messaging practices are described at the point of opt-in and in our Privacy Policy. You can reply STOP to opt out at any time.",
      ],
    },
    {
      heading: "10. Privacy",
      body: [
        "Your use of the Site is also governed by our Privacy Policy, which explains what we collect and the service providers we work with.",
      ],
    },
    {
      // [ATTORNEY REVIEW] — NC attorney to glance before public DNS cutover (WI-012).
      heading: "11. Disclaimer",
      body: [
        "The Site is provided \"as is\" and \"as available.\" To the fullest extent permitted by law, Carolux disclaims warranties that the Site will be uninterrupted, error-free, or secure. This does not limit any rights you have under North Carolina consumer-protection law, and it does not affect the warranties in your signed Service Agreement.",
      ],
    },
    {
      // [ATTORNEY REVIEW] — NC attorney to glance before public DNS cutover (WI-012).
      heading: "12. Limitation of Liability",
      body: [
        "To the fullest extent permitted by North Carolina law, Carolux is not liable for indirect, incidental, or consequential damages arising from your use of the Site. Nothing in these Terms limits liability that cannot be limited by law (including liability for personal injury, gross negligence, or willful misconduct, or remedies under the North Carolina Unfair and Deceptive Trade Practices Act), and nothing here limits or replaces the terms of your signed Service Agreement.",
      ],
    },
    {
      heading: "13. Changes to These Terms",
      body: [
        "We may update these Terms; the \"last updated\" date on this page reflects the current version. Continued use of the Site after a change means you accept the updated Terms.",
      ],
    },
    {
      heading: "14. Governing Law and Venue",
      body: [
        "These Terms are governed by the laws of the State of North Carolina, and any dispute relating to the Site will be brought in the state or federal courts located in Gaston County, North Carolina.",
      ],
    },
    {
      heading: "15. Contact",
      body: [
        "Questions about these Terms: team@caroluxinsulation.com or (704) 228-2729.",
      ],
    },
  ],
  disclaimer:
    "These Terms of Use govern your use of this website. They are separate from, and do not replace, the written Service Agreement that governs any insulation work Carolux performs for you.",
};

// ─── SERVICE-PAGE DEPTH, December 2026 (SEO lane brief: Carolux - GBP\handoff\site-organic-brief-2026-12.md) ───
// Guardrails for everything below (brief §5 + AGENTS.md SETTLED):
//   · insured, never "licensed"; Tony = FORMER NC home inspector, past tense only
//   · "an owner, or a directly supervised team member, on every job" (SETTLED 12). Never
//     "both owners do the work" / "no subcontractors" as copy.
//   · loose-fill ATTIC only for blown-in and cellulose. Nothing about walls or dense-pack
//     on these homeowner pages (SETTLED 2), and never "we can't" either.
//   · no savings numbers, no R-value-per-inch figures (FTC 16 CFR 460), no "mold", no spray
//     foam, no encapsulation offering, no competitor knocks, no SC towns, no capacity claims.
//   · never a bare "same-day quote": "a written quote the same day as the visit".
// Job facts below come from the Pineville crawl job (Nov 2026, owner-cleared job photos in
// H:\Documents\-- Carolux\Images\Jobs\) and from carolux-tools PRODUCTS.md (laps, run-up,
// tapes, stakes, kraft-faced batt paper-side-up). Change the facts there first, then here.

// Shared byline for the service pages. Keep the visible month in step with each page's
// LAST_UPDATED and the matching app/sitemap.js entry (WI-073).
export const SERVICE_BYLINE = {
  author: "Tony Kermis",
  role: "former NC Home Inspector & co-owner, Carolux Insulation",
};

// The approved replacement for the old "Both Owners on Every Job" card (owner ruling
// 2026-12-04, "use approved wording"). Used on the crawl, attic and cost-guide pages.
export const WHO_DOES_THE_WORK_CARD = [
  "Who Does the Work",
  "An owner, or a directly supervised team member, on every job. Tony is a former NC home inspector; Juan runs the schedule and the follow-through.",
];

// ── Crawl space page: new depth sections ─────────────────────────────────────────
export const CRAWL_DEPTH = {
  job: {
    eyebrow: "From a real job · Pineville, November 2026",
    title: "What We Found Under a Pineville Crawl Space",
    intro: [
      "This is a vented crawl space under a home in Pineville, with a brick foundation wall and block piers. We lined and insulated it in November 2026. The photos are from that job, not a catalogue.",
      "An old plastic liner was already on the ground, but it was thin, stained, and littered with debris. Between the joists, some of the old batt had darkened and was sagging away from the subfloor, and batt that has pulled away does little for the floor above it.",
      "We laid a new liner across the whole floor, lapped the seams, and carried it up around the block piers. New kraft-faced fiberglass batt went between the joists, paper side up against the subfloor.",
    ],
    photos: [
      {
        src: "/images/jobs/crawl-old-vs-new-liner.webp",
        width: 1600,
        height: 1200,
        alt: "Crawl space mid-job: stained old plastic ground liner on the left, new white vapor barrier going down on the right, block piers and ductwork overhead",
        caption: "Old liner on the left, new liner going down on the right. Same crawl space, same afternoon.",
      },
      {
        src: "/images/jobs/crawl-old-batt.webp",
        width: 1200,
        height: 1600,
        alt: "Underside of a floor showing pink fiberglass batt in one joist bay and darkened, sagging old batt in the next",
        caption: "Old batt in some joist bays had darkened and sagged away from the subfloor.",
      },
      {
        src: "/images/jobs/crawl-finished-liner.webp",
        width: 1200,
        height: 1600,
        alt: "Finished white vapor barrier running the length of a crawl space between block piers, seams lapped down the middle",
        caption: "The finished floor: sheets lapped down the run and carried up the block piers.",
      },
    ],
  },

  barrier: {
    title: "The Vapor Barrier, in Detail",
    lede: "Most of what decides whether a liner works happens at the seams and the edges.",
    items: [
      [
        "Thickness is chosen, not defaulted",
        "We install Americover barriers in a reinforced 6-mil grade and a 10-mil grade. For most crawl spaces we recommend the 10-mil, because a liner gets crawled over for decades by plumbers, HVAC techs and anyone chasing a wire, and the heavier sheet stands up to knees and tools. A crawl space that sees little traffic can be well served by the 6-mil. We explain the choice on site.",
      ],
      [
        "Seams lapped about a foot, then taped",
        "Sheets overlap by roughly 12 inches and every lap is sealed with seam tape. An open lap is a path for ground moisture straight into the crawl space air.",
      ],
      [
        "Run up the walls and around the piers",
        "At the foundation wall the liner turns up about a foot and is bonded with two-sided butyl tape. Each pier is wrapped and taped the same way, so the edges are closed instead of stopping short.",
      ],
      [
        "Held down without holes",
        "Capped ground stakes keep the sheet in place without tearing it.",
      ],
    ],
  },

  inspection: {
    title: "What the Inspection Actually Looks For",
    lede: "Tony is a former NC home inspector, and he still looks at a crawl space the way he did then. These are the things we check before anything gets quoted.",
    items: [
      [
        "Fallen or sagging batt",
        "Batt that has dropped out of the joists, or hangs away from the subfloor, is not insulating the floor. We note where and how much.",
      ],
      [
        "Wet, compressed or darkened insulation",
        "Batt in that condition is usually a removal, not something to leave in place.",
      ],
      [
        "Standing water and grading",
        "Puddles, wet soil, or water lines on the foundation point to grading or drainage outside the house. A liner does not fix water that runs in, and we tell you when drainage has to come first.",
      ],
      [
        "Vents and openings",
        "Blocked, broken or missing vent covers, and gaps where outside air or pests get in.",
      ],
      [
        "The wood itself",
        "Joists and subfloor checked for soft spots and wood rot, so you know what is under the house before it is covered up.",
      ],
      [
        "Any existing liner",
        "Whether there is one, how much of the floor it covers, and what condition it is in.",
      ],
    ],
  },

  removal: {
    title: "Removing Old Crawl Space Insulation",
    body: [
      "When the old batt is wet, fallen, or past saving, it comes out before anything new goes in. Crawl batt is pulled out by hand, bagged, and hauled away. Then the joists are clear for new batt, fitted to the joist depth with the kraft paper facing up against the subfloor, never left exposed facing the crawl.",
      "If the existing batt is dry and still tight to the subfloor, it may not need to come out. You will know which applies before you agree to anything.",
    ],
  },

  // Extra crawl FAQs, appended to the page's own CRAWL_FAQ (rendered visibly AND in FAQPage).
  faqExtra: [
    {
      q: "How thick should a crawl space vapor barrier be?",
      a: "There is no single right thickness. Carolux installs Americover barriers in a reinforced 6-mil grade and a 10-mil grade, and recommends the 10-mil for most Charlotte-area crawl spaces because it holds up better to the foot traffic of future plumbing and HVAC work. The seams and edges matter as much as the thickness: laps are taped, and the liner runs up the walls and piers.",
    },
    {
      q: "Do you remove old crawl space insulation?",
      a: "Yes. If the existing batt is wet, fallen, compressed, or darkened, Carolux pulls it out by hand, bags it, and hauls it away before fitting new batt between the floor joists. If the old batt is dry and still tight to the subfloor, it may be able to stay. The inspection tells you which applies before you commit.",
      learnMore: true,
    },
  ],
};

// James Y., Google review, 2026-11-22. OWNER-APPROVED FOR THE WEBSITE 2026-12-04 ("add james").
// VERBATIM from Carolux - GBP\REVIEWS-VERBATIM.md §10, paragraph breaks kept as separate
// strings. The DOUBLE SPACES after "personable." and "questions." are the reviewer's own:
// do not "fix" them (16 CFR 255). First name + last initial, per the REVIEWS convention.
// 🔴 NO Review / AggregateRating markup for this either (see the REVIEWS block above).
// Used on the crawl space page only; it is a crawl + vapor barrier job.
export const CRAWL_REVIEW = {
  name: "James Y.",
  source: "Google review",
  rating: 5,
  paragraphs: [
    "I highly recommend Tony and Juan at Carolux Insulation. I needed new crawlspace Insulation and vapor barrier for my home. They provided me a detailed inspection, very reasonable pricing, and high-quality work.",
    "Tony and Juan are very professional, honest, thorough, and personable.  Communication throughout the project was excellent, and they answered all of my questions.  They went above and beyond to ensure everything was completed properly.",
    "I'm very happy with the results. Thank you, Tony and Juan!",
  ],
};

// ── /services/blown-in-insulation ─────────────────────────────────────────────────
// About the METHOD and the MATERIAL. The attic page owns R-49, air sealing and baffles;
// this page links there instead of repeating it (no cannibalising). Attic loose-fill only.
export const BLOWN_IN_PAGE = {
  slug: "/services/blown-in-insulation",
  metaTitle: "Blown-In Insulation in Charlotte, NC | Carolux",
  metaDescription:
    "Blown-in attic insulation in Charlotte, NC: loose-fill fiberglass or cellulose, topped up or installed after removal. Owner-operated and insured. Free estimate.",
  ogDescription:
    "Loose-fill fiberglass or cellulose blown into Charlotte-area attics, topped up or installed after removal.",
  serviceName: "Blown-In Insulation in Charlotte, NC",
  serviceType: "Blown-In Insulation",
  serviceDescription:
    "Loose-fill fiberglass or cellulose blown onto attic floors across Charlotte, NC and surrounding communities, either over existing insulation or after removal. Fully insured, 5-year workmanship guarantee.",
  breadcrumb: "Blown-In Insulation",
  eyebrow: "Charlotte, NC · Blown-In Insulation",
  h1: "Blown-In Insulation in Charlotte, NC",
  quickAnswerLead: "Blown-in insulation is loose-fill fiberglass or cellulose, blown through a hose onto the attic floor until it reaches a target depth.",
  quickAnswer:
    "Carolux blows it into attics across Charlotte and the surrounding NC towns, either on top of what is already there or after the old material comes out. Loose-fill fills in around wiring, pipes and odd framing, where batts leave gaps unless every piece is cut exactly, which is why it is our standard for attic floors.",
  trust: "Fully insured, 5-year workmanship guarantee, and a written quote the same day as the visit.",
  sections: [
    {
      kind: "compare",
      title: "Fiberglass or Cellulose?",
      lede: "Both are loose-fill, both go in with a blowing machine, and both are installed to the same R-49 target.",
      columns: [
        {
          title: "Loose-fill fiberglass",
          body: "Spun glass fiber, light and fluffy. It is what we install most often, and it is light for its depth.",
        },
        {
          title: "Loose-fill cellulose",
          body: "Recycled paper fiber treated with a fire retardant. It is denser and heavier than fiberglass and packs tightly around obstructions. A natural fit for attics that already have cellulose in them, or for homeowners who simply prefer it.",
          link: { href: "/services/cellulose-insulation", label: "More on cellulose" },
        },
      ],
    },
    {
      kind: "items",
      title: "Top It Up, or Take It Out First?",
      lede: "The condition of what is already in your attic decides this, and we tell you which one applies at the visit.",
      items: [
        [
          "Topping up",
          "If the existing insulation is dry and simply too thin, new loose-fill can go right over it. We measure the depth that is there and add what it takes to reach the target, so you are not paying to start from zero. On a top-up, the old material stays over the top plates and penetrations, so full air sealing may not be possible. We tell you that before you agree to anything.",
        ],
        [
          "Removing first",
          "If the old insulation is wet, matted down, full of pest debris, or you want a clean start, it comes out first. We vacuum it into bags and haul it away, seal the air leaks while the attic floor is open, then blow in the new material.",
        ],
      ],
    },
    {
      kind: "prose",
      title: "Settling, Depth and Bag Count",
      body: [
        "Loose-fill settles a little after it goes in. That is expected, and manufacturers plan for it: the coverage chart on every bag lists how many bags it takes per 1,000 square feet and the minimum thickness for each R-value.",
        "We install to both numbers, the bag count and the minimum thickness, not one or the other. Then we check the depth at several points across the attic before we leave.",
      ],
    },
    {
      kind: "prose",
      title: "Where Blown-In Fits",
      body: [
        "We use blown-in insulation on attic floors. Under the house, between the crawl space floor joists, we fit batt instead, because loose-fill has nothing to sit on there.",
        "Blown-in is the material. The attic job around it, including the R-49 target, the air sealing that goes in first, and the baffles that keep the eaves breathing, is laid out on our attic insulation page.",
      ],
      links: [
        { href: "/services/attic-insulation", label: "Attic insulation in Charlotte" },
        { href: "/services/crawl-space-insulation", label: "Crawl space insulation" },
      ],
    },
    {
      kind: "cost",
      title: "What Blown-In Costs",
      body: "Blown-in insulation is priced per square foot installed. The total depends on the attic's size, how much is already there, the target R-value, and whether old material comes out first. Our price guide lays out the Charlotte market ranges, and the visit gets you a firm number in writing.",
    },
  ],
  faq: [
    {
      q: "What is blown-in insulation?",
      a: "Blown-in insulation, also called loose-fill, is fiberglass or cellulose that is blown through a hose onto the attic floor by a machine. It fills around wiring, plumbing and irregular framing, and it can be added over existing insulation. Carolux installs both fiberglass and cellulose loose-fill in Charlotte-area attics.",
    },
    {
      q: "Is blown-in insulation better than batts in an attic?",
      a: "For most open attic floors, loose-fill is the better fit, because it fills around wires, pipes and framing where batts leave gaps unless every piece is cut exactly. Batts still have their place, for example between crawl space floor joists, which is where Carolux uses them.",
    },
    {
      q: "Can you blow new insulation over old insulation?",
      a: "Usually, yes, if the old insulation is dry and in reasonable shape. We measure what is there and add only the depth needed to reach the target. If it is wet, matted, or contaminated, it should come out first. On a top-up, full air sealing may not be possible, and we say so up front.",
    },
    {
      q: "How long does it take to blow in attic insulation?",
      a: "Most Charlotte-area attics are done in a single day. A job that includes removing the old insulation first, or a large or hard-to-reach attic, can run longer. You get a timeline at the visit.",
    },
    {
      q: "How much does blown-in insulation cost in Charlotte?",
      a: "It is priced per square foot installed, and the total depends on attic size, the insulation already there, the target R-value, and whether old material has to be removed. The Carolux price guide lists current Charlotte market ranges, and the free visit gets you a firm, all-in price.",
      learnMore: true,
    },
  ],
  relatedTitle: "Blown-In Insulation Across the Charlotte Area",
  related:
    "Carolux blows in attic insulation throughout Charlotte and the surrounding North Carolina communities.",
  relatedLinks: [
    { href: "/services/attic-insulation", label: "attic insulation" },
    { href: "/services/cellulose-insulation", label: "cellulose insulation" },
    { href: "/services/air-sealing", label: "air sealing" },
  ],
  ctaTitle: "Get a Free Attic Assessment",
  ctaBody:
    "We measure what is in your attic, tell you whether to top up or start over, and put a price in writing the same day as the visit.",
};

// ── /services/cellulose-insulation ────────────────────────────────────────────────
// SETTLED 1: "We install blown-in (loose-fill) fiberglass or cellulose." Loose-fill, ATTIC,
// occupied homes. Nothing about walls or dense-pack (SETTLED 2), and no "we can't".
// Short on purpose: the smallest of the three clusters, and honest beats padded.
export const CELLULOSE_PAGE = {
  slug: "/services/cellulose-insulation",
  metaTitle: "Cellulose Insulation in Charlotte, NC | Carolux",
  metaDescription:
    "Blown-in cellulose attic insulation in Charlotte, NC, installed over existing insulation or after removal. Owner-operated and insured. Free in-home estimate.",
  ogDescription:
    "Loose-fill cellulose blown into Charlotte-area attics, over existing insulation or after removal.",
  serviceName: "Cellulose Insulation in Charlotte, NC",
  serviceType: "Cellulose Insulation",
  serviceDescription:
    "Loose-fill cellulose blown onto attic floors in occupied homes across Charlotte, NC and surrounding communities, over existing insulation or after removal. Fully insured, 5-year workmanship guarantee.",
  breadcrumb: "Cellulose Insulation",
  eyebrow: "Charlotte, NC · Cellulose Insulation",
  h1: "Cellulose Insulation in Charlotte, NC",
  quickAnswerLead: "Yes, Carolux installs cellulose.",
  quickAnswer:
    "We blow loose-fill cellulose onto attic floors in occupied homes across Charlotte and the surrounding NC towns, either over the insulation that is already there or after the old material comes out.",
  trust: "Fully insured, with a 5-year workmanship guarantee.",
  sections: [
    {
      kind: "prose",
      title: "What Cellulose Is",
      body: [
        "Cellulose is mostly recycled paper fiber, treated with a fire retardant and blown in loose. If you look in your attic and see gray or brown fill that looks like shredded newspaper, that is cellulose.",
      ],
    },
    {
      kind: "prose",
      title: "Cellulose or Fiberglass?",
      body: [
        "Both are installed to the same R-49 target in a North Carolina attic, and both get the same air sealing first on a full install. Cellulose is denser and heavier and packs tightly around obstructions. Fiberglass is lighter, and it is what we install most often.",
        "If your attic already has cellulose, or you simply prefer it, we blow cellulose. If anything about your attic points one way or the other, we tell you at the visit.",
      ],
      links: [{ href: "/services/blown-in-insulation", label: "Compare blown-in fiberglass and cellulose" }],
    },
    {
      kind: "steps",
      title: "How a Cellulose Job Goes",
      items: [
        ["Inspect and measure", "Tony reads the attic the way a home inspector would: what is up there now, how deep, whether it is dry, and where air is getting through the ceiling."],
        ["Remove, if needed", "Wet, matted or contaminated insulation comes out first. Dry insulation that is just too thin can usually stay, and the cellulose goes over it."],
        ["Air-seal the bypasses", "On a full install, we seal the gaps around lights, pipes and top plates before any cellulose goes in, at no extra charge. On a top-up over existing insulation, full air sealing may not be possible, and we say so up front."],
        ["Blow to depth and clean up", "We install to the bag count and minimum thickness on the manufacturer's coverage chart, check the depth across the attic, and bag and haul out the mess."],
      ],
    },
    {
      kind: "cost",
      title: "What Cellulose Costs",
      body: "Cellulose is priced per square foot installed, like any blown-in job. Attic size, what is already there, the target R-value, and whether old material comes out all move the number. See the price guide for Charlotte market ranges, then get a firm price in writing at the visit.",
    },
  ],
  faq: [
    {
      q: "Do you install cellulose insulation in Charlotte?",
      a: "Yes. Carolux installs loose-fill cellulose in attics across Charlotte and the surrounding North Carolina communities, in occupied homes, either over existing insulation or after the old material is removed. Air sealing is included on every full install, at no extra charge.",
    },
    {
      q: "Is cellulose or fiberglass better for an attic in North Carolina?",
      a: "Both reach the DOE-recommended R-49 for North Carolina attics when installed to the manufacturer's coverage chart. Cellulose is denser and packs tightly around obstructions; fiberglass is lighter. Either can be the right call, and Carolux installs both, so the recommendation follows what is in your attic now and what you prefer.",
    },
    {
      q: "Can cellulose be blown over existing insulation?",
      a: "Yes, as long as the existing insulation is dry and in reasonable shape. Cellulose can go over old fiberglass or old cellulose. If what is there now is wet, matted, or contaminated, it should be removed first. We check during the free visit and tell you which applies.",
    },
    {
      q: "How much does cellulose insulation cost?",
      a: "Cellulose is priced per square foot installed. Attic size, the insulation already there, the target R-value, and any removal all affect the total. The Carolux price guide lists Charlotte market ranges, and the free visit gets you a firm price in writing.",
      learnMore: true,
    },
  ],
  relatedTitle: "Cellulose Insulation Across the Charlotte Area",
  related:
    "Carolux installs cellulose and fiberglass attic insulation throughout Charlotte and the surrounding North Carolina communities.",
  relatedLinks: [
    { href: "/services/blown-in-insulation", label: "blown-in insulation" },
    { href: "/services/attic-insulation", label: "attic insulation" },
    { href: "/services/air-sealing", label: "air sealing" },
  ],
  ctaTitle: "Get a Free Attic Assessment",
  ctaBody:
    "We check what is in your attic, tell you whether it can stay, and put a firm price in writing.",
};

// ─── 404 page (app/not-found.js) ─────────────────────────────────────────────
// The estimate button goes to the homepage contact form, NOT /estimate: /estimate
// is the Meta-ad funnel and fires the pixel Lead event, so organic 404 traffic is
// kept out of it.
export const NOT_FOUND = {
  eyebrow: "Page not found",
  title: "That page isn't here.",
  body: "The link may be old or mistyped. Here's where most people are headed:",
  estimateCta: { label: "Book a free in-home estimate", href: "/estimate" },
  callLabel: "Call (704) 228-2729",
  links: [
    { label: "Attic insulation", href: "/services/attic-insulation" },
    { label: "Crawl space insulation", href: "/services/crawl-space-insulation" },
    { label: "What insulation costs in Charlotte", href: "/cost-guide" },
  ],
};
