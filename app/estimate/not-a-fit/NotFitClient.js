"use client";

// /estimate/not-a-fit: no calendar and no Meta event of any kind (privacy §6:
// "if you are not a fit, we send no advertising event"). MetaPixel.js skips this
// path on a direct load; arriving from step 2 fires nothing because no event is
// tracked on route change.
//
// Not a closed door (brief S6): the phone number is the main action, and an
// out-of-area visitor is told to call if we got the ZIP wrong. The ZIP list was
// USPS-checked 2026-12-04 (51/51); team@ still gets the ZIP + verdict to catch misses.

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ESTIMATE_FUNNEL as F } from "../../lib/content";
import { useFunnel } from "../funnel";
import { CallButton } from "../bits";
import HeardFrom from "../HeardFrom";

export default function NotFitClient() {
  const funnel = useFunnel();
  const router = useRouter();
  const reason = funnel?.result?.qualified === false ? funnel.result.reason : null;
  const copy = F.notFit[reason];

  useEffect(() => {
    if (funnel === undefined) return;
    if (!copy) router.replace("/estimate");
  }, [funnel, copy, router]);

  if (!copy) return <main id="main" className="ef-main ef-single" aria-busy="true" />;

  return (
    <main id="main" className="ef-main ef-single">
      <section aria-labelledby="ef-title" className="ef-narrow">
        <h1 id="ef-title" className="ef-h1" style={{ fontSize: "clamp(30px, 7.6vw, 46px)" }}>{copy.title}</h1>
        <p className="ef-body">{copy.body(funnel.answers?.zip ?? "")}</p>
        <p className="ef-aside">{copy.aside}</p>
        <div className="ef-actions" style={{ marginTop: 16 }}>
          <CallButton />
          {copy.guide && (
            <a className="ef-btn ef-btn--ghost" href={copy.guide.href}>{copy.guide.label}</a>
          )}
        </div>
        <p className="ef-saved">{F.notFit.saved}</p>
        <HeardFrom funnel={funnel} />
      </section>
    </main>
  );
}
