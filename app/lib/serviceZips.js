// ── Service-area ZIPs: the /estimate qualifier's area screen ─────────────────
// Server-only in practice: imported by app/lib/qualify.js, which only the
// /api/lead route calls. The browser never sees this list or decides with it.
//
// SOURCE OF TRUTH: carolux-marketing/SERVICE-AREA-ZIP-FILTER.md, the formula on
// line 43 (51 ZIPs, 20 towns, updated 2026-10-13). Marketing owns the list; edit
// it there first, then mirror it here. Keep it ONE array so a correction is a
// one-line change.
//
// VERIFIED 2026-12-04: Marketing checked all 51 against USPS, 51 of 51, all NC.
// A wrong entry would still fail silently (a real customer told we don't serve
// them, their Lead event suppressed), so the not-a-fit page keeps the phone number
// and the team@ email states the ZIP and the OUT verdict, so a person can catch a
// bad reject.
//
// Deliberately ABSENT: Dallas 28034 and Monroe PO Box 28111 (owner calls, still
// out) and every South Carolina ZIP. SC is not customer-facing yet; Fort Mill
// 29715 is a separate ruling, not a ZIP edit.
// L3 (legal/risk, 2026-11-23): this must stay a bona fide, operationally-tied,
// NC-only service area, applied uniformly. Don't add ZIPs for any other reason.

export const SERVICE_ZIPS = [
  "28012", "28025", "28026", "28027", "28031", "28032", "28036", "28052", "28053", "28054",
  "28055", "28056", "28075", "28078", "28079", "28098", "28104", "28105", "28106", "28110",
  "28112", "28115", "28117", "28120", "28134", "28164", "28173", "28202", "28203", "28204",
  "28205", "28206", "28207", "28208", "28209", "28210", "28211", "28212", "28213", "28214",
  "28215", "28216", "28217", "28226", "28227", "28262", "28269", "28270", "28273", "28277",
  "28278",
];

const ZIP_SET = new Set(SERVICE_ZIPS);

// Accepts "28205", "28205-1234" or "28205 1234"; anything else is not a ZIP.
export function normalizeZip(raw) {
  const m = String(raw ?? "").trim().match(/^(\d{5})(?:[-\s]?\d{4})?$/);
  return m ? m[1] : null;
}

export function isServiceZip(zip) {
  return ZIP_SET.has(zip);
}
