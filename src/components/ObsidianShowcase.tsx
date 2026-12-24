import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { FISH_COLLECTION, type FishItem } from "../data/farmData";
import { prefersReducedMotion, Reveal } from "../lib/anim";

interface ObsidianShowcaseProps {
  onSelectFish: (fish: FishItem) => void;
}

/**
 * Pinned, scroll-scrubbed horizontal gallery. On desktop the vertical scroll
 * drives a horizontal track; on touch it becomes a native swipe rail.
 */
export function ObsidianShowcase({ onSelectFish }: ObsidianShowcaseProps) {
  const wrapRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const items = FISH_COLLECTION.filter((f) => f.featured);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;
    const mm = window.matchMedia("(min-width: 1024px)");
    if (!mm.matches || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const distance = () => track.scrollWidth - window.innerWidth + 120;
      const tween = gsap.to(track, {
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
            setCurrent(Math.min(items.length - 1, Math.round(self.progress * (items.length - 1))));
          },
        },
      });
      return () => tween.kill();
    }, wrap);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [items.length]);

  return (
    <section id="showcase" ref={wrapRef} className="relative overflow-hidden py-24 lg:py-0 lg:h-screen">
      <div className="mx-auto flex max-w-[1440px] items-end justify-between gap-6 px-5 sm:px-8 lg:pt-28">
        <Reveal>
          <span className="font-mono-meta text-[11px] uppercase tracking-[0.25em] text-aqua">02 — Showcase</span>
          <h2 className="mt-4 font-display text-[clamp(2.6rem,6vw,5.6rem)] font-extrabold leading-[0.92] tracking-[-0.05em] text-foam">
            Featured <span className="font-serif-editorial italic font-normal text-aqua">strains</span>
          </h2>
        </Reveal>
        <div className="hidden lg:block w-64">
          <div className="mb-3 flex justify-between font-mono-meta text-[11px] text-mist-soft">
            <span>{String(current + 1).padStart(2, "0")}</span>
            <span>{String(items.length).padStart(2, "0")}</span>
          </div>
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
            <div ref={barRef} className="h-full w-full origin-left bg-aqua" style={{ transform: "scaleX(0)" }} />
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="mt-12 flex gap-6 overflow-x-auto px-5 pb-6 sm:px-8 lg:mt-16 lg:overflow-visible lg:pl-[max(2rem,calc((100vw-1440px)/2+2rem))] lg:pr-16 no-scrollbar snap-x snap-mandatory lg:snap-none"
      >
        {items.map((fish, i) => (
          <article
            key={fish.id}
            data-cursor="Open"
            onClick={() => onSelectFish(fish)}
            className="group relative h-[62vh] w-[82vw] shrink-0 cursor-pointer snap-center overflow-hidden rounded-[2rem] border border-white/10 bg-tide sm:w-[46vw] lg:h-[68vh] lg:w-[36vw] xl:w-[30vw]"
          >
            <img
              src={fish.obsidianImageSrc}
              alt={fish.imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/30 to-transparent" />
            <div className="absolute left-6 top-6 font-mono-meta text-[11px] tracking-[0.2em] text-aqua">
              {fish.index}
            </div>
            <div className="absolute inset-x-6 bottom-6">
              <div className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-mist">{fish.category}</div>
              <h3 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.04em] text-foam sm:text-4xl">
                {fish.name}
              </h3>
              <p className="mt-3 max-w-sm translate-y-3 text-sm leading-relaxed text-mist opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {fish.shortDescription}
              </p>
              <div className="mt-5 flex items-center gap-2 text-sm font-bold text-aqua">
                Care sheet <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-12" />
              </div>
            </div>
            {i === 0 && <div className="shimmer-border rounded-[2rem]" />}
          </article>
        ))}
      </div>
    </section>
  );
}
