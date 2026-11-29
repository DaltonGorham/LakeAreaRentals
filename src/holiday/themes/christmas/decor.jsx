/* Vintage C9 bulb colors, in the order they repeat along the strand */
const BULBS = [
  { x: 30, tilt: -8, fill: "var(--color-rust-500)" },
  { x: 90, tilt: 6, fill: "var(--color-ochre-500)" },
  { x: 150, tilt: -5, fill: "var(--color-lake-500)" },
  { x: 210, tilt: 9, fill: "var(--color-forest-300)" },
];

/**
 * A strand of 1950s C9 bulbs swagged along the bottom edge of the header.
 * Place it as a direct child of the (relative) header.
 * Purely decorative.
 */
export function BulbStrand() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-full -mt-[3px] h-11 w-full"
    >
      <defs>
        <pattern id="lar-c9-strand" width="240" height="44" patternUnits="userSpaceOnUse">
          <path
            d="M0 3 Q30 16 60 3 Q90 16 120 3 Q150 16 180 3 Q210 16 240 3"
            fill="none"
            stroke="var(--color-forest-900)"
            strokeWidth="1.6"
          />
          {BULBS.map(({ x, tilt, fill }) => (
            <g key={x} transform={`rotate(${tilt} ${x} 10)`}>
              <rect x={x - 3.5} y="8.5" width="7" height="7" rx="1" fill="var(--color-forest-900)" />
              <path
                d={`M${x - 5} 15 C${x - 7} 23 ${x - 2.5} 33 ${x} 36 C${x + 2.5} 33 ${x + 7} 23 ${x + 5} 15 Z`}
                fill={fill}
                stroke="var(--color-ink)"
                strokeOpacity="0.35"
                strokeWidth="0.75"
              />
              <ellipse cx={x - 1.8} cy="21" rx="1.2" ry="4" fill="#fff" opacity="0.55" />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#lar-c9-strand)" />
    </svg>
  );
}

/* Mid-century "atomic" starbursts scattered in the hero: position, size, rotation */
const STARBURSTS = [
  { pos: "top-[8%] left-[44%]", size: "w-9", rot: 0 },
  { pos: "top-[30%] left-[52%]", size: "w-5", rot: 20 },
  { pos: "bottom-[16%] left-[3%]", size: "w-6", rot: 10 },
  { pos: "bottom-[10%] left-[40%]", size: "w-10", rot: -12 },
  { pos: "top-[12%] right-[2%]", size: "w-5", rot: 30 },
  { pos: "top-[4%] left-[24%]", size: "w-4", rot: 15 },
  { pos: "top-[7%] right-[34%]", size: "w-6", rot: -20 },
  { pos: "top-[55%] left-[57%]", size: "w-7", rot: 5 },
  { pos: "bottom-[38%] left-[53%]", size: "w-4", rot: 25 },
  { pos: "bottom-[5%] right-[12%]", size: "w-8", rot: -8 },
  { pos: "bottom-[4%] left-[22%]", size: "w-4", rot: 35 },
];

/** Eight-point sparkle: four long rays, four short ones. */
const STARBURST_PATH = Array.from({ length: 16 }, (_, i) => {
  const a = (i * Math.PI) / 8 - Math.PI / 2;
  const r = i % 4 === 0 ? 20 : i % 2 === 0 ? 10 : 2.6;
  return `${(20 + Math.cos(a) * r).toFixed(2)},${(20 + Math.sin(a) * r).toFixed(2)}`;
}).join(" ");

/** Faded gold starbursts in the hero background, like a 1950s greeting card. */
export function Starbursts() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden sm:block">
      {STARBURSTS.map(({ pos, size, rot }) => (
        <svg
          key={pos}
          viewBox="0 0 40 40"
          className={`absolute ${pos} ${size} text-ochre-500 opacity-60`}
          style={{ transform: `rotate(${rot}deg)` }}
        >
          <polygon points={STARBURST_PATH} fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}

/**
 * Ribbon and bow that wrap a category card like a present.
 * The parent must be `relative`; the ribbon runs the height of the 4:3 photo.
 */
export function GiftBow() {
  return (
    <>
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 aspect-[4/3]">
        <span className="absolute right-7 inset-y-0 w-2.5 bg-rust-500 shadow-[1px_0_0_rgb(28_31_23/0.2)]" />
      </span>
      <svg
        aria-hidden
        viewBox="0 0 44 30"
        className="pointer-events-none absolute -top-4 right-[11px] z-10 w-11 drop-shadow-[1px_2px_0_rgb(28_31_23/0.3)]"
      >
        <path d="M22 15 C14 2 2 2 4 11 C5 17 14 17 22 15 Z" fill="var(--color-rust-500)" />
        <path d="M22 15 C30 2 42 2 40 11 C39 17 30 17 22 15 Z" fill="var(--color-rust-500)" />
        <path d="M22 15 L14 29 L18 28 L22 18 Z" fill="var(--color-rust-700)" />
        <path d="M22 15 L30 29 L26 28 L22 18 Z" fill="var(--color-rust-700)" />
        <path d="M22 15 C16 9 9 7 8 11" fill="none" stroke="var(--color-rust-700)" strokeWidth="1" />
        <path d="M22 15 C28 9 35 7 36 11" fill="none" stroke="var(--color-rust-700)" strokeWidth="1" />
        <circle cx="22" cy="15" r="4" fill="var(--color-ochre-500)" />
      </svg>
    </>
  );
}

/**
 * Perforated postage stamp pinned to the hero postcard.
 */
export function GreetingStamp() {
  return (
    <div className="xmas-stamp absolute -top-7 -right-2 sm:-right-6 z-10 rotate-[7deg] w-[7.5rem] sm:w-[8.5rem] p-2 shadow-stamp-sm">
      <div className="border-2 border-dashed border-rust-500 bg-cream px-2 pt-2.5 pb-2 text-center">
        <svg viewBox="0 0 48 52" className="mx-auto w-9 sm:w-10" aria-hidden>
          <path
            d="M24 3l2 4.2 4.6.6-3.4 3.1.9 4.5L24 13.2l-4.1 2.2.9-4.5-3.4-3.1 4.6-.6z"
            fill="var(--color-ochre-500)"
          />
          <path
            d="M24 15 L13 28 h5 L9 39 h6 L5 47 h38 l-10-8 h6 l-9-11 h5 z"
            fill="var(--color-forest-500)"
          />
          <rect x="21" y="47" width="6" height="5" fill="var(--color-rust-700)" />
          <circle cx="19" cy="31" r="1.6" fill="var(--color-rust-500)" />
          <circle cx="29" cy="36" r="1.6" fill="var(--color-ochre-300)" />
          <circle cx="17" cy="42" r="1.6" fill="var(--color-lake-300)" />
          <circle cx="31" cy="44" r="1.6" fill="var(--color-rust-500)" />
        </svg>
        <p className="xmas-hand mt-1 text-rust-700 text-xl sm:text-2xl leading-[0.95]">
          Season's Greetings
        </p>
      </div>
    </div>
  );
}

/**
 * Candy-cane striped border laid over a box. The parent must be `relative`.
 */
export function CandyCaneFrame() {
  return <span aria-hidden className="xmas-candy-frame pointer-events-none absolute inset-0 z-10" />;
}

/**
 * The page's paper color dripping over the top of the footer, like snow or
 * icing along the edge of an old Christmas card. Parent: the relative <footer>.
 */
export function SnowDrift() {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-6 w-full">
      <defs>
        <pattern id="lar-snow-drift" width="60" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M0 0H60V7C56 7 55 15 50 15C45 15 46 7 40 7C37 7 37 11 33 11C29 11 30 7 24 7C20 7 21 21 15 21C9 21 11 7 5 7C2 7 0 7 0 7Z"
            fill="var(--color-paper)"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#lar-snow-drift)" />
    </svg>
  );
}

/** A still dusting of snow flecks behind the footer content. */
export function SnowFlecks() {
  return <div aria-hidden className="xmas-snow pointer-events-none absolute inset-0" />;
}

/** Holly sprig and a hand-lettered greeting under the footer brand. */
export function FooterGreeting() {
  return (
    <p className="mt-5 inline-flex items-center gap-2.5 -rotate-2 text-ochre-300">
      <svg viewBox="0 0 40 28" className="w-9 shrink-0" aria-hidden>
        <path
          d="M20 16 C16 10 10 12 6 8 C7 12 3 13 2 16 C6 15 7 19 11 18 C10 22 14 22 16 24 C16 20 20 19 20 16 Z"
          fill="var(--color-forest-300)"
        />
        <path
          d="M20 16 C24 10 30 12 34 8 C33 12 37 13 38 16 C34 15 33 19 29 18 C30 22 26 22 24 24 C24 20 20 19 20 16 Z"
          fill="var(--color-forest-300)"
        />
        <circle cx="17" cy="14" r="3" fill="var(--color-rust-500)" />
        <circle cx="23" cy="14" r="3" fill="var(--color-rust-500)" />
        <circle cx="20" cy="10" r="3" fill="var(--color-rust-500)" />
      </svg>
      <span className="xmas-hand text-2xl sm:text-3xl leading-none">Merry Christmas and happy holidays!</span>
    </p>
  );
}
