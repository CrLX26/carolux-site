// Shared server-rendered building blocks for the /services/* pages.
//
// The first three service pages (attic, crawl, air sealing) each carry ~800 lines of
// inline styles. New service pages are built from these pieces instead, and they
// reproduce those pages' look exactly (same tokens, type scale and spacing).
// Everything here is a server component: all text lands in the static HTML, and the
// FAQ uses native <details> so answers stay in the DOM when collapsed (SEO rule —
// never JS-gate an answer).
//
// No copy lives here. Every string comes from app/lib/content.js.
import Image from "next/image";
import Link from "next/link";
import { COMPANY, CRAWL_REVIEW, SERVICE_AREA, SERVICE_BYLINE } from "../lib/content";
import { AREA_LIST, CITY_LINKS } from "../lib/cities";

export const C = {
  cream: "#faf8f5",
  surface: "#fefdfb",
  navy: "#1a2b3c",
  teal: "#4a90a4",
  tealText: "#367488", // teal for text + white-text fills (WCAG AA 4.9:1 on cream)
  tealOnDark: "#7fb3c3", // teal for small text on navy bands (6.3:1 on #1a2b3c)
  ink: "#2c2c2c",
  inkSoft: "rgba(26,43,60,0.65)",
  border: "rgba(26,43,60,0.1)",
};

const h2Style = {
  fontFamily: "var(--font-cormorant)",
  fontSize: "clamp(1.5rem, 3vw, 2rem)",
  fontWeight: 400,
  marginBottom: "0.5rem",
};
const ledeStyle = {
  fontFamily: "var(--font-dm-sans)",
  fontSize: "0.95rem",
  color: C.inkSoft,
  lineHeight: 1.65,
  marginBottom: "2rem",
};
const bodyStyle = {
  fontFamily: "var(--font-dm-sans)",
  fontSize: "clamp(0.95rem, 1.1vw, 1.03rem)",
  color: C.ink,
  lineHeight: 1.78,
  margin: "0 0 1rem",
};
const inlineLink = {
  color: C.tealText,
  textDecoration: "none",
  fontWeight: 500,
  borderBottom: `1px solid ${C.teal}`,
};
const arrowLink = {
  display: "inline-block",
  fontFamily: "var(--font-dm-sans)",
  fontSize: "0.92rem",
  fontWeight: 500,
  color: C.tealText,
  textDecoration: "none",
  borderBottom: `1px solid ${C.teal}`,
  lineHeight: 1,
  paddingBottom: "2px",
};

// CSS that inline styles can't express (summary marker, hover). One copy per page.
export function KitStyles() {
  return (
    <style>{`
      .carolux-svc-faq details summary { list-style: none; }
      .carolux-svc-faq details summary::-webkit-details-marker { display: none; }
      .carolux-svc-faq details[open] .faq-indicator { transform: rotate(45deg); }
      .carolux-svc-faq .faq-indicator { transition: transform 240ms ease; display: inline-block; }
      .carolux-cta-btn { transition: background-color 160ms ease, transform 120ms ease; }
      .carolux-cta-btn:hover { background-color: #3d7d90; transform: translateY(-1px); }
      .carolux-city-link { transition: color 140ms ease; }
      .carolux-city-link:hover { color: #3d7d90; }
    `}</style>
  );
}

// Section wrapper. `band` = full-width surface band with hairlines (alternating rhythm).
export function Section({ band = false, children }) {
  const inner = (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: "5rem 1.5rem" }}>{children}</div>
  );
  if (!band) return <section>{inner}</section>;
  return (
    <section
      style={{
        backgroundColor: C.surface,
        borderTop: `1px solid ${C.border}`,
        borderBottom: `1px solid ${C.border}`,
      }}
    >
      {inner}
    </section>
  );
}

export function H2({ children }) {
  return <h2 style={h2Style}>{children}</h2>;
}

export function Lede({ children }) {
  return <p style={ledeStyle}>{children}</p>;
}

