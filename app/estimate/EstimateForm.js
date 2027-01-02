"use client";

// The two-step form. Step 1 (name + phone) IS the lead: the server emails team@
// the moment it lands, so an abandoned step 2 still leaves a lead and a full SMS
// consent record (legal/risk L4). Step 2 asks three questions and the SERVER
// decides qualified / not; this component only routes on the verdict it is given.

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE } from "../components/sectionKit";
import { Honeypot, Spinner, useHydrated } from "../components/leadForm";
import { COMPANY, ESTIMATE_FUNNEL as F, SMS_CONSENT } from "../lib/content";
import { Assurance, Progress } from "./bits";
import { useFunnel, startFunnel, updateFunnel, clearFunnel } from "./funnel";
import { PIXEL_ON } from "./pixel";

// The consent sentence is rendered from SMS_CONSENT itself, with only the words
// "Privacy Policy" turned into a link, so what the visitor reads is byte-for-byte
// the text the server records. Never retype it here.
const [CONSENT_PRE, CONSENT_POST] = SMS_CONSENT.body.split("Privacy Policy");

async function post(payload) {
  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.error || "");
    err.status = res.status;
    throw err;
  }
  return data;
}

const zip5 = (raw) => String(raw ?? "").trim().match(/^(\d{5})(?:[-\s]?\d{4})?$/)?.[1] ?? null;

function Failure({ children }) {
  if (!children) return null;
  return (
    <p className="ef-error" role="alert">
      <span>
        {children}{" "}
        <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
      </span>
    </p>
  );
}

export default function EstimateForm({ service, source }) {
  const funnel = useFunnel();
  const step = funnel?.submissionId ? 2 : 1;
  const reduce = useReducedMotion();
  const topRef = useRef(null);
  // True only after step 1 is sent in THIS page view, so a refresh that lands on
  // step 2 doesn't yank the page around.
  const [advanced, setAdvanced] = useState(false);

  const enter = reduce ? false : { opacity: 0, y: 14 };
  const shown = { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } };
  const leave = reduce ? undefined : { opacity: 0, y: -8, transition: { duration: 0.18 } };


  return (
    <div ref={topRef} style={{ scrollMarginTop: 16 }}>
      <Progress step={step} />
      <AnimatePresence mode="wait" initial={false}>
        {step === 1 ? (
          <motion.div key="s1" initial={enter} animate={shown} exit={leave}>
            <StepOne service={service} source={source} onDone={() => setAdvanced(true)} />
          </motion.div>
        ) : (
          <motion.div key="s2" initial={enter} animate={shown} exit={leave}>
            <StepTwo funnel={funnel} arrive={advanced ? topRef : null} reduce={reduce} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StepOne({ service, source, onDone }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sms, setSms] = useState(false);
  const [trap, setTrap] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState(false);
  const ready = useHydrated();

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const n = name.trim();
    if (!n || phone.replace(/\D/g, "").length < 10) {
      setInvalid(true);
      setError(F.step1.required);
      return;
    }
    setInvalid(false);
    setError("");
    setBusy(true);
    try {
      const data = await post({
        type: "funnel-1",
        name: n,
        phone: phone.trim(),
        service,
        source,
        smsConsent: sms,
        consentVersion: SMS_CONSENT.version,
        consentScope: SMS_CONSENT.scope,
        consentText: `${SMS_CONSENT.lead} ${SMS_CONSENT.body}`,
        company: trap,
      });
      if (!data?.submissionId) return; // honeypot path: the server stays quiet, so do we
      startFunnel({ submissionId: data.submissionId, name: n, phone: phone.trim(), service, source, sms: sms === true });
      onDone();
    } catch {
      setError(F.step1.failed);
    } finally {
      setBusy(false);
    }
  }

  const nameBad = invalid && !name.trim();
  const phoneBad = invalid && phone.replace(/\D/g, "").length < 10;

  return (
    <form onSubmit={submit} noValidate>
      <h2 className="ef-sr">{F.step1.label}</h2>
      <div className="ef-field">
        <label className="ef-label" htmlFor="ef-name">{F.step1.nameLabel}</label>
        <input
          id="ef-name"
          className="ef-input"
          name="name"
          autoComplete="name"
          autoCapitalize="words"
          enterKeyHint="next"
          value={name}
          onChange={(e) => { setName(e.target.value); setInvalid(false); }}
          aria-invalid={nameBad || undefined}
          disabled={busy}
        />
      </div>
      <div className="ef-field">
        <label className="ef-label" htmlFor="ef-phone">{F.step1.phoneLabel}</label>
        <input
          id="ef-phone"
          className="ef-input"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          enterKeyHint="go"
          value={phone}
          onChange={(e) => { setPhone(e.target.value); setInvalid(false); }}
          aria-invalid={phoneBad || undefined}
          disabled={busy}
        />
      </div>

      {/* WI-041 / L4: unchecked by default and never required. */}
      <label className="ef-consent" htmlFor="ef-sms">
        <input id="ef-sms" type="checkbox" checked={sms} onChange={(e) => setSms(e.target.checked)} disabled={busy} />
        <span>
          <strong>{SMS_CONSENT.lead}</strong> {CONSENT_PRE}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full load on purpose: unloads the Meta pixel (MetaPixel.js, guarantee 4) */}
          <a href="/privacy-policy">Privacy Policy</a>
          {CONSENT_POST}
        </span>
      </label>

      <Honeypot value={trap} onChange={(e) => setTrap(e.target.value)} />

      <button type="submit" className="ef-btn" disabled={busy || !ready}>
        {busy ? <><Spinner size={16} />{F.step1.submitting}</> : F.step1.submit}
      </button>
      {error === F.step1.required
        ? (invalid && <p className="ef-error" role="alert">{error}</p>)
        : <Failure>{error}</Failure>}

      {PIXEL_ON && (
        <p className="ef-notice">
          {F.pixelNotice}{" "}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full load on purpose: unloads the Meta pixel (MetaPixel.js, guarantee 4) */}
          <a href="/privacy-policy">{F.privacyLabel}</a>.
        </p>
      )}
      <Assurance className="ef-assure--mobile" />
    </form>
  );
}

