import { NEW_YEAR } from "./year";

/* Pennant colors, in the order they repeat along the strand */
const PENNANTS = [
  { x: 30, fill: "var(--color-rust-500)" },
  { x: 90, fill: "var(--color-ochre-500)" },
  { x: 150, fill: "var(--color-lake-500)" },
  { x: 210, fill: "var(--color-forest-300)" },
];

/**
 * Party pennants swagged along the bottom edge of the header, with a gold
 * star at each peak. Place it as a direct child of the (relative) header.
 */
export function PennantStrand() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-full -mt-[3px] h-11 w-full"
    >
      <defs>
        <pattern id="lar-pennants" width="240" height="44" patternUnits="userSpaceOnUse">
          {PENNANTS.map(({ x, fill }) => (
            <g key={x}>
              <path d={`M${x - 17} 7 Q${x} 13 ${x + 17} 7 L${x} 38 Z`} fill={fill} />
              <circle cx={x} cy="18" r="3" fill="var(--color-cream)" />
            </g>
          ))}
          <path
            d="M0 3 Q30 16 60 3 Q90 16 120 3 Q150 16 180 3 Q210 16 240 3"
            fill="none"
            stroke="var(--color-ochre-700)"
            strokeWidth="1.6"
          />
          {[60, 120, 180].map((x) => (
            <path
              key={x}
              d={`M${x} 3 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z`}
              fill="var(--color-sun)"
            />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#lar-pennants)" />
    </svg>
  );
}

const GOLD = "var(--color-sun)";
const PINK = "var(--color-rust-300)";
const TEAL = "var(--color-lake-300)";
const CREAM = "var(--color-cream)";

/** `count` evenly spaced spokes between two radii, centered in a 100x100 box. */
function spokes(count, from, to, offset = 0) {
  return Array.from({ length: count }, (_, i) => {
    const a = ((i + offset) * 2 * Math.PI) / count;
    const at = (r) => `${(50 + Math.cos(a) * r).toFixed(1)} ${(50 + Math.sin(a) * r).toFixed(1)}`;
    return `M${at(from)}L${at(to)}`;
  }).join("");
}

const OUTER_RAYS = spokes(16, 17, 41);
const OUTER_SPARKS = spokes(16, 46, 46.01);
const INNER_SPARKS = spokes(16, 12, 36, 0.5);

/**
 * One firework that launches and explodes on a loop (see newyears.css).
 * `pos` and `size` are Tailwind classes; `delay` staggers it against the others.
 */
function Firework({ pos, size, color, accent, delay }) {
  return (
    <span className={`absolute ${pos} ${size} aspect-square`} style={{ "--nye-delay": delay }}>
      <span className="nye-rocket absolute left-1/2 top-1/2 -ml-px h-10 w-0.5 rounded-full" />
      <svg viewBox="0 0 100 100" className="nye-burst absolute inset-0" fill="none" strokeLinecap="round">
        <path d={OUTER_RAYS} stroke={color} strokeWidth="1.1" />
        <path d={OUTER_SPARKS} stroke={accent} strokeWidth="2.6" />
        <path d={INNER_SPARKS} stroke={accent} strokeWidth="1.5" strokeDasharray="0 5" />
      </svg>
    </span>
  );
}

/* Negative delays start the show already under way */
const HERO_FIREWORKS = [
  { pos: "top-[4%] left-[36%]", size: "w-44 sm:w-72", color: GOLD, accent: CREAM, delay: "-1.8s" },
  { pos: "top-[30%] left-[47%]", size: "w-36 sm:w-52", color: PINK, accent: GOLD, delay: "-4.6s" },
  { pos: "top-[7%] -left-[4%]", size: "w-36 sm:w-60", color: TEAL, accent: CREAM, delay: "-3.4s" },
  { pos: "bottom-[3%] left-[47%]", size: "w-32 sm:w-44", color: TEAL, accent: GOLD, delay: "-0.6s" },
  { pos: "top-[3%] -right-[3%]", size: "w-40 sm:w-64", color: PINK, accent: CREAM, delay: "-5.4s" },
  { pos: "bottom-[8%] -right-[2%]", size: "w-32 sm:w-52", color: GOLD, accent: PINK, delay: "-2.6s" },
];

/**
 * Fireworks over a dark ridge line, filling the hero edge to edge.
 * The `nye-hero-sky` class also tells the CSS to turn the hero section to night.
 */
export function HeroFireworks() {
  return (
    <div
      aria-hidden
      className="nye-hero-sky pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden"
    >
      {HERO_FIREWORKS.map((f) => (
        <Firework key={f.pos} {...f} />
      ))}
      <svg
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-14 w-full sm:h-20"
      >
        <path
          d="M0 80V44C120 20 210 30 330 48C450 64 520 26 660 22C790 18 860 58 960 52C1060 46 1120 24 1200 30V80Z"
          fill="var(--nye-midnight)"
        />
      </svg>
    </div>
  );
}

/** A slanted band across the hat's cone, from `a` to `b` (0 = tip, 1 = brim). */
function hatBand(a, b) {
  const left = (t) => `${24 - 16 * t},${10 + 40 * t}`;
  const right = (t) => `${24 + 16 * t},${10 + 40 * t}`;
  return `${left(a)} ${right(a + 0.12)} ${right(b + 0.12)} ${left(b)}`;
}

/** Striped party hat with a pom-pom. Colors come from .nye-hat in the CSS. */
function PartyHat({ className }) {
  return (
    <svg aria-hidden viewBox="0 0 48 56" className={`nye-hat pointer-events-none ${className}`}>
      <path d="M24 10 L40 50 Q24 55 8 50 Z" fill="var(--hat)" />
      <polygon points={hatBand(0.22, 0.38)} fill="var(--hat-stripe)" />
      <polygon points={hatBand(0.54, 0.7)} fill="var(--hat-stripe)" />
      {[8, 16, 24, 32, 40].map((x, i) => (
        <circle key={x} cx={x} cy={[49.5, 51.5, 52, 51.5, 49.5][i]} r="3.6" fill="var(--color-cream)" stroke="var(--hat)" strokeWidth="0.8" />
      ))}
      <path
        d="M24 1 l2 5 5-1 -3 4 4 4 -5 0 -1 5 -2-4 -4 3 0-5 -5-1 4-3 -2-5 5 2 Z"
        fill="var(--color-sun)"
      />
    </svg>
  );
}

/** Party hat perched on a category card's corner. The parent must be `relative`. */
export function PartyHatAccent() {
  return (
    <PartyHat className="absolute -top-9 -left-3 z-10 w-12 -rotate-[18deg] drop-shadow-[1px_2px_0_rgb(28_31_23/0.3)]" />
  );
}

/* Colors for the badge's characters, in order */
const YEAR_COLORS = [
  "var(--color-rust-500)",
  "var(--color-lake-500)",
  "var(--color-ochre-500)",
  "var(--color-forest-500)",
  "var(--color-rust-500)",
];

/** "Happy New Year 2027!" card wearing a party hat, pinned to the hero postcard. */
export function YearBadge() {
  return (
    <div className="absolute -top-5 -right-2 sm:-right-6 z-10 rotate-[7deg]">
      <PartyHat className="absolute -top-10 -left-8 w-14 -rotate-[24deg]" />
      <div className="bg-cream p-1.5 shadow-card rounded-[3px]">
        <div className="border-2 border-ochre-500 px-3 pt-1.5 pb-2 text-center">
          <p className="nye-hand text-rust-500 text-xl sm:text-2xl leading-none">Happy New Year</p>
          <p className="font-display text-4xl sm:text-5xl leading-none mt-1">
            {[...`${NEW_YEAR}!`].map((char, i) => (
              <span key={i} style={{ color: YEAR_COLORS[i % YEAR_COLORS.length] }}>
                {char}
              </span>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}

/** Theater-marquee bulbs laid around a box. The parent must be `relative`. */
export function MarqueeFrame() {
  return <span aria-hidden className="nye-marquee pointer-events-none absolute inset-0 z-10" />;
}

/* Curled paper streamers: x position, length in curls, color */
const STREAMERS = [
  { x: 14, curls: 3, stroke: "var(--color-rust-300)" },
  { x: 44, curls: 2, stroke: "var(--color-sun)" },
  { x: 76, curls: 4, stroke: "var(--color-lake-300)" },
  { x: 108, curls: 2, stroke: "var(--color-cream)" },
  { x: 140, curls: 3, stroke: "var(--color-ochre-500)" },
];

/** Curly paper streamers hanging from the top of the footer. Parent: the relative <footer>. */
export function Streamers() {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-12 w-full">
      <defs>
        <pattern id="lar-streamers" width="160" height="48" patternUnits="userSpaceOnUse">
          {STREAMERS.map(({ x, curls, stroke }) => (
            <path
              key={x}
              d={`M${x} -2 ${"q9 5 0 10 q-9 -3 0 0 ".repeat(curls)}`}
              fill="none"
              stroke={stroke}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#lar-streamers)" />
    </svg>
  );
}

const FOOTER_FIREWORKS = [
  { pos: "top-[12%] left-[26%]", size: "w-40 sm:w-56", color: GOLD, accent: PINK, delay: "-2s" },
  { pos: "bottom-[4%] -left-[3%]", size: "w-36 sm:w-52", color: TEAL, accent: CREAM, delay: "-4.2s" },
  { pos: "top-[16%] -right-[3%]", size: "w-40 sm:w-60", color: PINK, accent: GOLD, delay: "-5.8s" },
];

/** Dimmer fireworks behind the footer content. */
export function FooterFireworks() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 opacity-45">
      {FOOTER_FIREWORKS.map((f) => (
        <Firework key={f.pos} {...f} />
      ))}
    </div>
  );
}

/** Clinking champagne coupes and a hand-lettered toast under the footer brand. */
export function FooterToast() {
  return (
    <p className="mt-5 inline-flex items-center gap-2.5 -rotate-2 text-ochre-300">
      <svg viewBox="0 0 48 40" className="w-11 shrink-0" aria-hidden>
        {["rotate(12 14 24)", "translate(48 0) scale(-1 1) rotate(12 14 24)"].map((transform) => (
          <g key={transform} transform={transform}>
            <path d="M6 14 H22 C22 21 18 24 14 24 C10 24 6 21 6 14 Z" fill="var(--color-sun)" />
            <path
              d="M5 11 H23 C23 20 19 24 14 24 C9 24 5 20 5 11 Z M14 24 V36 M9 37 H19"
              fill="none"
              stroke="var(--color-cream)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ))}
        <path d="M24 1 V6 M17 3 L19 7 M31 3 L29 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="nye-hand text-2xl sm:text-3xl leading-none">
        Happy New Year! Cheers to {NEW_YEAR}!
      </span>
    </p>
  );
}
