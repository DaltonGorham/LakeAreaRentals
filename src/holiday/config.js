/**
 * Picks the active holiday theme.
 *
 * Build setting: VITE_HOLIDAY=<id> (e.g. "christmas") turns that theme on.
 *   Unset, empty, "off" or an unknown id means no holiday theme.
 * Preview: add ?holiday=<id> or ?holiday=off to any URL. The choice sticks
 *   for the browser tab until it is closed. Links that open a new tab need
 *   withHolidayPreview() to carry it over.
 */
import { HOLIDAYS } from "./registry";

const STORAGE_KEY = "lar-holiday-preview";

function readPreview() {
  try {
    const param = new URLSearchParams(window.location.search).get("holiday");
    if (param !== null) {
      sessionStorage.setItem(STORAGE_KEY, param);
      return param;
    }
    return sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // storage blocked — fall back to the build setting
  }
}

const preview = typeof window !== "undefined" ? readPreview() : null;
const selectedId = preview ?? import.meta.env.VITE_HOLIDAY;

/** The active theme object from the registry, or null when no holiday is on. */
export const ACTIVE_HOLIDAY =
  typeof selectedId === "string" && Object.hasOwn(HOLIDAYS, selectedId)
    ? HOLIDAYS[selectedId]
    : null;

/**
 * Adds the current preview, if any, to an internal link that opens in a new
 * tab, since a new tab starts with empty sessionStorage. Returns `href`
 * unchanged for regular visitors.
 */
export function withHolidayPreview(href) {
  if (preview === null) return href;
  return `${href}${href.includes("?") ? "&" : "?"}holiday=${encodeURIComponent(preview)}`;
}
