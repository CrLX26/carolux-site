// /estimate funnel shell. Two jobs, both scoped to this route tree by
// construction:
//  1. noindex for /estimate and every child (brief S7). These are ad landing
//     pages, not search pages; they are also left out of app/sitemap.js. Not
//     disallowed in robots.txt on purpose: a disallow stops crawlers from ever
//     seeing this noindex, so an externally linked URL could still get indexed.
//  2. The ONLY place the Meta pixel mounts on the site. Privacy policy §6
//     (Variant A) depends on that; see app/estimate/MetaPixel.js.
import MetaPixel from "./MetaPixel";

export const metadata = {
  title: "Free in-home estimate | Carolux Insulation",
  robots: { index: false, follow: false },
};

export default function EstimateLayout({ children }) {
  return (
    <>
      {children}
      <MetaPixel />
    </>
  );
}