function StepTwo({ funnel, arrive, reduce }) {
  const router = useRouter();
  const headRef = useRef(null);

  // Arriving from step 1: on a phone the form sits below the intro, so bring
  // step 2's top into view, and move focus to its heading so a screen reader
  // announces the new step.
  useEffect(() => {
    if (!arrive) return;
    arrive.current?.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
    headRef.current?.focus({ preventScroll: true });
  }, [arrive, reduce]);
  const saved = funnel?.answers || {};
  // null = untouched, so a refresh (or coming back to fix a ZIP) shows the saved answer.
  const [zipIn, setZip] = useState(null);
  const [ownsIn, setOwns] = useState(null);
  const [timingIn, setTiming] = useState(null);
  const [serviceIn, setService] = useState(null);
  // Ask attic/crawl only when the link that brought them here did not say.
  const askService = funnel?.service !== "attic" && funnel?.service !== "crawl";
  const zip = zipIn ?? saved.zip ?? "";
  const owns = ownsIn ?? saved.owns ?? "";
  const timing = timingIn ?? saved.timing ?? "";
  const service = askService ? (serviceIn ?? saved.service ?? "") : funnel.service;

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [zipError, setZipError] = useState("");

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const z = zip5(zip);
    setZipError(z ? "" : F.step2.zipError);
    if (!z || !owns || !timing || !service) {
      setError(z ? F.step2.missing : "");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const data = await post({
        type: "funnel-2",
        submissionId: funnel.submissionId,
        name: funnel.name,
        phone: funnel.phone,
        service,
        source: funnel.source,
        // WI-155: relays the step-1 texting choice so the step-2 email subject can flag it.
        smsConsent: typeof funnel.sms === "boolean" ? funnel.sms : undefined,
        zip: z,
        owns,
        timing,
      });
      updateFunnel({
        answers: { zip: z, owns, timing, ...(askService ? { service } : {}) },
        result: { qualified: data.qualified === true, reason: data.reason ?? null, eventId: data.eventId ?? null },
      });
      router.push(data.qualified === true ? "/estimate/book" : "/estimate/not-a-fit");
    } catch (err) {
      // A 400 carries a human sentence from the server (bad ZIP etc.); anything
      // else is our fault, and the phone number is the way through.
      setError(err.status === 400 && err.message ? err.message : F.step2.failed);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <h2 ref={headRef} className="ef-h1" tabIndex={-1} style={{ fontSize: "clamp(26px, 6.6vw, 32px)", outline: "none" }}>
        {F.step2.title}
      </h2>
      <p className="ef-sub" style={{ marginTop: 8, fontSize: 15.5 }}>{F.step2.sub}</p>

      {askService && (
        <Choices legend={F.step2.serviceLegend} name="service" options={F.step2.service} value={service} onChange={setService} disabled={busy} />
      )}

      <div className="ef-field" style={{ marginTop: 22 }}>
        <label className="ef-label" htmlFor="ef-zip">{F.step2.zipLabel}</label>
        <p className="ef-hint" id="ef-zip-hint">{F.step2.zipHint}</p>
        <input
          id="ef-zip"
          className="ef-input ef-input--zip"
          name="postal-code"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={10}
          enterKeyHint="next"
          value={zip}
          onChange={(e) => { setZip(e.target.value); if (zipError) setZipError(""); }}
          aria-describedby={zipError ? "ef-zip-hint ef-zip-err" : "ef-zip-hint"}
          aria-invalid={zipError ? true : undefined}
          disabled={busy}
        />
        {zipError && <p className="ef-error" id="ef-zip-err" role="alert" style={{ marginTop: 8 }}>{zipError}</p>}
      </div>

      <Choices legend={F.step2.ownsLegend} name="owns" options={F.step2.owns} value={owns} onChange={setOwns} disabled={busy} />
      <Choices legend={F.step2.timingLegend} name="timing" options={F.step2.timing} value={timing} onChange={setTiming} disabled={busy} />

      <button type="submit" className="ef-btn" disabled={busy}>
        {busy ? <><Spinner size={16} />{F.step2.submitting}</> : F.step2.submit}
      </button>
      {error && (error === F.step2.missing
        ? <p className="ef-error" role="alert">{error}</p>
        : <Failure>{error}</Failure>)}

      {funnel?.name && (
        <p className="ef-notice">
          <button
            type="button"
            onClick={clearFunnel}
            disabled={busy}
            style={{ font: "inherit", color: "inherit", background: "none", border: 0, padding: "12px 4px", textDecoration: "underline", textUnderlineOffset: 2, cursor: "pointer" }}
          >
            {F.step2.restart(funnel.name)}
          </button>
        </p>
      )}
    </form>
  );
}

function Choices({ legend, name, options, value, onChange, disabled }) {
  return (
    <fieldset className="ef-group" disabled={disabled}>
      <legend>{legend}</legend>
      <div className="ef-choices">
        {options.map((o) => (
          <label key={o.value} className="ef-choice">
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
            <span className="ef-dot" aria-hidden="true" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
