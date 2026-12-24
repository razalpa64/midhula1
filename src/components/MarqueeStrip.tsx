import { MARQUEE_ITEMS } from "../data/farmData";

export function MarqueeStrip() {
  const row = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      id="marquee"
      className="relative overflow-hidden border-y border-white/10 bg-tide/60 py-5 backdrop-blur-sm"
    >
      <div className="marquee-track gap-10 pr-10">
        {row.map((item, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10 whitespace-nowrap">
            <span className="font-display text-2xl font-extrabold tracking-[-0.03em] text-foam/90 sm:text-3xl">
              {item}
            </span>
            <span className="h-2.5 w-2.5 rotate-45 bg-aqua/80" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-abyss to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-abyss to-transparent" />
    </div>
  );
}
