import { MARQUEE_ITEMS } from "../data/farmData";

export function MarqueeStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="relative overflow-hidden bg-[#0e8c88] py-4 text-[#fffaf6] select-none border-y-2 border-[#17120f]"
      aria-label="Midhula Farm Hut highlights"
    >
      <div className="marquee-track items-center gap-10">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10 shrink-0">
            <span className="font-display text-[15px] sm:text-[18px] font-bold tracking-[-0.02em] whitespace-nowrap">
              {item}
            </span>
            <span className="inline-block h-2 w-2 rounded-full bg-[#17120f] shrink-0" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
