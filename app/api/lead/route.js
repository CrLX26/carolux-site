import { Resend } from "resend";
import { after } from "next/server";
import { qualify } from "../../lib/qualify";

// Server-only route handler. The RESEND_API_KEY never reaches the browser; this
// is the entire security premise of the form (see memory: lead-capture-infra-decision).
// Reuses the same Resend account + verified sender as carolux-tools.
export const runtime = "nodejs";

const TO   = "team@caroluxinsulation.com";
const FROM = "Carolux Insulation <team@caroluxinsulation.com>";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Best-effort per-IP throttle. Serverless instances each hold their own Map, so
// this is a soft cap (the honeypot does the heavy lifting against bots); good
// enough for launch, swap to Upstash/KV if abuse shows up.
const HITS = new Map();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 6;
function rateLimited(ip) {
  const now = Date.now();
  const recent = (HITS.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  HITS.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

// Escape every user-supplied value before it lands in the email HTML — prevents
// HTML/header injection, the one real contact-form risk.
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]),
  );
const clip = (s = "", n = 2000) => String(s ?? "").slice(0, n);

// Lead emails are read on a phone (owner, 2026-12-17). Each label sits on its
// own line ABOVE its value, values are 16px, and every value wraps, so nothing
// can widen the email and make the phone shrink it.
const WRAP = "word-break:break-word;overflow-wrap:anywhere;";
function row(label, value) {
  if (!value) return "";
  return `<div style="padding:10px 0;border-bottom:1px solid #efebe3;">
    <div style="color:#6b7a86;font:600 12px/1.4 Arial,sans-serif;text-transform:uppercase;letter-spacing:.06em;margin:0 0 3px;">${esc(label)}</div>
    <div style="color:#1a2b3c;font:400 16px/1.5 Arial,sans-serif;${WRAP}">${esc(value).replace(/\n/g, "<br>")}</div>
  </div>`;
}

// The consent record (WI-041 / WI-155) goes at the BOTTOM in small type. Its
// content is unchanged and never trimmed: only the size and the wrapping differ,
// so a long user-agent string wraps instead of widening the email.
function proofRow(label, value) {
  if (!value) return "";
  return `<div style="padding:6px 0;">
    <div style="color:#8a96a0;font:600 11px/1.4 Arial,sans-serif;text-transform:uppercase;letter-spacing:.06em;margin:0 0 2px;">${esc(label)}</div>
    <div style="color:#5a6873;font:400 13px/1.5 Arial,sans-serif;${WRAP}">${esc(value).replace(/\n/g, "<br>")}</div>
  </div>`;
}

function shell(kicker, rows, proof = "") {
  const proofBlock = proof
    ? `<div style="margin:14px 0 0;padding:10px 0 0;border-top:2px solid #e7e3da;">
        <div style="color:#8a96a0;font:600 11px/1.4 Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;margin:0 0 2px;">Consent record</div>
        ${proof}
      </div>`
    : "";
  return `<div style="background:#faf8f5;padding:12px;">
    <div style="max-width:560px;margin:0 auto;background:#fefdfb;border:1px solid #e7e3da;border-radius:6px;overflow:hidden;">
      <div style="background:#1a2b3c;padding:16px 18px;">
        <span style="color:#7fb3c3;font:600 12px/1.3 Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;">${esc(kicker)}</span>
      </div>
      <div style="padding:6px 18px 16px;">${rows}${proofBlock}</div>
    </div>
  </div>`;
}

// "Source" line: which form, plus the ad tag in plain words. The raw tag is
// always shown in brackets, so a name mapping can never hide what came in.
const META_SOURCES = new Set(["facebook", "fb", "instagram", "ig", "meta", "an", "msg"]);
function sourceLabel(where, src = {}) {
  const s = src.utm_source;
  if (!s) return `${where}, no ad tag`;
  const lower = s.toLowerCase();
  const name = META_SOURCES.has(lower) ? "Meta ad" : lower === "yelp" ? "Yelp" : lower === "google" ? "Google" : s;
  const raw = Object.entries(src).map(([k, v]) => `${k}=${v}`).join(", ");
  return `${where}, ${name}${src.utm_content ? ` ${src.utm_content}` : ""} (${raw})`;
}

