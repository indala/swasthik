// Line drawings of the shop's produce: outline first, then the finer texture.
const SHAPES = {
  almond: ["M50 6C74 24 84 58 68 80c-9 13-27 13-36 0C16 58 26 24 50 6Z", "M50 18c-6 18-8 42-2 68", "M40 34c-6 14-7 30-2 44", "M60 32c7 15 8 32 1 47"],
  cashew: ["M30 16c22-12 56 6 58 34 2 30-30 46-54 34-13-7-9-24 4-22 13 3 25-3 23-15-2-10-12-10-22-10-19 0-23-14-9-21Z", "M36 22c20-6 42 8 42 30", "M76 58c-6 16-22 24-36 18"],
  pistachio: ["M50 8C22 20 16 62 40 88c-4-26-2-54 10-80Z", "M50 8c28 12 34 54 10 80 4-26 2-54-10-80Z", "M50 26c-9 14-9 38 0 56 9-18 9-42 0-56Z", "M40 88q10 6 20 0"],
  walnut: ["M50 8c26 0 40 20 38 44-2 24-18 40-38 40S14 76 12 52C10 28 24 8 50 8Z", "M50 8c-6 14 6 24 0 40s6 28 0 44", "M32 22c10 4 2 14 12 18-12 2-20 8-12 18 10 2 2 14 12 18", "M68 22c-10 4-2 14-12 18 12 2 20 8 12 18-10 2-2 14-12 18"],
  fig: ["M50 10c2 14 36 30 34 54-2 18-18 28-34 28S18 82 16 64C14 40 48 24 50 10Z", "M50 10q2-6 10-7", "M50 24c-10 18-22 30-18 60", "M50 24c10 18 22 30 18 60", "M50 24v68"],
  date: ["M50 8c18 0 26 20 26 42S66 92 50 92 24 72 24 50 32 8 50 8Z", "M44 9q6-7 12 0", "M40 24c-6 16-6 36 0 52", "M54 20c6 20 6 42-2 62", "M64 34q4 16-2 32"],
};

// [shape, left %, top %, size px, start angle, hidden on phones]
const LAYOUT: [keyof typeof SHAPES, number, number, number, number, boolean][] = [
  ["almond", 3, 8, 74, -25, false],
  ["cashew", 88, 6, 92, 20, false],
  ["walnut", 1, 68, 104, 8, true],
  ["pistachio", 91, 70, 80, -18, false],
  ["fig", 46, 2, 60, 12, true],
  ["date", 43, 82, 62, 35, true],
];

export function FruitBackdrop() {
  return (
    <span aria-hidden="true" className="animate-on-scroll fruit-field">
      {LAYOUT.map(([shape, left, top, size, angle, wideOnly], i) => (
        <svg
          key={shape}
          viewBox="0 0 100 100"
          pathLength={1}
          className={`fruit ${wideOnly ? "max-md:hidden" : ""}`}
          style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, rotate: `${angle}deg`, animationDelay: `${-i * 1.7}s` }}
        >
          {SHAPES[shape].map((d, line) => (
            <path key={d} d={d} pathLength={1} style={{ "--step": `${i * 0.08 + line * 0.12}s` } as React.CSSProperties} />
          ))}
        </svg>
      ))}
    </span>
  );
}
