import { COMPANY, SERVICES, PROCESS, SERVICE_AREA } from "./content";
import { FAQ } from "./faq";

const BASE_URL = "https://caroluxinsulation.com";

// Flip to true ONLY once the visible FAQ section is rendered on the page.
// FAQPage schema without matching on-page content violates Google's structured
// data guidelines, so the FAQ node stays out of the graph until then.
const FAQ_SECTION_LIVE = true;

// Schema is a DERIVED VIEW of content.js — service/process text comes straight
// from the approved on-page copy, so structured data always mirrors what's
// visible (Google's requirement) and stays inside the legal guardrails without
// a second place to maintain.

const areaServed = SERVICE_AREA.cities.map((city) => ({
  "@type": "City",
  name: `${city}, NC`,
}));

// Service-area business: we intentionally omit a street address (no public
// storefront) and lean on `areaServed` + locality — the schema.org-recommended
// shape for a business that travels to the customer.
const business = {
  "@type": "LocalBusiness",
  "@id": `${BASE_URL}/#business`,
  // Public name matches the citation canon (GBP, Yelp, Bing): "Carolux Insulation". The
  // registered entity stays in legalName. SEO lane handoff 2026-12-24, item 3.
  name: "Carolux Insulation",
  legalName: COMPANY.name,
  description:
    "Owner-operated insulation company serving Charlotte, Gastonia, and the surrounding North Carolina Piedmont. Blown-in attic insulation, fiberglass batt, crawl space insulation and vapor barriers, plus air sealing on every full install. Fully insured; 5-year workmanship guarantee.",
  url: BASE_URL,
  telephone: "+17042282729",
  email: COMPANY.email,
  image: `${BASE_URL}/images/house-thermal4.webp`,
  priceRange: "$$",
  founder: [
    { "@type": "Person", name: "Tony Kermis" },
    { "@type": "Person", name: "Juan Gonzalez" },
  ],
  // WHERE THE BUSINESS IS, not where it works. Corrected 2026-09-30 on the owner's word:
  // Carolux Insulation LLC is registered in GASTONIA. This previously said Charlotte with
  // uptown Charlotte coordinates, which disagreed with the Google Business Profile, whose
  // pin sits in Gaston County and cannot be moved without video re-verification.
  //
  // This does NOT reduce Charlotte targeting, and the owner's "we want Charlotte mentioned
  // because it's the centre of our service range" is satisfied elsewhere by design:
  // `areaServed` below lists every city we cover INCLUDING Charlotte, the page titles and
  // H1s are Charlotte-led, and 13 city pages target it. addressLocality answers "where are
  // you"; areaServed answers "where do you work". Conflating them is what made this wrong.
  //
  // Coordinates are GASTONIA CITY CENTRE, deliberately not the registered street address —
  // this is a hidden-address service-area business and the owners' address is not published.
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gastonia",
    addressRegion: "NC",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 35.2621,
    longitude: -81.1873,
  },
  areaServed,
  knowsAbout: [
    "Blown-in attic insulation",
    "Fiberglass batt insulation",
    "Crawl space insulation & vapor barrier",
    "Vapor barriers",
    "Air sealing",
    "Home energy efficiency",
    "R-49 insulation for North Carolina",
  ],
  sameAs: [
    COMPANY.instagram,
    COMPANY.facebook,
    COMPANY.googleBusiness,
    COMPANY.nextdoor,
    COMPANY.yelp,
  ],
  // WI-074(a): real business hours, owner-confirmed 2026-08-13. These are the hours the
  // BUSINESS is reachable and operating (the line is answered and installs run with advance
  // notice) — NOT the narrower in-home ASSESSMENT window, which lives in cal.com only.
  // That distinction matters: Google renders "Open now / Closed" from this field, so
  // encoding the assessment window here would show Carolux "Closed" every weekday
  // afternoon while competitors show "Open". Market baseline is Mon-Fri 8-5, closed
  // weekends (ABS, Koala, Austin, Standard Insulating), so Mon-SAT 7-6 is a genuine edge.
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "07:00",
      closes: "18:00",
    },
  ],
  // TODO (legitimate signals to add later — do NOT fabricate):
  //  - aggregateRating / review: only with genuine Google reviews
  //    (self-applied star ratings violate Google's policy and risk penalties)
};

// One Service node per offering, mirroring the visible Services section. Each
// back-references the business as provider so AI engines and Google tie the
// service to the entity and its service area.
const serviceSchemas = SERVICES.map((service) => ({
  "@type": "Service",
  name: service.title,
  serviceType: service.title,
  description: service.description,
  provider: { "@id": `${BASE_URL}/#business` },
  areaServed,
}));

// The visible 4-step Process section as a HowTo — strong extractable structure
// for "how does an insulation job work?" style AI queries.
const howToSchema = {
  "@type": "HowTo",
  name: "How a Carolux insulation project works",
  description:
    "Carolux's four-step process for every attic and crawl space job, from on-site assessment to the final walkthrough.",
  step: PROCESS.steps.map((step, index) => ({
    "@type": "HowToStep",
    position: index + 1,
    name: step.title,
    text: step.description,
  })),
};

// FAQPage built from the visible FAQ content (app/lib/faq.js). Included in the
// graph only when the on-page FAQ section is live (see FAQ_SECTION_LIVE).
const faqPage = {
  "@type": "FAQPage",
  mainEntity: FAQ.items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

// Sitewide JSON-LD graph, injected once in layout.js on EVERY page: the business entity
// and its services only. Page-specific nodes live with their page.
export const schemaGraph = {
  "@context": "https://schema.org",
  "@graph": [business, ...serviceSchemas],
};

// Homepage-only graph (app/page.js). The HowTo and FAQPage mirror sections only the
// homepage renders; in the sitewide graph they put a second, non-visible FAQPage on every
// city and service page (SEO lane handoff 2026-12-24, item 2).
export const homeSchemaGraph = {
  "@context": "https://schema.org",
  "@graph": [howToSchema, ...(FAQ_SECTION_LIVE ? [faqPage] : [])],
};

// Kept for back-compat / standalone use.
export const localBusinessSchema = {
  "@context": "https://schema.org",
  ...business,
};
