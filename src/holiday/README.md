# Holiday themes

Seasonal themes layered over the main site. They are kept completely apart from
`src/theme.css` and from component markup.

## Turning one on or off

| Where | How |
| --- | --- |
| Production | Set `VITE_HOLIDAY=<id>` in the host's build environment and redeploy. Remove it, or set it to `off`, to turn it off. |
| Local | Same variable in `.env`, then restart `npm run dev`. |
| Preview | Add `?holiday=<id>` or `?holiday=off` to any URL. It lasts until the tab is closed. |

Available ids: whatever is listed in `registry.js` (currently `christmas` and `newyears`).

## How it works

- `config.js` picks the active theme from the URL preview or `VITE_HOLIDAY`.
- `applyHoliday()` (called in `main.jsx`) sets `<html data-holiday="<id>">`.
- Each theme's CSS is scoped to `[data-holiday="<id>"]`, so it only applies while that theme is active.
- Components expose named `<HolidaySlot name="..." />` spots. The active theme fills the slots it wants, and every other slot renders nothing.
- Internal links that open a new tab wrap their URL in `withHolidayPreview(href)`, so a `?holiday=` preview carries over.
- Swappable copy uses `holidayText("key", "Regular text")`.

### Slots

| Slot | Where |
| --- | --- |
| `headerTrim` | Bottom edge of the header |
| `heroBackdrop` | Behind the landing page hero |
| `postcardBadge` | Pinned to the hero postcard |
| `cardAccent` | On each landing category card |
| `ctaFrame` | Over the landing page call-to-action box |
| `footerTrim` | Top edge of the footer |
| `footerBackdrop` | Behind the footer content |
| `footerBrand` | Under the footer's "Lake Area Rentals" title |

### Copy keys

| Key | Regular text |
| --- | --- |
| `cta.title` | Got somewhere to be? |
| `cta.subtitle` | Let's get you in a rig |

## Adding a holiday (e.g. Valentine's Day)

1. Create `themes/valentines/` with:
   - `valentines.css`: every rule under `[data-holiday="valentines"]`. Re-tinting the main tokens (`--color-rust-500`, `--color-paper`, ...) on `:root[data-holiday="valentines"]` recolors the whole site.
   - `decor.jsx`: any decoration components.
   - `index.jsx`: imports the CSS and exports the theme:
     ```jsx
     import "./valentines.css";
     import { HeartGarland } from "./decor";

     export const valentines = {
       id: "valentines",
       label: "Valentine's Day",
       slots: { headerTrim: <HeartGarland /> },
       copy: { "cta.title": "Taking someone special out?" },
     };
     ```
2. Add it to `registry.js`.
3. Preview it with `?holiday=valentines`.

To add a new slot or copy key, put `<HolidaySlot name="..." />` or `holidayText(...)` in the component and add it to the tables above.

Slot values are pre-rendered elements (`<HeartGarland />`), not component references. This follows the project's ESLint pattern for icons.
