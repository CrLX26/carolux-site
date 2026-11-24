// ── /estimate qualification: decided on the SERVER, never in the browser ────
// The rule (brief 2026-11-23, owner item O2):
//   qualified = ZIP is in the service area AND they own the home AND timing is
//   not "just researching".
// Only a qualified lead fires Meta's Lead event, so this function decides what
// the ad campaign learns from. The browser is handed the verdict; it never
// computes it.

import { normalizeZip, isServiceZip } from "./serviceZips";

// The three answers the step-2 form offers. Anything else is rejected, so a
// tampered request can't invent a fourth value that slips through.
export const OWNS = ["yes", "no"];
export const TIMING = ["30days", "1to3months", "researching"];

// Validates and qualifies in one pass. Returns either
//   { error }  for a request we can't judge, or
//   { zip, owns, timing, qualified, reason }
// where reason is null when qualified, otherwise the FIRST failing screen in a
// fixed order: area, then owner, then timing. Area goes first because it is the
// most definitive, and the not-a-fit page words itself around the reason.
export function qualify({ zip: rawZip, owns, timing }) {
  const zip = normalizeZip(rawZip);
  if (!zip) return { error: "Please enter a 5-digit ZIP code." };
  if (!OWNS.includes(owns)) return { error: "Please tell us whether you own the home." };
  if (!TIMING.includes(timing)) return { error: "Please choose when you'd like the work done." };

  let reason = null;
  if (!isServiceZip(zip)) reason = "area";
  else if (owns !== "yes") reason = "owner";
  else if (timing === "researching") reason = "timing";

  return { zip, owns, timing, qualified: reason === null, reason };
}