// Where a homepage-style form was sent from, read off the referer the browser
// already sends. Its query string also carries any UTM tag the page was opened with.
// If the visitor moved pages since landing, the form sends the tag it remembered
// (app/lib/utm.js) as body.source; the referer's own tag still wins when present.
function refererInfo(req, body) {
  try {
    const u = new URL(req.headers.get("referer") || "");
    const src = {};
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
      const v = clip(u.searchParams.get(k) || "", 120).trim();
      if (v) src[k] = v;
    }
    return { path: u.pathname, src: Object.keys(src).length ? src : funnelSource(body?.source) };
  } catch {
    return { path: "", src: funnelSource(body?.source) };
  }
}
const pageLabel = (path, form) =>
  path === "/" ? `Homepage ${form}` : path ? `${form[0].toUpperCase()}${form.slice(1)} on ${path}` : `${form[0].toUpperCase()}${form.slice(1)} (page unknown)`;

// Homeowner auto-reply — an instant, honest confirmation to the LEAD's own inbox so a
// visitor (especially from paid ads) knows the form worked. Brand-safe copy: owner-operated,
// "insured" (never "licensed"), 5-year workmanship guarantee, no exact-$ savings promises.
function autoReplyHtml(name) {
  const hi = name ? `Hi ${esc(name)},` : "Hi there,";
  return `<div style="background:#faf8f5;padding:28px;">
    <div style="max-width:520px;margin:0 auto;background:#fefdfb;border:1px solid #e7e3da;border-radius:6px;overflow:hidden;">
      <div style="background:#1a2b3c;padding:20px 28px;">
        <span style="color:#faf8f5;font:600 18px/1.2 Georgia,serif;letter-spacing:.04em;">Carolux Insulation</span>
      </div>
      <div style="padding:28px;color:#1a2b3c;font:400 15px/1.7 Arial,sans-serif;">
        <p style="margin:0 0 16px;">${hi}</p>
        <p style="margin:0 0 16px;">Thanks for reaching out. We've got your request, and an owner (Tony or Juan) will get back to you personally, usually within a few hours, to set up your free in-home assessment.</p>
        <p style="margin:0 0 16px;">Want to talk sooner? Call or text us anytime at <a href="tel:+17042282729" style="color:#4a90a4;text-decoration:none;">(704) 228-2729</a>.</p>
        <p style="margin:0 0 20px;color:#6b7a86;font-size:13px;line-height:1.6;">Owner-operated and fully insured, with a 5-year workmanship guarantee on every job. Serving the greater Charlotte and Gastonia area.</p>
        <p style="margin:0;color:#6b7a86;font-size:13px;">— The Carolux Insulation team</p>
      </div>
    </div>
    <p style="max-width:520px;margin:12px auto 0;color:#a8a29a;font:400 11px/1.5 Arial,sans-serif;text-align:center;">Automated confirmation that we received your request. Just reply to this email to reach us.</p>
  </div>`;
}

