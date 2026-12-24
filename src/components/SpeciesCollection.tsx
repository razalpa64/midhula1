import { useState } from "react";
import { ArrowUpRight, Check, LayoutGrid, List, Plus } from "lucide-react";
import {
  buildFishEnquiryMessage,
  buildWhatsAppUrl,
  FISH_CATEGORIES,
  FISH_COLLECTION,
  type FishCategory,
  type FishItem,
} from "../data/farmData";
import { DrawUnderline } from "./Doodles";

interface SpeciesCollectionProps {
  bagIds: string[];
  onToggleBag: (fish: FishItem) => void;
  onSelectFish: (fish: FishItem) => void;
}

export function SpeciesCollection({
  bagIds,
  onToggleBag,
  onSelectFish,
}: SpeciesCollectionProps) {
  const [category, setCategory] = useState<FishCategory>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [hoveredFish, setHoveredFish] = useState<FishItem | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const filtered =
    category === "All"
      ? FISH_COLLECTION
      : FISH_COLLECTION.filter((item) => item.category === category);

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <section
      id="collection"
      className="relative bg-[#f8eee8] py-24 sm:py-32 text-[#17120f]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div>
            <span className="inline-block rounded-full bg-[#cdeeea] border-2 border-[#17120f]/12 px-4 py-1 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0e8c88] -rotate-1">
              Curated Index
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-extrabold leading-[0.96] tracking-[-0.04em]">
              Fish, Shrimp &{" "}
              <span className="relative inline-block">
                <span className="font-serif-editorial italic font-normal text-[#0e8c88]">
                  Live Feeds
                </span>
                <DrawUnderline className="absolute -bottom-2 left-0 w-full h-4" />
              </span>
            </h2>
          </div>

          <div className="inline-flex items-center self-start lg:self-end rounded-full border-2 border-[#17120f] bg-[#fffaf6] p-1 shadow-[3px_3px_0_#17120f]">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-bold transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-[#17120f] text-[#f8eee8]"
                  : "text-[#4e423b] hover:text-[#17120f]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-bold transition-all cursor-pointer ${
                viewMode === "list"
                  ? "bg-[#17120f] text-[#f8eee8]"
                  : "text-[#4e423b] hover:text-[#17120f]"
              }`}
            >
              <List className="h-3.5 w-3.5" />
              Index
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 pb-10 mb-10 border-b-2 border-[#17120f]/12">
          {FISH_CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-[12.5px] font-bold transition-all cursor-pointer border-2 ${
                  active
                    ? "bg-[#0e8c88] border-[#17120f] text-[#fffaf6] shadow-[3px_3px_0_#17120f]"
                    : "border-[#17120f]/18 bg-[#fffaf6] text-[#17120f] hover:border-[#17120f]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((fish) => {
              const inBag = bagIds.includes(fish.id);
              return (
                <article
                  key={fish.id}
                  className="group flex flex-col overflow-hidden rounded-[26px] bg-[#fffaf6] border-2 border-[#17120f] shadow-[5px_5px_0_#17120f] hover:shadow-[7px_7px_0_#0e8c88] hover:-translate-y-1 transition-all duration-300"
                >
                  <button
                    type="button"
                    onClick={() => onSelectFish(fish)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#17120f] text-left cursor-pointer border-b-2 border-[#17120f]"
                  >
                    <img
                      src={fish.imageSrc}
                      alt={fish.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <img
                      src={fish.obsidianImageSrc}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="curtain-alt absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="rounded-full bg-[#0e8c88] border border-[#17120f] px-2.5 py-0.5 font-mono-meta text-[10px] font-bold text-[#fffaf6]">
                        {fish.index}
                      </span>
                      <span className="rounded-full bg-[#f8eee8]/95 border border-[#17120f]/20 px-2.5 py-0.5 font-mono-meta text-[10px] font-semibold text-[#17120f]">
                        {fish.category}
                      </span>
                    </div>
                    <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-[#17120f] px-3 py-1.5 text-[11px] font-bold text-[#f8eee8] opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                      Care Sheet
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </button>

                  <div className="p-6 flex flex-1 flex-col">
                    <h3 className="font-display text-[21px] font-extrabold tracking-[-0.025em] text-[#17120f] group-hover:text-[#0e8c88] transition-colors">
                      <button
                        type="button"
                        onClick={() => onSelectFish(fish)}
                        className="text-left cursor-pointer"
                      >
                        {fish.name}
                      </button>
                    </h3>
                    <p className="font-mono-meta text-[11px] italic text-[#7f6f65] mt-0.5">
                      {fish.scientificName}
                    </p>
                    <p className="mt-3 text-[14px] leading-[1.58] text-[#4e423b] line-clamp-2">
                      {fish.shortDescription}
                    </p>

                    <div className="mt-auto pt-5 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onToggleBag(fish)}
                        className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-[12.5px] font-bold transition-all cursor-pointer border-2 ${
                          inBag
                            ? "bg-[#17120f] border-[#17120f] text-[#f8eee8]"
                            : "border-[#17120f] bg-[#f8eee8] text-[#17120f] hover:bg-[#17120f] hover:text-[#f8eee8]"
                        }`}
                      >
                        {inBag ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Added to List
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            Add to Enquiry
                          </>
                        )}
                      </button>

                      <a
                        href={buildWhatsAppUrl(buildFishEnquiryMessage(fish.name))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#17120f] bg-[#0e8c88] text-[#fffaf6] transition-colors hover:bg-[#17120f]"
                        title={`Enquire about ${fish.name} on WhatsApp`}
                        aria-label={`Enquire about ${fish.name} on WhatsApp`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div
            className="relative"
            onMouseMove={handleListMouseMove}
            onMouseLeave={() => setHoveredFish(null)}
          >
            {hoveredFish && (
              <div
                className="pointer-events-none hidden lg:block absolute z-30 h-[200px] w-[270px] overflow-hidden rounded-[20px] border-2 border-[#17120f] shadow-[6px_6px_0_#0e8c88] bg-[#17120f]"
                style={{
                  transform: `translate3d(${cursorPos.x + 28}px, ${cursorPos.y - 100}px, 0)`,
                }}
              >
                <img
                  src={hoveredFish.obsidianImageSrc}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="flex flex-col gap-3">
              {filtered.map((fish) => {
                const inBag = bagIds.includes(fish.id);
                return (
                  <div
                    key={fish.id}
                    onMouseEnter={() => setHoveredFish(fish)}
                    className="group flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between rounded-[20px] bg-[#fffaf6] border-2 border-[#17120f] shadow-[3px_3px_0_#17120f] hover:shadow-[5px_5px_0_#0e8c88] transition-all duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectFish(fish)}
                      className="flex items-baseline gap-5 text-left cursor-pointer flex-1"
                    >
                      <span className="font-mono-meta text-[12px] font-bold text-[#0e8c88]">
                        {fish.index}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl sm:text-[26px] font-extrabold tracking-[-0.03em] text-[#17120f] group-hover:text-[#0e8c88] transition-colors">
                          {fish.name}
                        </h3>
                        <p className="font-mono-meta text-[11px] text-[#7f6f65] mt-1">
                          {fish.category} · {fish.careSheet.temperature} ·{" "}
                          {fish.careSheet.tankSize}
                        </p>
                      </div>
                    </button>

                    <div className="flex items-center gap-2 sm:pl-4">
                      <button
                        type="button"
                        onClick={() => onToggleBag(fish)}
                        className={`rounded-full px-4 py-2 text-[12px] font-bold transition-all cursor-pointer border-2 ${
                          inBag
                            ? "bg-[#17120f] border-[#17120f] text-[#f8eee8]"
                            : "border-[#17120f] bg-[#f8eee8] text-[#17120f] hover:bg-[#0e8c88] hover:text-[#fffaf6]"
                        }`}
                      >
                        {inBag ? "In List ✓" : "+ Enquiry"}
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectFish(fish)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#17120f] bg-[#0e8c88] text-[#fffaf6] hover:bg-[#17120f] transition-colors cursor-pointer"
                        aria-label={`View care sheet for ${fish.name}`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
