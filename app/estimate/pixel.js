// The one switch for the Meta pixel. MetaPixel.js (the script) and the G2 notice
// on the form both read it, so they can only ever be on or off together.
// Digits only: the ID is interpolated into a script, so anything else is refused.
export const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
export const PIXEL_ON = Boolean(PIXEL_ID && /^\d{5,20}$/.test(PIXEL_ID));
