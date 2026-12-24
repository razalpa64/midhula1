import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { FISH_COLLECTION, type FishItem } from "../data/farmData";
import { DrawUnderline } from "./Doodles";

gsap.registerPlugin(ScrollTrigger);

interface ObsidianShowcaseProps {
  onSelectFish: (fish: FishItem) => void;
}

export function ObsidianShowcase({ onSelectFish }: ObsidianShowcaseProps) {
  const featured = FISH_COLLECTION.filter((f) => f.featured);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Signature Pinned Scroll-Linked Horizontal Track on Desktop (>= 1024px)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollAmount() + 240}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(
                0.08,
                self.progress
              )})`;
            }
            const idx = Math.min(
              featured.length - 1,
              Math.floor(self.progress * featured.length)
            );
            setActiveIndex(idx);
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [featured.length]);

  const scrollMobileTo = (index: number) => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const clamped = Math.min(Math.max(index, 0), featured.length - 1);
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
    }
    setActiveIndex(clamped);
  };

  const tilts = [
    "-rotate-1",
    "rotate-1",
    "-rotate-[0.7deg]",
    "rotate-[1.2deg]",
    "-rotate-1",
  ];

  const renderCard = (fish: FishItem, idx: number) => (
    <article
      key={fish.id}
      onClick={() => onSelectFish(fish)}
      data-cursor="CARE SHEET"
      className={`group shrink-0 snap-start w-[82vw] sm:w-[430px] lg:w-[470px] overflow-hidden rounded-[30px] bg-[#f8eee8] text-[#17120f] border-2 border-[#f8eee8] shadow-[6px_6px_0_#0e8c88] cursor-pointer transition-all duration-500 hover:rotate-0 hover:-translate-y-2 ${
        tilts[idx % tilts.length]
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#17120f]">
        <img
          src={fish.obsidianImageSrc}
          alt={fish.imageAlt}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-107"
        />
        <span className="absolute top-4 left-4 rounded-full bg-[#0e8c88] px-3 py-1 font-mono-meta text-[10px] font-semibold uppercase tracking-[0.12em] text-[#fffaf6]">
          0{idx + 1} · {fish.category}
        </span>
        <span className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f8eee8] border-2 border-[#17120f] text-[#17120f] transition-all duration-300 group-hover:bg-[#0e8c88] group-hover:text-[#fffaf6] group-hover:rotate-45">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="p-6">
        <div className="font-mono-meta text-[11px] italic text-[#7f6f65]">
          {fish.scientificName}
        </div>
        <h3 className="mt-1 font-display text-2xl font-extrabold tracking-[-0.03em] group-hover:text-[#0e8c88] transition-colors">
          {fish.name}
        </h3>
        <p className="mt-2 text-[14px] leading-[1.55] text-[#4e423b] line-clamp-2">
          {fish.shortDescription}
        </p>
        <div className="mt-5 flex items-center justify-between pt-3 border-t-2 border-[#17120f]/10 font-mono-meta text-[11px] font-semibold">
          <span>{fish.careSheet.temperature}</span>
          <span className="text-[#0e8c88]">Open Care Sheet →</span>
        </div>
      </div>
    </article>
  );

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative bg-[#17120f] text-[#f8eee8] py-20 sm:py-24 lg:min-h-[100svh] lg:flex lg:flex-col lg:justify-center rounded-[36px] sm:rounded-[52px] mx-2 sm:mx-4 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <span className="inline-block rounded-full bg-[#0e8c88] px-4 py-1 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.14em] text-[#fffaf6] -rotate-2">
              Selected Strains
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
              Meet our{" "}
              <span className="relative inline-block">
                <span className="font-serif-editorial italic font-normal text-[#0e8c88]">
                  showstoppers
                </span>
                <DrawUnderline className="absolute -bottom-2 left-0 w-full h-4" />
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden lg:inline font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#f8eee8]/60">
              Scroll to glide →
            </span>
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => scrollMobileTo(activeIndex - 1)}
                disabled={activeIndex === 0}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#f8eee8]/25 text-[#f8eee8] disabled:opacity-30 cursor-pointer"
                aria-label="Previous specimen"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollMobileTo(activeIndex + 1)}
                disabled={activeIndex === featured.length - 1}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#f8eee8]/25 text-[#f8eee8] disabled:opacity-30 cursor-pointer"
                aria-label="Next specimen"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Pinned Horizontal Track */}
      <div className="hidden lg:block w-full overflow-hidden py-5">
        <div
          ref={trackRef}
          className="flex gap-8 will-change-transform"
          style={{
            paddingLeft: "max(2rem, calc((100vw - 1400px) / 2 + 2rem))",
            paddingRight: "8rem",
          }}
        >
          {featured.map((fish, idx) => renderCard(fish, idx))}
        </div>
      </div>

      {/* Mobile / Tablet Smooth Touch Scroll Track */}
      <div
        ref={mobileTrackRef}
        className="flex lg:hidden gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 sm:px-8 py-5"
      >
        {featured.map((fish, idx) => renderCard(fish, idx))}
      </div>

      {/* Scroll Progress Rail */}
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 mt-6 flex items-center gap-4">
        <span className="font-mono-meta text-[11px] text-[#f8eee8]/65 tabular-nums">
          0{activeIndex + 1}
        </span>
        <div className="relative h-[3px] flex-1 bg-[#f8eee8]/14 rounded-full overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#0e8c88] transition-transform duration-150"
            style={{
              transform: `scaleX(${(activeIndex + 1) / featured.length})`,
            }}
          />
        </div>
        <span className="font-mono-meta text-[11px] text-[#f8eee8]/65 tabular-nums">
          0{featured.length}
        </span>
      </div>
    </section>
  );
}