export async function POST(req) {
  if (!process.env.RESEND_API_KEY) {
    return Response.json({ error: "Email service is not configured yet." }, { status: 503 });
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  if (rateLimited(ip)) {
    return Response.json(
      { error: "That's a few too many tries. Give it a minute, or just call us." },
      { status: 429 },
    );
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: a real person never fills the hidden "company" field. Drop silently
  // and report success so the bot learns nothing.
  if (clip(body?.company, 100).trim()) {
    return Response.json({ ok: true });
  }

  if (body?.type === "funnel-1") return funnelStep1(body, req, ip);
  if (body?.type === "funnel-2") return funnelStep2(body);
  if (body?.type === "funnel-heard") return funnelHeard(body);

  const type = body?.type === "estimate" ? "estimate" : "contact";
  let subject, html, replyTo, leadName = "";

  if (type === "estimate") {
    const email = clip(body?.email, 200).trim();
    if (!EMAIL_RE.test(email)) {
      return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    replyTo = email;
    subject = `Estimate request: ${email}`;
    const ref = refererInfo(req, body);
    html = shell(
      "New estimate request",
      row("Source", sourceLabel(pageLabel(ref.path, "savings calculator"), ref.src)) +
        row("Email", email) +
        row("Monthly bill", body?.bill ? `$${clip(body.bill, 20)}/mo` : "") +
        row("Attic now", clip(body?.insulation, 60)) +
        row("Est. savings", clip(body?.estimateRange, 80)),
    );
  } else {
    const name = clip(body?.name, 120).trim();
    const phone = clip(body?.phone, 40).trim();
    if (!name || !phone) {
      return Response.json({ error: "Name and phone are required." }, { status: 400 });
    }
    const maybeEmail = clip(body?.email, 200).trim();
    replyTo = EMAIL_RE.test(maybeEmail) ? maybeEmail : undefined;
    leadName = name;
    subject = `${textFlag(body?.smsConsent === true)} · Free estimate request: ${name}`;

    // WI-041: TCPA consent record. Capture the boolean (incl. false), the exact versioned text shown,
    // and server-side proof (timestamp, IP, user-agent, source URL). This email IS the record until a
    // durable private store lands (gated on the WI-014 storage decision). COMPANY.smsEnabled stays
    // false, so nothing is actually texted — this only captures consent ahead of an SMS launch.
    const smsConsent = body?.smsConsent === true;
    const ua = clip(req.headers.get("user-agent") || "", 400);
    const sourceUrl = clip(req.headers.get("referer") || req.headers.get("origin") || "", 300);
    const consentLine = smsConsent
      ? `YES — opted in (${clip(body?.consentVersion, 40) || "unversioned"} · ${clip(body?.consentScope, 60) || "n/a"})`
      : "No — not opted in (do not text)";
    const consentProof = `${new Date().toISOString()} · IP ${ip} · ${sourceUrl || "no-referer"} · ${ua || "no-ua"}`;

    const ref = refererInfo(req, body);
    html = shell(
      "New estimate request",
      row("Source", sourceLabel(pageLabel(ref.path, "form"), ref.src)) +
        row("Name", name) +
        row("Phone", phone) +
        row("Address", clip(body?.address, 200)) +
        row("Details", clip(body?.message, 4000)) +
        row("SMS consent", consentLine),
      (smsConsent ? proofRow("Consent text", clip(body?.consentText, 1000)) : "") +
        proofRow("Consent proof", consentProof),
    );
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: FROM,
      to: TO,
      subject,
      html,
      replyTo: replyTo || undefined,
    });
    if (error) {
      return Response.json({ error: "We couldn't send that right now." }, { status: 502 });
    }
    // Homeowner auto-reply — instant confirmation to the lead's own inbox. Best-effort:
    // an auto-reply failure must NOT fail the lead (which already reached team@). Fires
    // whenever we have the lead's email (always for estimate; contact only if provided).
    if (replyTo) {
      try {
        await resend.emails.send({
          from: FROM,
          to: replyTo,
          subject: "We got your request — Carolux Insulation",
          html: autoReplyHtml(leadName),
          replyTo: TO,
        });
      } catch { /* team@ notification already succeeded; ignore */ }
    }
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "We couldn't send that right now." }, { status: 500 });
  }
}

