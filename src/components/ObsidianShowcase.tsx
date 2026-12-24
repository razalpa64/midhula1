import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { FISH_COLLECTION, type FishItem } from "../data/farmData";
import { gsap, reducedMotion } from "../lib/motion";

interface ObsidianShowcaseProps {
  onSelectFish: (fish: FishItem) => void;
}

/**
 * Pinned horizontal gallery on desktop: vertical scroll drives the track.
 * On touch and small screens it becomes a native swipe rail.
 */
export function ObsidianShowcase({ onSelectFish }: ObsidianShowcaseProps) {
  const wrapRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const items = FISH_COLLECTION.filter((f) => f.featured);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track || reducedMotion()) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;

    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section id="showcase" ref={wrapRef} className="relative overflow-hidden py-24 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0">
      <div className="mx-auto flex w-full max-w-[1320px] items-end justify-between gap-6 px-5 sm:px-8">
        <div>
          <span className="eyebrow text-aqua">02 — Showcase</span>
          <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.6rem)] font-extrabold leading-[0.92] tracking-[-0.05em] text-foam">
            Featured <span className="font-serif font-normal italic text-aqua">strains</span>
          </h2>
        </div>
        <div className="hidden w-56 lg:block">
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
            <div ref={barRef} className="h-full w-full origin-left bg-aqua" style={{ transform: "scaleX(0)" }} />
          </div>
          <div className="mt-3 eyebrow text-mist/60">Scroll to explore · {items.length} strains</div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar mt-12 flex gap-6 overflow-x-auto px-5 pb-6 sm:px-8 lg:mt-14 lg:overflow-visible lg:px-[max(2rem,calc((100vw-1320px)/2+2rem))]"
      >
        {items.map((fish) => (
          <article
            key={fish.id}
            data-cursor="open"
            onClick={() => onSelectFish(fish)}
            className="group relative h-[62svh] w-[80vw] shrink-0 cursor-pointer overflow-hidden rounded-[2rem] bg-deep sm:w-[46vw] lg:h-[66svh] lg:w-[34vw]"
          >
            <img
              src={fish.obsidianImageSrc}
              alt={fish.imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/25 to-transparent" />
            <div className="absolute left-6 top-6 eyebrow text-aqua">{fish.index}</div>
            <div className="absolute inset-x-6 bottom-6">
              <div className="eyebrow text-mist">{fish.category}</div>
              <h3 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.04em] text-foam sm:text-4xl">{fish.name}</h3>
              <p className="mt-3 max-w-sm translate-y-3 text-sm leading-relaxed text-mist opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {fish.shortDescription}
              </p>
              <div className="mt-5 flex items-center gap-2 text-sm font-bold text-aqua">
                Care sheet <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-12" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
