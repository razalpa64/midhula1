import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, LayoutGrid, List, Plus } from "lucide-react";
import {
  buildFishEnquiryMessage,
  buildWhatsAppUrl,
  FISH_CATEGORIES,
  FISH_COLLECTION,
  type FishCategory,
  type FishItem,
} from "../data/farmData";
import { Reveal, SplitReveal, prefersReducedMotion } from "../lib/anim";

interface SpeciesCollectionProps {
  bagIds: string[];
  onToggleBag: (fish: FishItem) => void;
  onSelectFish: (fish: FishItem) => void;
}

export function SpeciesCollection({ bagIds, onToggleBag, onSelectFish }: SpeciesCollectionProps) {
  const [category, setCategory] = useState<FishCategory>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [hovered, setHovered] = useState<FishItem | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const filtered =
    category === "All" ? FISH_COLLECTION : FISH_COLLECTION.filter((f) => f.category === category);

  // Floating preview follows pointer in list mode (lerped, not React state)
  useEffect(() => {
    if (viewMode !== "list" || prefersReducedMotion()) return;
    const el = previewRef.current;
    if (!el) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      el.style.transform = `translate3d(${cx + 28}px, ${cy - 120}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, [viewMode]);

  return (
    <section id="collection" className="relative py-32 sm:py-44">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.25em] text-aqua">
                Curated index · {FISH_COLLECTION.length} listings
              </span>
            </Reveal>
            <SplitReveal
              as="h2"
              text="Fish, shrimp & live feeds."
              className="mt-5 font-display text-[clamp(2.4rem,5.6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-foam"
            />
          </div>
          <Reveal>
            <div className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] p-1 backdrop-blur-md">
              {(
                [
                  { id: "grid", label: "Grid", Icon: LayoutGrid },
                  { id: "list", label: "Index", Icon: List },
                ] as const
              ).map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewMode(id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-bold transition-all cursor-pointer ${
                    viewMode === id ? "bg-aqua text-abyss" : "text-mist hover:text-foam"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mb-12 flex flex-wrap gap-2">
          {FISH_CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-foam text-abyss"
                    : "border border-white/15 text-mist hover:border-aqua/50 hover:text-foam"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((fish, i) => {
              const inBag = bagIds.includes(fish.id);
              return (
                <Reveal key={fish.id} delay={(i % 3) * 0.06}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-tide transition-all duration-500 hover:-translate-y-1.5 hover:border-aqua/35 hover:shadow-aqua">
                    <button
                      type="button"
                      data-cursor="Care"
                      onClick={() => onSelectFish(fish)}
                      className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden text-left"
                    >
                      <img
                        src={fish.imageSrc}
                        alt={fish.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                      />
                      <img
                        src={fish.hoverImageSrc}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="curtain-alt absolute inset-0 h-full w-full object-cover"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-abyss/70 px-3 py-1 font-mono-meta text-[10px] font-semibold text-aqua backdrop-blur-md">
                        {fish.index}
                      </span>
                    </button>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="font-mono-meta text-[10.5px] uppercase tracking-[0.16em] text-aqua">
                        {fish.category}
                      </div>
                      <h3 className="mt-2 font-display text-xl font-extrabold tracking-[-0.03em] text-foam">
                        {fish.name}
                      </h3>
                      <p className="mt-1 font-serif-editorial text-[15px] italic text-mist-soft">{fish.scientificName}</p>
                      <p className="mt-4 text-[14px] leading-relaxed text-mist">{fish.shortDescription}</p>
                      <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                        <button
                          type="button"
                          onClick={() => onToggleBag(fish)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-bold transition-colors cursor-pointer ${
                            inBag
                              ? "bg-aqua text-abyss"
                              : "border border-white/20 text-foam hover:border-aqua hover:text-aqua"
                          }`}
                        >
                          {inBag ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                          {inBag ? "In list" : "Add to list"}
                        </button>
                        <a
                          href={buildWhatsAppUrl(buildFishEnquiryMessage(fish.name))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[12.5px] font-bold text-mist hover:text-aqua"
                        >
                          Enquire <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <div className="relative divide-y divide-white/10 border-y border-white/10">
            {filtered.map((fish) => {
              const inBag = bagIds.includes(fish.id);
              return (
                <div
                  key={fish.id}
                  onMouseEnter={() => setHovered(fish)}
                  onMouseLeave={() => setHovered(null)}
                  className="group flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between"
                >
                  <button
                    type="button"
                    onClick={() => onSelectFish(fish)}
                    className="flex items-baseline gap-5 text-left cursor-pointer"
                  >
                    <span className="font-mono-meta text-[12px] text-aqua">{fish.index}</span>
                    <span className="font-display text-2xl font-extrabold tracking-[-0.035em] text-foam transition-all duration-500 group-hover:translate-x-3 group-hover:text-aqua sm:text-4xl">
                      {fish.name}
                    </span>
                  </button>
                  <div className="flex items-center gap-4 pl-10 sm:pl-0">
                    <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-mist-soft">{fish.category}</span>
                    <button
                      type="button"
                      onClick={() => onToggleBag(fish)}
                      className={`rounded-full px-4 py-2 text-[12px] font-bold cursor-pointer ${
                        inBag ? "bg-aqua text-abyss" : "border border-white/20 text-foam hover:border-aqua"
                      }`}
                    >
                      {inBag ? "In list" : "Add"}
                    </button>
                  </div>
                </div>
              );
            })}
            <div
              ref={previewRef}
              aria-hidden="true"
              className={`pointer-events-none fixed left-0 top-0 z-[60] hidden w-[300px] overflow-hidden rounded-2xl border border-white/15 shadow-glass transition-opacity duration-300 lg:block ${
                hovered ? "opacity-100" : "opacity-0"
              }`}
            >
              {hovered && <img src={hovered.obsidianImageSrc} alt="" className="aspect-[4/3] w-full object-cover" />}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