// ── /estimate funnel (brief 2026-11-23) ──────────────────────────────────────
// Two calls per lead. Step 1 (name + phone) is saved the moment it arrives, so a
// visitor who abandons step 2 is still a lead. Step 2 carries the three
// qualifying answers; the verdict is computed HERE and returned, so the browser
// can only fire Meta's Lead event for a lead this server called qualified.

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SERVICE_LABEL = { attic: "Attic insulation", crawl: "Crawl space", unsure: "Not sure yet" };
const OWNS_LABEL = { yes: "Yes", no: "No" };
const TIMING_LABEL = {
  "30days": "Within 30 days",
  "1to3months": "1 to 3 months",
  researching: "Just researching",
};
const SOURCE_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

const funnelService = (s) => (s === "attic" || s === "crawl" || s === "unsure" ? s : "");

// Only the known UTM keys survive, each clipped. Ads tag the URL; we never read
// anything else off it.
function funnelSource(raw) {
  const out = {};
  for (const k of SOURCE_KEYS) {
    const v = clip(raw?.[k], 120).trim();
    if (v) out[k] = v;
  }
  return out;
}

// WI-155: texting status goes FIRST in every lead-email subject so it shows in the
// phone notification preview. "Do not text" is the loud state. The subject is a
// convenience flag only; the consent RECORD stays in the body, unchanged.
const TEXT_FLAG = { yes: "✅ Text OK", no: "📵 DO NOT TEXT (call/email only)", unknown: "Texting: see step-1 email" };
const textFlag = (c) => (c === true ? TEXT_FLAG.yes : c === false ? TEXT_FLAG.no : TEXT_FLAG.unknown);

// WI-041 consent record for the funnel. Mirrors the contact branch's record
// field-for-field (same boolean, versioned text, server timestamp, IP, UA,
// referer); the referer is what records source_url as /estimate. L4 (legal/risk
// 2026-11-23): this must be written at STEP 1, with the phone number it covers,
// so an abandoned step 2 still leaves a complete record.
function consentRows(body, req, ip) {
  const smsConsent = body?.smsConsent === true;
  const ua = clip(req.headers.get("user-agent") || "", 400);
  const sourceUrl = clip(req.headers.get("referer") || req.headers.get("origin") || "", 300);
  const consentLine = smsConsent
    ? `YES — opted in (${clip(body?.consentVersion, 40) || "unversioned"} · ${clip(body?.consentScope, 60) || "n/a"})`
    : "No — not opted in (do not text)";
  const consentProof = `${new Date().toISOString()} · IP ${ip} · ${sourceUrl || "no-referer"} · ${ua || "no-ua"}`;
  return {
    smsConsent,
    rows: row("SMS consent", consentLine),
    proof:
      (smsConsent ? proofRow("Consent text", clip(body?.consentText, 1000)) : "") +
      proofRow("Consent proof", consentProof),
  };
}

// NorthKeep's n8n webhook (brief S9): Otto alerts Telegram and a row lands in
// the "Web Leads" tab. Runs AFTER the response, so a slow or broken webhook never
// delays or fails the visitor. Silent no-op until BOTH env vars are set: the URL
// and the secret reach the owner, not a repo file (N3). The team@ email stays the
// record either way.
//
// CONTRACT, agreed with NorthKeep 2026-11-23: every call carries EVERY key below;
// unknown = null. n8n upserts on submissionId, so on step 2 a null means "not sent
// this time", never "clear it" (smsConsent is only known at step 1). Change a key
// here and the n8n flow breaks silently, so tell NorthKeep first.
const WEBHOOK_KEYS = [
  "event", "submissionId", "submittedAt", "name", "phone", "smsConsent", "service",
  "zip", "ownsHome", "timing", "qualified", "reason", "eventId",
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
];

// Digits only, with a leading US country code dropped, so the sheet and Otto see
// one format. A number that still isn't 10 digits is passed through as typed
// digits rather than rejected: a lead with an odd number beats no lead.
const phoneDigits = (p) => {
  const d = String(p ?? "").replace(/\D/g, "");
  return d.length === 11 && d.startsWith("1") ? d.slice(1) : d;
};

