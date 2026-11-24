"use client";

// ── Meta pixel: /estimate funnel ONLY (brief S1, legal/risk WI-153) ──────────
// Mounted by app/estimate/layout.js, so it cannot load anywhere else on the site
// by construction. The privacy policy (§6, Variant A) says exactly that, so the
// two must move together: loading this outside /estimate means Variant B.
//
// Four guarantees the policy text depends on. Don't loosen any of them without
// legal/risk:
//  1. DARK until NEXT_PUBLIC_META_PIXEL_ID is set. No ID, no script, no request.
//     G1: the §6 policy must be live in production BEFORE this is ever set, in a
//     separate deploy.
//  2. GPC honored at load: if the browser sends Global Privacy Control, Meta's
//     script is never fetched. §6 promises this, so the check lives in the
//     snippet itself rather than somewhere that could drift.
//  3. No Advanced Matching (G3): init takes the ID only, never em/ph/fn. autoConfig
//     is off too, so Meta does not auto-collect button clicks or page metadata.
//     ⚠️ "Automatic advanced matching" is ALSO a toggle in Meta Events Manager that
//     code cannot override. It must be OFF there as well.
//  4. The not-a-fit page sends Meta nothing (§6: "if you are not a fit, we send no
//     advertising event"). Moving there in-app fires nothing, because no event is
//     tracked on route change; landing on it directly skips the pixel entirely.
//
// No <noscript> image fallback, on purpose: without JavaScript there is no way to
// read the GPC signal, so a noscript pixel would break promise 2.

import Script from "next/script";
import { usePathname } from "next/navigation";

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export default function MetaPixel() {
  const pathname = usePathname();
  // Digits only: the ID is interpolated into a script, so anything else is refused.
  if (!PIXEL_ID || !/^\d{5,20}$/.test(PIXEL_ID)) return null;
  if (pathname?.startsWith("/estimate/not-a-fit")) return null;

  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`if (navigator.globalPrivacyControl !== true) {
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('set', 'autoConfig', false, '${PIXEL_ID}');
fbq('init', '${PIXEL_ID}');
fbq('track', 'PageView');
}`}
    </Script>
  );
}
