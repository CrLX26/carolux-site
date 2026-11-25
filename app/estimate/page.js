// /estimate: the landing page for Meta ad clicks. Server-rendered so the headline
// paints before any JavaScript arrives on a slow in-app browser; only the form is
// a client component.
import Image from "next/image";
import EstimateForm from "./EstimateForm";
import { Assurance } from "./bits";
import { ESTIMATE_FUNNEL as F, OWNERS } from "../lib/content";

const SOURCE_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

export default async function EstimatePage({ searchParams }) {
  const params = await searchParams;
  const one = (v) => (Array.isArray(v) ? v[0] : v);

  const service = one(params?.service) === "attic" || one(params?.service) === "crawl" ? one(params.service) : "";
  const intro = F.intro[service || "default"];

  // Only the five UTM keys travel with the lead; the server clips them again.
  const source = {};
  for (const k of SOURCE_KEYS) {
    const v = one(params?.[k]);
    if (typeof v === "string" && v.trim()) source[k] = v.trim().slice(0, 120);
  }

  return (
    <main id="main" className="ef-main">
      <section aria-labelledby="ef-title">
        <p className="ef-eyebrow">{F.eyebrow}</p>
        <h1 id="ef-title" className="ef-h1">{intro.title}</h1>
        <p className="ef-sub">{intro.sub}</p>

        <div className="ef-owners">
          <div className="ef-faces">
            {OWNERS.people.map((p) => (
              <Image key={p.name} src={p.photo} alt={p.name} width={52} height={52} priority />
            ))}
          </div>
          <p>
            <strong>{F.owners.caption}</strong>
            {F.owners.line}
          </p>
        </div>

        <Assurance className="ef-assure--desk" />
      </section>

      <div className="ef-panel">
        <EstimateForm service={service} source={source} />
      </div>
    </main>
  );
}
