import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import { CELLULOSE_PAGE as PAGE } from "../../lib/content";
import { C, ServiceContentPage, servicePageSchema } from "../../components/servicePageKit";

const BASE_URL = "https://caroluxinsulation.com";

// ISO date for schema freshness. Keep in sync with the visible "Last updated" byline
// (UPDATED_LABEL) and MODIFIED.servicePages in app/sitemap.js (WI-073). Bump only when
// the page copy really changes. All copy lives in content.js (CELLULOSE_PAGE).
const LAST_UPDATED = "2026-12-08";
const UPDATED_LABEL = "December 2026";

export const metadata = {
  title: PAGE.metaTitle,
  description: PAGE.metaDescription,
  alternates: { canonical: PAGE.slug },
  openGraph: {
    title: PAGE.metaTitle,
    description: PAGE.ogDescription,
    url: `${BASE_URL}${PAGE.slug}`,
    siteName: "Carolux Insulation",
    locale: "en_US",
    type: "article",
  },
};

const schema = servicePageSchema(PAGE, BASE_URL, LAST_UPDATED);

export default function CelluloseInsulationPage() {
  return (
    <>
      <Nav />
      <main id="main" style={{ backgroundColor: C.cream, color: C.navy }}>
        <ServiceContentPage page={PAGE} updated={UPDATED_LABEL} schema={schema} />
      </main>
      <Footer />
    </>
  );
}
