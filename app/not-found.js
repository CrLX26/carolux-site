import Nav from "./components/Nav";
import Footer from "./components/Footer";
import { COMPANY, NOT_FOUND } from "./lib/content";

// Server component. Next serves this with a real 404 status and adds noindex.
export const metadata = {
  title: "Page not found | Carolux Insulation",
};

const C = {
  cream: "#faf8f5",
  navy: "#1a2b3c",
  tealText: "#367488",
  ink: "#2c2c2c",
  inkSoft: "rgba(26,43,60,0.72)",
  border: "#d0cec8",
};

const button = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minHeight: "52px",
  padding: "16px 28px",
  borderRadius: "3px",
  fontFamily: "var(--font-label)",
  fontWeight: 600,
  fontSize: "14px",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  textDecoration: "none",
  textAlign: "center",
};

export default function NotFound() {
  const { eyebrow, title, body, estimateCta, callLabel, links } = NOT_FOUND;
  return (
    <>
      <Nav />
      <main id="main" style={{ background: C.cream, minHeight: "100svh" }}>
        <div
          style={{
            maxWidth: "640px",
            margin: "0 auto",
            padding: "clamp(132px, 20vh, 200px) clamp(24px, 6vw, 48px) clamp(72px, 12vh, 140px)",
          }}
        >
          <p
            style={{
              margin: "0 0 18px",
              fontFamily: "var(--font-label)",
              fontSize: "clamp(11px, 1vw, 13px)",
              fontWeight: 500,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: C.tealText,
            }}
          >
            {eyebrow}
          </p>
          <h1
            style={{
              margin: 0,
              fontFamily: "var(--font-cormorant)",
              fontWeight: 400,
              fontSize: "clamp(2.4rem, 6vw, 3.6rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.015em",
              color: C.navy,
            }}
          >
            {title}
          </h1>
          <p
            style={{
              margin: "20px 0 0",
              fontFamily: "var(--font-dm-sans)",
              fontSize: "clamp(1rem, 1.2vw, 1.1rem)",
              lineHeight: 1.65,
              color: C.inkSoft,
            }}
          >
            {body}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "32px" }}>
            <a href={estimateCta.href} style={{ ...button, background: C.tealText, color: "#ffffff" }}>
              {estimateCta.label}
            </a>
            <a
              href={COMPANY.phoneHref}
              style={{ ...button, color: C.tealText, border: `1.5px solid ${C.tealText}` }}
            >
              {callLabel}
            </a>
          </div>

          <ul
            style={{
              listStyle: "none",
              margin: "40px 0 0",
              padding: "24px 0 0",
              borderTop: `1px solid ${C.border}`,
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    minHeight: "44px",
                    fontFamily: "var(--font-dm-sans)",
                    fontSize: "1.05rem",
                    fontWeight: 500,
                    color: C.tealText,
                    textDecoration: "underline",
                    textUnderlineOffset: "4px",
                  }}
                >
                  {l.label} →
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
