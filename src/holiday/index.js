import "./base.css";
import { ACTIVE_HOLIDAY } from "./config";

export { ACTIVE_HOLIDAY, withHolidayPreview } from "./config";
export { HolidaySlot } from "./HolidaySlot";

/** Marks <html data-holiday="<id>"> so the active theme's scoped CSS applies. */
export function applyHoliday() {
  if (ACTIVE_HOLIDAY) document.documentElement.dataset.holiday = ACTIVE_HOLIDAY.id;
}

/** The active theme's copy for `key`, or `fallback` when it has none. */
export function holidayText(key, fallback) {
  return ACTIVE_HOLIDAY?.copy?.[key] ?? fallback;
}