export function Body({ paragraphs }) {
  return paragraphs.map((p, i) => (
    <p key={i} style={{ ...bodyStyle, marginBottom: i === paragraphs.length - 1 ? 0 : "1rem" }}>
      {p}
    </p>
  ));
}

export function LinkRow({ links }) {
  if (!links?.length) return null;
  return (
    <p style={{ margin: "1.4rem 0 0", display: "flex", flexWrap: "wrap", gap: "0.9rem 1.6rem" }}>
      {links.map((l) => (
        <Link key={l.href} href={l.href} style={arrowLink}>
          {l.label} →
        </Link>
      ))}
    </p>
  );
}

// Title + description rows with hairlines (the "What's included" pattern).
export function ItemList({ items }) {
  return (
    <div style={{ borderTop: `1px solid ${C.border}` }}>
      {items.map(([title, desc]) => (
        <div key={title} style={{ borderBottom: `1px solid ${C.border}`, padding: "1.4rem 0" }}>
          <p
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontWeight: 600,
              color: C.navy,
              margin: "0 0 0.35rem",
              fontSize: "0.97rem",
            }}
          >
            {title}
          </p>
          <p
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: "0.9rem",
              color: C.inkSoft,
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            {desc}
          </p>
        </div>
      ))}
    </div>
  );
}

