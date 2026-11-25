// Small presentational pieces shared by the three funnel pages. No hooks, no
// state, so they render on the server or the client alike.
import { CheckIcon, PhoneIcon } from "../components/sectionKit";
import { COMPANY, ESTIMATE_FUNNEL as F } from "../lib/content";

export function Assurance({ className = "" }) {
  return (
    <ul className={`ef-assure ${className}`}>
      {F.reassurance.map((t) => (
        <li key={t}>
          <CheckIcon size={16} />
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Progress({ step }) {
  return (
    <div className="ef-progress">
      <p>{step === 1 ? F.step1.label : F.step2.label}</p>
      <div className="ef-bar" aria-hidden="true">
        <span><i data-on="true" /></span>
        <span><i data-on={step === 2 ? "true" : "false"} /></span>
      </div>
    </div>
  );
}

export function CallButton({ ghost = false }) {
  return (
    <a className={`ef-btn${ghost ? " ef-btn--ghost" : ""}`} href={COMPANY.phoneHref}>
      <PhoneIcon size={18} />
      {F.callCta} {COMPANY.phone}
    </a>
  );
}
