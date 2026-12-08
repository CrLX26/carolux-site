import { SLUGS } from "./lib/cities";

const BASE_URL = "https://caroluxinsulation.com";

// WI-073: real per-page modified dates, NOT `new Date()`.
// Stamping every URL "modified now" on each deploy teaches Google to distrust
// our `lastmod` entirely. These mirror the `LAST_UPDATED` constants in the page
// files (and the visible "Last updated" bylines) — bump the matching entry here
// when a page's content actually changes.
const MODIFIED = {
  home: "2026-10-23",        // booking window 9-5 Mon-Sat; booking copy resynced
  costGuide: "2026-12-08",   // "Who Does the Work" card (SETTLED 12, owner 2026-12-04)
  services: "2026-12-08",    // hub: five services, SETTLED 12 wording (SERVICE_HUB)
  builders: "2026-10-01",    // cellulose both forms, no caveat (owner ruling)
  // Per page: each mirrors that page's LAST_UPDATED constant.
  servicePages: {
    "attic-insulation": "2026-12-08",       // card + FAQ to SETTLED 12 wording; blown-in/cellulose links
    "crawl-space-insulation": "2026-12-08", // real-job depth, barrier detail, inspection, removal, James Y.
    "air-sealing": "2026-06-13",
    "blown-in-insulation": "2026-12-08",    // new page (SEO brief 2026-12 ②)
    "cellulose-insulation": "2026-12-08",   // new page (SEO brief 2026-12 ③)
  },
  cities: "2026-06-12",      // app/[city]/page.js LAST_UPDATED
  privacy: "2026-11-23",     // §6 replaced: Meta pixel on /estimate only + GPC (WI-153)
  terms: "2026-06-15",       // TERMS_OF_SERVICE.lastUpdated
};

export default function sitemap() {
  const cityPages = SLUGS.map((slug) => ({
    url: `${BASE_URL}/${slug}`,
    lastModified: MODIFIED.cities,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const servicePages = Object.entries(MODIFIED.servicePages).map(([slug, lastModified]) => ({
    url: `${BASE_URL}/services/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: MODIFIED.home,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/services`,
      lastModified: MODIFIED.services,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...servicePages,
    {
      // Builder-facing. Indexable and in the sitemap, but deliberately NOT linked from
      // the main nav (homeowner-facing, and Nav.js is locked) — see BUILDER-PAGE-BRIEF.md.
      url: `${BASE_URL}/builders`,
      lastModified: MODIFIED.builders,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/cost-guide`,
      lastModified: MODIFIED.costGuide,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...cityPages,
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: MODIFIED.privacy,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms-of-service`,
      lastModified: MODIFIED.terms,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
