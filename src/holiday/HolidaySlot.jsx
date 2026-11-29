import { ACTIVE_HOLIDAY } from "./config";

/**
 * A named spot in the layout that the active holiday may decorate.
 * Renders the active theme's element for `name`, or nothing.
 *
 * Slots in use:
 *   headerTrim     bottom edge of the header (parent: the relative <header>)
 *   heroBackdrop   behind the landing hero content (parent: the hero grid)
 *   postcardBadge  pinned to the hero postcard (parent: the relative <figure>)
 *   cardAccent     on each landing category card (parent: the relative card button)
 *   ctaFrame       over the landing CTA box (parent: the relative CTA box)
 *   footerTrim     top edge of the footer (parent: the relative <footer>)
 *   footerBackdrop behind the footer content (parent: the relative <footer>)
 *   footerBrand    under the footer's brand title (in flow)
 */
export function HolidaySlot({ name }) {
  return ACTIVE_HOLIDAY?.slots?.[name] ?? null;
}
