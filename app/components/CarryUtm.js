"use client";
// Homepage estimate buttons point at /estimate. A visitor who landed on
// /?utm_source=yelp must arrive there still tagged, or the lead email's Source
// line loses the ad. On click (capture phase, before navigation) copy the five
// UTM keys from the current URL onto any /estimate link. Nothing else is touched.
import { useEffect } from "react";

const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

export default function CarryUtm() {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== "/estimate") return;
      const here = new URLSearchParams(window.location.search);
      let changed = false;
      for (const k of KEYS) {
        const v = here.get(k);
        if (v && !url.searchParams.has(k)) { url.searchParams.set(k, v); changed = true; }
      }
      if (changed) a.href = url.pathname + url.search + url.hash;
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
