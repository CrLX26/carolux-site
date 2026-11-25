// /estimate funnel shell. Three jobs, all scoped to this route tree by
// construction:
//  1. noindex for /estimate and every child (brief S7). These are ad landing
//     pages, not search pages; they are also left out of app/sitemap.js. Not
//     disallowed in robots.txt on purpose: a disallow stops crawlers from ever
//     seeing this noindex, so an externally linked URL could still get indexed.
//  2. The ONLY place the Meta pixel mounts on the site. Privacy policy §6
//     (Variant A) depends on that; see app/estimate/MetaPixel.js.
//  3. A slim header (wordmark + tap-to-call) instead of the site Nav. Ad traffic
//     gets one job on screen; the phone number is the only way out, on purpose.
import "./estimate.css";
import MetaPixel from "./MetaPixel";
import { PhoneIcon } from "../components/sectionKit";
import { COMPANY, ESTIMATE_FUNNEL as F } from "../lib/content";

export const metadata = {
  title: "Free in-home estimate | Carolux Insulation",
  robots: { index: false, follow: false },
};

export default function EstimateLayout({ children }) {
  return (
    <div className="ef">
      <header className="ef-head">
        <span className="ef-mark" aria-label="Carolux Insulation">
          <b>Carolux</b>
          <span>Insulation</span>
        </span>
        <a className="ef-call" href={COMPANY.phoneHref}>
          <PhoneIcon size={17} />
          <span>{COMPANY.phone}</span>
        </a>
      </header>

      {children}

      <footer className="ef-foot">
        {F.footer} ·{" "}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full load on purpose: unloads the Meta pixel (MetaPixel.js, guarantee 4) */}
        <a href="/privacy-policy">{F.privacyLabel}</a>
      </footer>
      <MetaPixel />
    </div>
  );
}
