/**
 * Every available holiday theme, keyed by the id used in VITE_HOLIDAY.
 * To add one: create themes/<id>/ (see README.md) and list it here.
 */
import { christmas } from "./themes/christmas";
import { newyears } from "./themes/newyears";

export const HOLIDAYS = {
  [christmas.id]: christmas,
  [newyears.id]: newyears,
};
