"use client";
// Estimate buttons point at /estimate. A visitor who landed on /?utm_source=yelp
// must arrive there still tagged, or the lead email's Source line loses the ad,
// even if they opened other pages first. Mounted once in the root layout: on load
// it remembers any UTM tag (app/lib/utm.js); on click (capture phase, before
// navigation) it copies the tag onto any /estimate link. Nothing else is touched.
import { useEffect } from "react";
import { currentUtm, rememberUtm } from "../lib/utm";

export default function CarryUtm() {
  useEffect(() => {
    rememberUtm();
    const onClick = (e) => {
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== "/estimate") return;
      const tag = currentUtm();
      let changed = false;
      for (const [k, v] of Object.entries(tag)) {
        if (!url.searchParams.has(k)) { url.searchParams.set(k, v); changed = true; }
      }
      if (changed) a.href = url.pathname + url.search + url.hash;
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