function notifyWebhook(fields, keys = WEBHOOK_KEYS) {
  const url = process.env.LEAD_WEBHOOK_URL;
  const secret = process.env.LEAD_WEBHOOK_SECRET;
  if (!url || !secret || !url.startsWith("https://")) return;
  const payload = {};
  for (const k of keys) payload[k] = fields[k] ?? null;
  payload.submittedAt = new Date().toISOString();
  after(async () => {
    try {
      await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Webhook-Secret": secret },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(3000),
      });
    } catch { /* the email already carries the lead */ }
  });
}

async function sendTeam(subject, html) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { error } = await resend.emails.send({ from: FROM, to: TO, subject, html });
  if (error) throw new Error("resend");
}

async function funnelStep1(body, req, ip) {
  const name = clip(body?.name, 120).trim();
  const phone = clip(body?.phone, 40).trim();
  if (!name || !phone) {
    return Response.json({ error: "Name and phone are required." }, { status: 400 });
  }
  const service = funnelService(body?.service);
  const source = funnelSource(body?.source);
  const submissionId = crypto.randomUUID();
  const consent = consentRows(body, req, ip);

  const html = shell(
    "New web lead · step 1 of 2",
    row("Source", sourceLabel("Estimate page", source)) +
      row("Name", name) +
      row("Phone", phone) +
      row("Interested in", SERVICE_LABEL[service]) +
      consent.rows +
      row("Next", "If they finish step 2, a second email follows with their ZIP, whether they own the home, their timing, and the IN/OUT verdict.") +
      row("Submission", submissionId),
    consent.proof,
  );

  try {
    await sendTeam(`${textFlag(consent.smsConsent)} · Web lead (step 1 of 2): ${name}`, html);
  } catch {
    // Step 1 IS the lead. If it didn't reach team@, the visitor has to know.
    return Response.json({ error: "We couldn't send that right now." }, { status: 502 });
  }

  notifyWebhook({
    event: "step1",
    submissionId,
    name,
    phone: phoneDigits(phone),
    smsConsent: consent.smsConsent,
    service: service || null,
    ...source,
  });

  return Response.json({ ok: true, submissionId });
}

async function funnelStep2(body) {
  const submissionId = clip(body?.submissionId, 40).trim();
  if (!UUID_RE.test(submissionId)) {
    return Response.json({ error: "Please start again from the first step." }, { status: 400 });
  }

  const verdict = qualify({ zip: body?.zip, owns: body?.owns, timing: body?.timing });
  if (verdict.error) return Response.json({ error: verdict.error }, { status: 400 });

  const { zip, owns, timing, qualified, reason } = verdict;
  const name = clip(body?.name, 120).trim();
  const phone = clip(body?.phone, 40).trim();
  const service = funnelService(body?.service);
  // Texting status relayed by the browser from step 1 (WI-155). Display only: the
  // consent RECORD is the step-1 email. Unknown (older session) stays null.
  const smsConsent = body?.smsConsent === true ? true : body?.smsConsent === false ? false : null;
  const source = funnelSource(body?.source);
  // event_id for Meta's browser Lead event (S8): phase-2 Conversions API sends the
  // same ID from the server so Meta can deduplicate the pair. Only qualified
  // leads get one, because only qualified leads fire Lead.
  const eventId = qualified ? crypto.randomUUID() : null;

  // The verdict line is written for Tony and Juan, so they can catch a bad reject.
  const VERDICT = {
    area: `OUT: ZIP ${zip} is not on our service-area list. The list was checked against USPS (51 of 51, 2026-12-04), but give this one a look before letting it go. They were shown the phone number.`,
    owner: "OUT: they don't own the home. They were shown the phone number.",
    timing: "OUT: just researching. Not shown the calendar; shown the phone number.",
  };
  const REASON_LABEL = { area: "out of area", owner: "not the owner", timing: "just researching" };
  const who = name || "name in the step-1 email";
  const subject = qualified
    ? `${textFlag(smsConsent)} · Qualified web lead: ${who} · ${zip}`
    : `${textFlag(smsConsent)} · Web lead, not a fit (${REASON_LABEL[reason]}): ${who} · ${zip}`;

  const html = shell(
    qualified ? "Qualified web lead · step 2 of 2" : "Web lead · not a fit · step 2 of 2",
    row("Source", sourceLabel("Estimate page", source)) +
      row("Verdict", qualified ? "IN. Shown the booking calendar." : VERDICT[reason]) +
      row("ZIP", zip) +
      row("Owns the home", OWNS_LABEL[owns]) +
      row("Timing", TIMING_LABEL[timing]) +
      row("Interested in", SERVICE_LABEL[service]) +
      row("Name", name) +
      row("Phone", phone) +
      row("Texting", `${textFlag(smsConsent)} (as chosen at step 1; the step-1 email holds the consent record)`) +
      row("Submission", submissionId) +
      // Fires only if the pixel is live and the visitor hasn't sent GPC.
      row("Meta event ID", eventId || ""),
  );

  // Step 1 already saved the lead, so a failed step-2 email must not strand a
  // qualified visitor away from the calendar. Return the verdict regardless.
  try { await sendTeam(subject, html); } catch { /* step 1 holds the contact details */ }

  notifyWebhook({
    event: "step2",
    submissionId,
    name: name || null,
    phone: phoneDigits(phone) || null,
    service: service || null,
    zip,
    ownsHome: owns === "yes",
    timing,
    qualified,
    reason,
    eventId,
    ...source,
  });

  return Response.json({ ok: true, qualified, reason, eventId });
}