// Numbered steps (the "How a job works" pattern).
export function Steps({ items }) {
  return (
    <ol style={{ borderTop: `1px solid ${C.border}`, listStyle: "none", padding: 0, margin: 0 }}>
      {items.map(([title, desc], i) => (
        <li
          key={title}
          style={{
            borderBottom: `1px solid ${C.border}`,
            padding: "1.5rem 0",
            display: "grid",
            gridTemplateColumns: "2.5rem 1fr",
            gap: "1rem",
            alignItems: "start",
          }}
        >
          <span
            aria-hidden="true"
            style={{
              fontFamily: "var(--font-label)",
              fontSize: "0.72rem",
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: C.tealText,
              paddingTop: "3px",
            }}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <p
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontWeight: 600,
                color: C.navy,
                margin: "0 0 0.3rem",
                fontSize: "0.97rem",
              }}
            >
              {title}
            </p>
            <p
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontSize: "0.9rem",
                color: C.inkSoft,
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              {desc}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

// Two side-by-side material columns; stacks on narrow screens.
export function Compare({ columns }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
        gap: "1.2rem",
      }}
    >
      {columns.map((col) => (
        <div
          key={col.title}
          style={{
            border: `1px solid ${C.border}`,
            borderTop: `2px solid ${C.teal}`,
            borderRadius: "4px",
            background: C.cream,
            padding: "1.4rem 1.5rem",
          }}
        >
          <h3
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontWeight: 600,
              fontSize: "1rem",
              color: C.navy,
              margin: "0 0 0.5rem",
            }}
          >
            {col.title}
          </h3>
          <p
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: "0.92rem",
              color: C.inkSoft,
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            {col.body}
          </p>
          {col.link && (
            <Link href={col.link.href} style={{ ...arrowLink, marginTop: "0.9rem", fontSize: "0.86rem" }}>
              {col.link.label} →
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}

// Real job photos with captions. Lazy, sized, non-identifying images only.
export function PhotoGrid({ photos }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
        gap: "1.6rem 1.2rem",
        alignItems: "start",
      }}
    >
      {/* Landscape shots span the full row; portraits pair up beneath. */}
      {photos.map((p) => (
        <figure
          key={p.src}
          style={{ margin: 0, gridColumn: p.width > p.height ? "1 / -1" : undefined }}
        >
          <Image
            src={p.src}
            width={p.width}
            height={p.height}
            sizes={p.width > p.height ? "(max-width: 800px) 92vw, 712px" : "(max-width: 800px) 92vw, 350px"}
            alt={p.alt}
            loading="lazy"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              borderRadius: "4px",
              border: `1px solid ${C.border}`,
            }}
          />
          <figcaption
            style={{
              fontFamily: "var(--font-dm-sans)",
              fontSize: "0.84rem",
              color: C.inkSoft,
              lineHeight: 1.6,
              marginTop: "0.6rem",
            }}
          >
            {p.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

// A single verbatim Google review. Deliberately NO Review/AggregateRating markup
// (Google self-serving review policy) — see the REVIEWS block in content.js.
export function ReviewQuote({ review = CRAWL_REVIEW, linkLabel }) {
  return (
    <figure style={{ margin: 0 }}>
      <span
        aria-hidden="true"
        style={{
          display: "block",
          fontFamily: "var(--font-cormorant)",
          fontSize: "clamp(56px, 7vw, 76px)",
          lineHeight: 0.7,
          height: "0.45em",
          color: C.tealText,
        }}
      >
        &ldquo;
      </span>
      <blockquote style={{ margin: "1rem 0 0" }}>
        {review.paragraphs.map((p, i) => (
          <p
            key={i}
            style={{
              fontFamily: "var(--font-cormorant)",
              fontStyle: "italic",
              fontSize: "clamp(1.15rem, 1.6vw, 1.35rem)",
              lineHeight: 1.55,
              letterSpacing: "-0.01em",
              color: C.navy,
              margin: i === 0 ? 0 : "0.9rem 0 0",
            }}
          >
            {p}
          </p>
        ))}
      </blockquote>
      <figcaption style={{ marginTop: "1.4rem" }}>
        <span
          style={{
            display: "block",
            fontFamily: "var(--font-label)",
            fontSize: "13px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: C.navy,
          }}
        >
          {review.name}
        </span>
        <span
          style={{
            display: "block",
            marginTop: "4px",
            fontFamily: "var(--font-dm-sans)",
            fontSize: "0.9rem",
            color: C.inkSoft,
          }}
        >
          {review.source}
        </span>
      </figcaption>
      {linkLabel && (
        <a
          href={COMPANY.googleBusiness}
          target="_blank"
          rel="noopener noreferrer"
          style={{ ...arrowLink, marginTop: "1.4rem", fontSize: "0.86rem" }}
        >
          {linkLabel} →
        </a>
      )}
    </figure>
  );
}

export function Byline({ updated }) {
  return (
    <p
      style={{
        fontFamily: "var(--font-dm-sans)",
        fontSize: "0.78rem",
        color: C.inkSoft,
        marginBottom: "1rem",
      }}
    >
      By <strong>{SERVICE_BYLINE.author}</strong>, {SERVICE_BYLINE.role} ·{" "}
      <span>Last updated {updated}</span>
    </p>
  );
}

export function Hero({ eyebrow, h1, lead, answer, trust, updated }) {
  return (
    <section style={{ maxWidth: 760, margin: "0 auto", padding: "7rem 1.5rem 3rem" }}>
      <p
        style={{
          fontFamily: "var(--font-label)",
          fontSize: "0.72rem",
          fontWeight: 700,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: C.tealText,
          marginBottom: "1.2rem",
        }}
      >
        {eyebrow}
      </p>
      <Byline updated={updated} />
      <h1
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
          fontWeight: 400,
          lineHeight: 1.15,
          marginBottom: "1.8rem",
        }}
      >
        {h1}
      </h1>
      {/* Quick-answer box — AI overview / featured snippet target */}
      <div
        style={{
          background: `${C.teal}14`,
          border: `1px solid ${C.border}`,
          borderRadius: "4px",
          padding: "1.4rem 1.6rem",
          marginBottom: "1.2rem",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-dm-sans)",
            fontSize: "clamp(1rem, 1.2vw, 1.08rem)",
            lineHeight: 1.75,
            color: C.ink,
            margin: 0,
          }}
        >
          <strong>{lead}</strong> {answer}
        </p>
      </div>
      <p
        style={{
          fontFamily: "var(--font-dm-sans)",
          fontSize: "0.88rem",
          color: C.inkSoft,
          lineHeight: 1.6,
        }}
      >
        {trust} Serving Charlotte and {SERVICE_AREA.cities.length - 1} surrounding NC communities.
      </p>
    </section>
  );
}

export function Faq({ title, items }) {
  return (
    <Section band>
      <h2 style={{ ...h2Style, marginBottom: "2rem" }}>{title}</h2>
      <div className="carolux-svc-faq" style={{ borderTop: `1px solid ${C.border}` }}>
        {items.map(({ q, a, learnMore }, i) => (
          <details key={q} open={i === 0} style={{ borderBottom: `1px solid ${C.border}` }}>
            <summary
              style={{
                fontFamily: "var(--font-dm-sans)",
                fontSize: "clamp(1.05rem, 1.35vw, 1.2rem)",
                fontWeight: 600,
                lineHeight: 1.4,
                color: C.navy,
                padding: "clamp(20px, 2.7vh, 28px) 0",
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "1rem",
              }}
            >
              {q}
              <span
                className="faq-indicator"
                aria-hidden="true"
                style={{ color: C.tealText, flexShrink: 0, fontSize: "1.4rem", lineHeight: 1, fontWeight: 400 }}
              >
                +
              </span>
            </summary>
            <div style={{ paddingBottom: "clamp(22px, 3vh, 32px)" }}>
              <p
                style={{
                  margin: 0,
                  maxWidth: "64ch",
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: "clamp(0.98rem, 1.1vw, 1.05rem)",
                  lineHeight: 1.72,
                  color: C.inkSoft,
                }}
              >
                {a}
              </p>
              {learnMore && (
                <Link href="/cost-guide" style={{ ...arrowLink, marginTop: "0.85rem", fontSize: "0.88rem" }}>
                  See full Charlotte price guide →
                </Link>
              )}
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}

// Related services + the 13-city mesh (service pages → every city page).
export function CityMesh({ title, text, links }) {
  return (
    <Section>
      <h2 style={{ ...h2Style, marginBottom: "1rem" }}>{title}</h2>
      <p style={{ ...bodyStyle, marginBottom: "1.2rem" }}>
        {text} Many homes also benefit from{" "}
        {links.map((l, i) => (
          <span key={l.href}>
            <Link href={l.href} style={inlineLink}>
              {l.label}
            </Link>
            {i < links.length - 2 ? ", " : i === links.length - 2 ? ", and " : ""}
          </span>
        ))}
        , assessed in the same free visit.
      </p>
      <p style={{ fontFamily: "var(--font-dm-sans)", fontSize: "1rem", lineHeight: 2, color: C.navy, margin: 0 }}>
        {AREA_LIST.map((c, i) => (
          <span key={c.name}>
            {c.slug ? (
            <a
              href={`/${c.slug}`}
              className="carolux-city-link"
              style={{ color: C.tealText, textDecoration: "none", fontWeight: 500 }}
            >
              {c.name}
            </a>
            ) : (
              <span>{c.name}</span>
            )}
            {i < AREA_LIST.length - 1 && <span style={{ color: C.inkSoft }}> · </span>}
          </span>
        ))}
      </p>
    </Section>
  );
}

export function CtaBand({ title, body }) {
  return (
    <section style={{ backgroundColor: C.navy, textAlign: "center" }}>
      <div style={{ maxWidth: 600, margin: "0 auto", padding: "5rem 1.5rem" }}>
        <h2
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
            fontWeight: 400,
            marginBottom: "1rem",
            color: C.cream,
          }}
        >
          {title}
        </h2>
        <p
          style={{
            fontFamily: "var(--font-dm-sans)",
            fontSize: "1rem",
            color: "rgba(250,248,245,0.72)",
            lineHeight: 1.7,
            maxWidth: 460,
            margin: "0 auto 2.2rem",
          }}
        >
          {body}
        </p>
        <a
          href={COMPANY.phoneHref}
          className="carolux-cta-btn"
          style={{
            display: "inline-block",
            backgroundColor: C.tealText,
            color: C.cream,
            fontFamily: "var(--font-label)",
            fontWeight: 700,
            fontSize: "0.92rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            padding: "1.1rem 2.8rem",
            borderRadius: "3px",
            textDecoration: "none",
          }}
        >
          Call {COMPANY.phone}
        </a>
        <p
          style={{
            fontFamily: "var(--font-dm-sans)",
            fontSize: "0.82rem",
            color: "rgba(250,248,245,0.62)",
            marginTop: "1.2rem",
          }}
        >
          Serving Charlotte and {SERVICE_AREA.cities.length - 1} surrounding NC communities
        </p>
        <p
          style={{
            fontFamily: "var(--font-dm-sans)",
            fontSize: "0.78rem",
            color: "rgba(250,248,245,0.62)",
            marginTop: "0.75rem",
          }}
        >
          <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>
            Carolux Insulation
          </Link>
          {" · "}
          <Link href="/cost-guide" style={{ color: "inherit", textDecoration: "none" }}>
            Charlotte Price Guide
          </Link>
        </p>
      </div>
    </section>
  );
}

// Renders a content-driven section from a page object's `sections` array.
export function ContentSection({ section, band }) {
  const s = section;
  return (
    <Section band={band}>
      <H2>{s.title}</H2>
      {s.lede && <Lede>{s.lede}</Lede>}
      {s.kind === "compare" && <Compare columns={s.columns} />}
      {s.kind === "items" && <ItemList items={s.items} />}
      {s.kind === "steps" && <Steps items={s.items} />}
      {s.kind === "prose" && (
        <div style={{ marginTop: s.lede ? 0 : "1rem" }}>
          <Body paragraphs={s.body} />
        </div>
      )}
      {s.kind === "cost" && (
        <>
          <p style={{ ...bodyStyle, marginTop: "1rem", marginBottom: "1.2rem" }}>{s.body}</p>
          <Link href="/cost-guide" style={arrowLink}>
            See the full Charlotte insulation price guide →
          </Link>
        </>
      )}
      <LinkRow links={s.links} />
    </Section>
  );
}

// Page schema for a content-driven service page: Service + FAQPage (derived from the
// SAME faq array the page renders) + BreadcrumbList. Provider references the single
// LocalBusiness @id (WI-072). No Review/AggregateRating, ever.
export function servicePageSchema(page, baseUrl, lastUpdated) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: page.serviceName,
        serviceType: page.serviceType,
        description: page.serviceDescription,
        provider: { "@id": `${baseUrl}/#business` },
        areaServed: CITY_LINKS.map((c) => ({ "@type": "City", name: `${c.name}, NC` })),
      },
      {
        "@type": "FAQPage",
        dateModified: lastUpdated,
        mainEntity: page.faq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
          { "@type": "ListItem", position: 2, name: "Services", item: `${baseUrl}/services` },
          { "@type": "ListItem", position: 3, name: page.breadcrumb, item: `${baseUrl}${page.slug}` },
        ],
      },
    ],
  };
}

// A whole content-driven service page (used by /services/blown-in-insulation and
// /services/cellulose-insulation). Nav and Footer are rendered by the route file.
export function ServiceContentPage({ page, updated, schema }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <KitStyles />
      <Hero
        eyebrow={page.eyebrow}
        h1={page.h1}
        lead={page.quickAnswerLead}
        answer={page.quickAnswer}
        trust={page.trust}
        updated={updated}
      />
      {page.sections.map((s, i) => (
        <ContentSection key={s.title} section={s} band={i % 2 === 0} />
      ))}
      <Faq title={`${page.breadcrumb} in Charlotte: Common Questions`} items={page.faq} />
      <CityMesh title={page.relatedTitle} text={page.related} links={page.relatedLinks} />
      <CtaBand title={page.ctaTitle} body={page.ctaBody} />
    </>
  );
}
