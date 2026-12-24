import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, LayoutGrid, List, Plus } from "lucide-react";
import {
  buildFishEnquiryMessage,
  buildWhatsAppUrl,
  FISH_CATEGORIES,
  FISH_COLLECTION,
  type FishCategory,
  type FishItem,
} from "../data/farmData";
import { SplitWords, gsap, reducedMotion } from "../lib/motion";

interface SpeciesCollectionProps {
  bagIds: string[];
  onToggleBag: (fish: FishItem) => void;
  onSelectFish: (fish: FishItem) => void;
}

export function SpeciesCollection({ bagIds, onToggleBag, onSelectFish }: SpeciesCollectionProps) {
  const [category, setCategory] = useState<FishCategory>("All");
  const [mode, setMode] = useState<"grid" | "index">("grid");
  const scopeRef = useRef<HTMLDivElement>(null);

  const filtered =
    category === "All" ? FISH_COLLECTION : FISH_COLLECTION.filter((f) => f.category === category);

  // Re-stagger items whenever the filter or layout changes
  useLayoutEffect(() => {
    const el = scopeRef.current;
    if (!el || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".species-item",
        { y: 34, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.06, ease: "expo.out", clearProps: "transform,opacity" }
      );
    }, el);
    return () => ctx.revert();
  }, [category, mode]);

  return (
    <section id="collection" className="relative py-32 sm:py-44">
      <div ref={scopeRef} className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="eyebrow text-aqua">Curated index · {FISH_COLLECTION.length} listings</span>
            <SplitWords
              as="h2"
              text="Fish, shrimp & live feeds."
              className="mt-5 font-display text-[clamp(2.4rem,5.6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-foam"
            />
          </div>
          <div className="inline-flex items-center self-start rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-md lg:self-end">
            {(
              [
                { id: "grid", label: "Grid", Icon: LayoutGrid },
                { id: "index", label: "Index", Icon: List },
              ] as const
            ).map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-bold transition-all ${
                  mode === id ? "bg-aqua text-abyss" : "text-mist hover:text-foam"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-12 flex flex-wrap gap-2">
          {FISH_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${
                cat === category
                  ? "bg-foam text-abyss"
                  : "border border-white/15 text-mist hover:border-aqua/50 hover:text-foam"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {mode === "grid" ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((fish) => {
              const inBag = bagIds.includes(fish.id);
              return (
                <article
                  key={fish.id}
                  className="species-item group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-deep/60 transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-aqua/35 hover:shadow-aqua"
                >
                  <button
                    type="button"
                    data-cursor="open"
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
                      className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-abyss/70 px-3 py-1 font-mono text-[10px] font-semibold text-aqua backdrop-blur-md">
                      {fish.index}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="eyebrow text-[10px] text-aqua">{fish.category}</div>
                    <h3 className="mt-2 font-display text-xl font-extrabold tracking-[-0.03em] text-foam">{fish.name}</h3>
                    <p className="mt-1 font-serif text-[15px] italic text-mist/70">{fish.scientificName}</p>
                    <p className="mt-4 text-[14px] leading-relaxed text-mist">{fish.shortDescription}</p>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                      <button
                        type="button"
                        onClick={() => onToggleBag(fish)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-bold transition-colors ${
                          inBag ? "bg-aqua text-abyss" : "border border-white/20 text-foam hover:border-aqua hover:text-aqua"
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
              );
            })}
          </div>
        ) : (
          <div className="border-t border-white/10">
            {filtered.map((fish) => {
              const inBag = bagIds.includes(fish.id);
              return (
                <div
                  key={fish.id}
                  className="species-item group relative flex flex-col gap-4 overflow-hidden border-b border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between"
                >
                  <button
                    type="button"
                    data-cursor="open"
                    onClick={() => onSelectFish(fish)}
                    className="flex items-baseline gap-5 text-left"
                  >
                    <span className="font-mono text-[12px] text-aqua">{fish.index}</span>
                    <span className="font-display text-2xl font-extrabold tracking-[-0.035em] text-foam transition-transform duration-500 group-hover:translate-x-3 group-hover:text-aqua sm:text-4xl">
                      {fish.name}
                    </span>
                  </button>
                  <div className="flex items-center gap-4 pl-10 sm:pl-0">
                    <span className="eyebrow text-[10px] text-mist/70">{fish.category}</span>
                    <button
                      type="button"
                      onClick={() => onToggleBag(fish)}
                      className={`cursor-pointer rounded-full px-4 py-2 text-[12px] font-bold ${
                        inBag ? "bg-aqua text-abyss" : "border border-white/20 text-foam hover:border-aqua"
                      }`}
                    >
                      {inBag ? "In list" : "Add"}
                    </button>
                  </div>
                  <div className="pointer-events-none absolute right-16 top-1/2 hidden h-36 w-56 -translate-y-1/2 overflow-hidden rounded-2xl lg:block [clip-path:inset(0_0_0_100%)] transition-[clip-path] duration-700 group-hover:[clip-path:inset(0_0_0_0)]">
                    <img src={fish.obsidianImageSrc} alt="" className="h-full w-full object-cover" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
