"use client";

// Optional "how did you hear about us?" on the two result pages (owner go 2026-12-29).
// It comes AFTER the form on purpose: step 1, step 2 and the Lead event are untouched,
// so it adds nothing in front of the conversion. Hidden when the visit carried
// utm_source, because the ad tag already says where those visitors came from.
// One tap saves it (fire and forget); a failed save costs the visitor nothing.

import { ESTIMATE_FUNNEL as F } from "../lib/content";
import { updateFunnel } from "./funnel";

export default function HeardFrom({ funnel }) {
  if (!funnel?.submissionId || funnel.source?.utm_source) return null;
  const picked = funnel.heardFrom || "";

  function pick(value) {
    if (value === picked) return;
    updateFunnel({ heardFrom: value });
    fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "funnel-heard", submissionId: funnel.submissionId, name: funnel.name, heardFrom: value }),
      keepalive: true,
    }).catch(() => {});
  }

  return (
    <fieldset className="ef-heard">
      <legend>{F.heard.legend}</legend>
      <div className="ef-chips">
        {F.heard.options.map((o) => (
          <button
            key={o.value}
            type="button"
            className="ef-chip"
            aria-pressed={picked === o.value}
            onClick={() => pick(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
      <p className="ef-heard-thanks" role="status">{picked ? F.heard.thanks : ""}</p>
    </fieldset>
  );
}
