"use client";

// /estimate/book: only a server-qualified visitor gets here. Two measurement
// events live on this page and nowhere else:
//   Lead      once per qualified submission, on arrival. The campaign optimises
//             for this. Guarded by leadFiredFor so a refresh can't count twice.
//   Schedule  when Cal.com's embed reports bookingSuccessfulV2. Measurement
//             only, and it means "booked", not "confirmed". Whether the event
//             fires on our Cal.com plan is UNVERIFIED until one real booking on
//             a preview URL; if it never fires, Schedule simply never sends.
// Both are no-ops while the pixel is dark or the visitor sends GPC.

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckIcon } from "../../components/sectionKit";
import { COMPANY, ESTIMATE_FUNNEL as F } from "../../lib/content";
import { useFunnel, updateFunnel, trackLead, trackSchedule } from "../funnel";
import { Assurance } from "../bits";
import HeardFrom from "../HeardFrom";

const CAL_NS = "estimate";
const CAL_LINK = COMPANY.bookingUrl.replace(/^https:\/\/cal\.com\//, "");

// Cal.com's published vanilla embed loader, unchanged apart from formatting.
// No npm package: one script from app.cal.com, loaded only on this page.
function loadCal() {
  (function (C, A, L) {
    const p = function (a, ar) { a.q.push(ar); };
    const d = C.document;
    C.Cal = C.Cal || function () {
      const cal = C.Cal;
      const ar = arguments;
      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        d.head.appendChild(d.createElement("script")).src = A;
        cal.loaded = true;
      }
      if (ar[0] === L) {
        const api = function () { p(api, arguments); };
        const namespace = ar[1];
        api.q = api.q || [];
        if (typeof namespace === "string") {
          cal.ns[namespace] = cal.ns[namespace] || api;
          p(cal.ns[namespace], ar);
          p(cal, ["initNamespace", namespace]);
        } else p(cal, ar);
        return;
      }
      p(cal, ar);
    };
  })(window, "https://app.cal.com/embed/embed.js", "init");
}

export default function BookClient() {
  const funnel = useFunnel();
  const router = useRouter();
  const result = funnel?.result;
  const qualified = result?.qualified === true;

  // Nobody lands here without a qualified verdict from the server. `undefined`
  // is "not read yet" (first render), never a reason to redirect.
  useEffect(() => {
    if (funnel === undefined) return;
    if (!qualified) router.replace("/estimate");
  }, [funnel, qualified, router]);

  // Lead: once per eventId.
  useEffect(() => {
    if (!qualified || !result.eventId || funnel.leadFiredFor === result.eventId) return;
    if (trackLead(result.eventId)) updateFunnel({ leadFiredFor: result.eventId });
  }, [qualified, result?.eventId, funnel?.leadFiredFor]);

  if (!qualified) return <main id="main" className="ef-main ef-single" aria-busy="true" />;

  return (
    <main id="main" className="ef-main ef-single">
      <section aria-labelledby="ef-title">
        <p className="ef-eyebrow">{F.book.eyebrow}</p>
        <h1 id="ef-title" className="ef-h1" style={{ fontSize: "clamp(30px, 7.6vw, 46px)" }}>{F.book.title}</h1>
        <p className="ef-sub">{F.book.sub}</p>

        {funnel.booked && (
          <p className="ef-booked" role="status">
            <CheckIcon size={20} />
            {F.book.booked}
          </p>
        )}

        <Calendar name={funnel.name} phone={funnel.phone} submissionId={funnel.submissionId} eventId={result.eventId} />

        <p className="ef-talk">
          {F.book.fallback}
          <a href={COMPANY.phoneHref}>{F.callCta} {COMPANY.phone}</a>
        </p>
        <HeardFrom funnel={funnel} />
        <Assurance />
      </section>
    </main>
  );
}

function Calendar({ name, phone, submissionId, eventId }) {
  const hostRef = useRef(null);
  const eventRef = useRef(eventId);
  const [ready, setReady] = useState(false);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    eventRef.current = eventId;
  }, [eventId]);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || el.dataset.cal) return; // dev StrictMode runs effects twice; one iframe only
    el.dataset.cal = "1";

    loadCal();
    const Cal = window.Cal;
    Cal("init", CAL_NS, { origin: "https://cal.com" });
    const cal = Cal.ns[CAL_NS];
    cal("inline", {
      elementOrSelector: el,
      calLink: CAL_LINK,
      layout: "month_view",
      config: {
        name: name || "",
        // Prefills the event's required phone field so a qualified visitor does not
        // type it twice. Cal.com wants E.164; anything that isn't a clean US number
        // is left blank and the visitor types it as before.
        attendeePhoneNumber: toE164(phone),
        // Rides along on the booking so a phase-2 Cal.com webhook can join it to
        // the lead row. Unverified on our plan; harmless if Cal.com ignores it.
        "metadata[submissionId]": submissionId || "",
        theme: "light",
      },
    });
    cal("ui", {
      theme: "light",
      hideEventTypeDetails: false,
      layout: "month_view",
      cssVarsPerTheme: { light: { "cal-brand": "#4a90a4" } },
    });
    cal("on", { action: "linkReady", callback: () => setReady(true) });
    cal("on", {
      action: "bookingSuccessfulV2",
      callback: () => {
        trackSchedule(eventRef.current);
        updateFunnel({ booked: true });
      },
    });

    const t = setTimeout(() => setSlow(true), 12000);
    return () => clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="ef-cal">
      <div ref={hostRef} className="ef-cal-frame" />
      <div className="ef-skel" data-gone={ready ? "true" : "false"} aria-hidden={ready}>
        <span className="ef-sr" role="status">{ready ? "" : F.book.loading}</span>
        <i style={{ width: "46%", height: 18 }} />
        <i style={{ width: "30%", height: 14, marginTop: 10 }} />
        <div className="ef-skel-grid">
          {Array.from({ length: 35 }, (_, i) => <i key={i} />)}
        </div>
        {slow && !ready && (
          <p className="ef-talk" style={{ marginTop: 24 }}>
            {F.book.slow}
            <a href={COMPANY.bookingUrl} target="_blank" rel="noopener noreferrer">{F.book.openCal}</a>
          </p>
        )}
      </div>
    </div>
  );
}

// "(704) 555-0100" -> "+17045550100". US only; returns "" for anything else.
function toE164(phone) {
  let d = String(phone || "").replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
  return d.length === 10 ? `+1${d}` : "";
}
