// Ad-tag (UTM) memory for one browser tab. A visitor who lands on
// /?utm_source=yelp and then opens another page loses the tag from the address
// bar; this keeps it in sessionStorage (this tab only, gone when the tab closes,
// no cookie) so an estimate request made later in the visit still says where it
// came from. Only the five UTM keys are kept, nothing about the person.
export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
const STORE = "carolux-utm";

function pick(get) {
  const out = {};
  for (const k of UTM_KEYS) {
    const v = get(k);
    if (typeof v === "string" && v.trim()) out[k] = v.trim().slice(0, 120);
  }
  return out;
}

// Called once when a page loads: a tag in the address bar replaces any stored one.
export function rememberUtm() {
  try {
    const here = new URLSearchParams(window.location.search);
    const got = pick((k) => here.get(k));
    if (Object.keys(got).length) window.sessionStorage.setItem(STORE, JSON.stringify(got));
  } catch {}
}

// The tag for this visit: the address bar first, else what this tab remembered.
export function currentUtm() {
  try {
    const here = new URLSearchParams(window.location.search);
    const got = pick((k) => here.get(k));
    if (Object.keys(got).length) return got;
    const saved = JSON.parse(window.sessionStorage.getItem(STORE) || "null");
    return saved && typeof saved === "object" ? pick((k) => saved[k]) : {};
  } catch {
    return {};
  }
}
