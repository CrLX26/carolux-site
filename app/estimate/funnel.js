"use client";

// ── /estimate funnel state ───────────────────────────────────────────────────
// One small store shared by the three funnel routes (/estimate, /estimate/book,
// /estimate/not-a-fit), mirrored to sessionStorage so a refresh in an Instagram
// or Facebook in-app browser doesn't throw the visitor back to step 1.
//
// useFunnel() returns:
//   undefined  not known yet (server render, or the hydration pass). Never
//              redirect on this: it is not "empty", it is "not read".
//   null       no funnel in this tab
//   { ... }    { submissionId, name, phone, service, source,
//               answers: { zip, owns, timing },
//               result: { qualified, reason, eventId },
//               leadFiredFor,  the eventId Lead was already sent for
//               booked }       true once Cal.com reports a booking
//
// The verdict in `result` is the one /api/lead returned. The browser stores it;
// it never computes it.

import { useSyncExternalStore } from "react";

const KEY = "carolux-estimate-v1";
const listeners = new Set();
let cache; // undefined until first read on the client

function read() {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null; // storage blocked (private mode, in-app quirks): run in memory
  }
}

function getSnapshot() {
  if (cache === undefined) cache = read();
  return cache;
}
const getServerSnapshot = () => undefined;
function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function commit(next) {
  cache = next;
  try {
    if (next) sessionStorage.setItem(KEY, JSON.stringify(next));
    else sessionStorage.removeItem(KEY);
  } catch { /* memory copy still works for this page view */ }
  listeners.forEach((fn) => fn());
}

export function useFunnel() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function updateFunnel(patch) {
  commit({ ...(getSnapshot() || {}), ...patch });
}

// A fresh submission replaces the whole record, so a verdict from an earlier
// run in this tab can never ride along with a new name and phone.
export function startFunnel(next) {
  commit(next);
}

export function clearFunnel() {
  commit(null);
}

// ── Meta events ──────────────────────────────────────────────────────────────
// Both are no-ops when the pixel is dark (no ID) or the visitor sent GPC: in
// either case window.fbq never exists. Neither sends any personal data.

// Lead: the event the campaign optimises for. Fired once per submission, only
// on the booking page, only for a server-qualified lead. eventID lets the
// phase-2 Conversions API send the same event server-side without Meta counting
// it twice.
export function trackLead(eventId) {
  if (typeof window === "undefined" || typeof window.fbq !== "function" || !eventId) return false;
  window.fbq("track", "Lead", {}, { eventID: eventId });
  return true;
}

// Schedule: measurement only. Cal.com's bookingSuccessfulV2 is documented as "a
// fresh booking ... It might not be confirmed", so this means "booked", not
// "confirmed".
export function trackSchedule(eventId) {
  if (typeof window === "undefined" || typeof window.fbq !== "function" || !eventId) return false;
  window.fbq("track", "Schedule", {}, { eventID: `${eventId}:schedule` });
  return true;
}