// Optional "how did you hear" from the result pages (owner go 2026-12-29). Self-reported,
// so it never touches the verdict, the Lead event or the step-1/step-2 webhook keys.
const HEARD_LABEL = {
  google_search: "Google search",
  google_maps: "Google Maps",
  facebook_instagram: "Facebook or Instagram",
  yelp: "Yelp",
  nextdoor: "Nextdoor",
  friend_neighbor: "A neighbor or friend",
  realtor_inspector: "A realtor or home inspector",
  sign_card: "A yard sign or card",
  other: "Other",
};
// Contract agreed with NorthKeep 2026-12-30: its own POST, event "source", same
// submissionId, and heardFrom ONLY (no other lead keys, so nothing else in the row is
// touched). Sheet column "heardFrom" (Web Leads col AF).
// ON since 2026-12-30: NorthKeep's flow writes only col AF on a "source" event (no
// last_event change, no Telegram alert). Chips render only after step 1 returned a
// submissionId, so "source" always follows step1. The team@ email goes either way.
const HEARD_WEBHOOK = true; // owner go 2026-12-30; NorthKeep flow live (exec 313 tested)
const SOURCE_EVENT_KEYS = ["event", "submissionId", "submittedAt", "heardFrom"];

async function funnelHeard(body) {
  const submissionId = clip(body?.submissionId, 40).trim();
  const heardFrom = String(body?.heardFrom ?? "");
  if (!UUID_RE.test(submissionId) || !Object.hasOwn(HEARD_LABEL, heardFrom)) {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  const name = clip(body?.name, 120).trim();
  const html = shell(
    "How they heard about us",
    row("Heard about us", HEARD_LABEL[heardFrom]) +
      row("Name", name) +
      row("Submission", submissionId) +
      row("Note", "Self-reported on the results page, optional. Same submission as the earlier lead emails."),
  );
  try { await sendTeam(`Heard about us: ${HEARD_LABEL[heardFrom]} · ${name || "web lead"}`, html); } catch { /* optional extra */ }
  if (HEARD_WEBHOOK) notifyWebhook({ event: "source", submissionId, heardFrom }, SOURCE_EVENT_KEYS);
  return Response.json({ ok: true });
}
