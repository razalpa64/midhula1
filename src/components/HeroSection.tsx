import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { ArrowDownRight, MessageCircle } from "lucide-react";
import {
  BRAND_INFO,
  FISH_COLLECTION,
  HERO_SLIDES,
  PROOF_METRICS,
  type FishItem,
} from "../data/farmData";
import { Counter, SplitWords, gsap, reducedMotion } from "../lib/motion";
import { Magnetic } from "./Magnetic";

interface HeroSectionProps {
  ready: boolean;
  onSelectFish: (fish: FishItem) => void;
}

/**
 * Scroll-driven hero: the photo starts as a rounded window and opens to the
 * full frame as you scroll. Hovering the photo ripples it like water.
 */
export function HeroSection({ ready, onSelectFish }: HeroSectionProps) {
  const wrapRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const slides = HERO_SLIDES;
  const betta = FISH_COLLECTION.find((f) => f.id === "betta-fish") ?? FISH_COLLECTION[0];

  // Entrance
  useEffect(() => {
    if (!ready || reducedMotion() || !wrapRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-in", { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: "expo.out", delay: 0.1 });
    }, wrapRef);
    return () => ctx.revert();
  }, [ready]);

  // Scroll: window opens, copy recedes
  useEffect(() => {
    if (reducedMotion() || !wrapRef.current) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: wrapRef.current, start: "top top", end: "bottom bottom", scrub: 0.6 } })
        .fromTo(stageRef.current, { clipPath: "inset(16% 18% 16% 18% round 48%)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" }, 0)
        .to(copyRef.current, { yPercent: -16, opacity: 0.15, ease: "none" }, 0);
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  // Auto-cycle slides
  useEffect(() => {
    const id = window.setInterval(() => setActive((i) => (i + 1) % slides.length), 5200);
    return () => window.clearInterval(id);
  }, [slides.length]);

  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (reducedMotion() || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(e.currentTarget, { rotateY: px * 7, rotateX: -py * 5, duration: 0.8, ease: "power3.out" });
  };

  const onEnter = () => {
    const map = document.getElementById("water-map");
    if (map && !reducedMotion()) gsap.to(map, { attr: { scale: 26 }, duration: 0.7, ease: "power2.out" });
  };

  const onLeave = (e: RPointerEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, { rotateY: 0, rotateX: 0, duration: 1.1, ease: "power3.out" });
    const map = document.getElementById("water-map");
    if (map) gsap.to(map, { attr: { scale: 0 }, duration: 1.4, ease: "power2.out" });
  };

  return (
    <section id="top" ref={wrapRef} className="relative h-[190svh]">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 px-5 pt-20 sm:px-8 lg:grid-cols-12 lg:pt-0">
          <div ref={copyRef} className="relative z-10 lg:col-span-6">
            <div className="hero-in mb-7 inline-flex items-center gap-2.5 rounded-full border border-aqua/25 bg-aqua/[0.07] px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-aqua" />
              </span>
              <span className="eyebrow text-aqua">Live batches · Thrissur, Kerala</span>
            </div>

            <h1 className="font-display text-[clamp(3.2rem,8.2vw,7.4rem)] font-extrabold leading-[0.9] tracking-[-0.055em] text-foam">
              <SplitWords text="Living colour," as="span" className="block" />
              <span className="hero-in block font-serif text-[1.08em] font-normal italic tracking-[-0.02em] text-shine">
                in still water.
              </span>
            </h1>

            <p className="hero-in mt-8 max-w-[34rem] text-[17px] leading-relaxed text-mist sm:text-lg">
              Midhula Farm Hut raises ornamental fish, shrimp and live feeds in shade-netted ponds.
              Hand-picked strains, oxygen-packed courier to every corner of India.
            </p>

            <div className="hero-in mt-10 flex flex-wrap items-center gap-3">
              <Magnetic strength={0.25}>
                <a
                  href={BRAND_INFO.defaultWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="chat"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-aqua py-3.5 pl-5 pr-3 text-[15px] font-bold text-abyss shadow-aqua transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enquire on WhatsApp
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-abyss text-aqua transition-transform group-hover:rotate-45">
                    <ArrowDownRight className="h-3.5 w-3.5 -rotate-45" />
                  </span>
                </a>
              </Magnetic>
              <a
                href="#collection"
                data-cursor="browse"
                className="inline-flex items-center rounded-full border border-foam/20 bg-white/[0.04] px-6 py-3.5 text-[15px] font-semibold text-foam backdrop-blur-md transition-colors hover:border-aqua/50 hover:text-aqua"
              >
                Explore varieties
              </a>
            </div>

            <div className="hero-in mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-7 sm:grid-cols-4">
              {PROOF_METRICS.map((m) => (
                <div key={m.id}>
                  <div className="font-display text-3xl font-extrabold tracking-[-0.04em] text-foam">
                    <Counter value={m.value} decimals={m.decimals ?? 0} suffix={m.suffix} />
                  </div>
                  <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-mist/70">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div
              ref={stageRef}
              onPointerMove={onMove}
              onPointerEnter={onEnter}
              onPointerLeave={onLeave}
              className="relative mx-auto aspect-[4/5] w-full max-w-[540px] overflow-hidden rounded-[2.25rem] bg-deep shadow-deep [transform-style:preserve-3d]"
              style={{ perspective: 1200 }}
            >
              {slides.map((s, i) => (
                <img
                  key={s.id}
                  src={s.imageSrc}
                  alt={s.imageAlt}
                  loading={i === 0 ? "eager" : "lazy"}
                  className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1400ms] ease-out ${
                    i === active ? "scale-105 opacity-100" : "scale-100 opacity-0"
                  }`}
                  style={{ filter: "url(#water-ripple)" }}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-abyss/90 via-abyss/10 to-transparent" />

              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                <div className="glass rounded-2xl px-4 py-3">
                  <div className="eyebrow text-aqua">
                    {slides[active].index} / 0{slides.length}
                  </div>
                  <div className="mt-1 font-display text-lg font-bold text-foam">{slides[active].label}</div>
                  <div className="text-[12.5px] text-mist">{slides[active].subtitle}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectFish(betta)}
                  data-cursor="open"
                  className="glass hidden cursor-pointer rounded-full px-4 py-2.5 text-[12px] font-bold text-foam hover:text-aqua sm:block"
                >
                  Care sheet →
                </button>
              </div>
            </div>

            <div className="absolute -left-3 top-1/2 flex -translate-y-1/2 flex-col gap-2.5">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Show ${s.label}`}
                  onClick={() => setActive(i)}
                  className={`cursor-pointer rounded-full transition-all duration-500 ${
                    i === active ? "h-8 w-2 bg-aqua" : "h-2 w-2 bg-foam/30 hover:bg-foam/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <a
          href="#marquee"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-mist/70 lg:flex"
          aria-label="Scroll down"
        >
          <span className="eyebrow">Scroll</span>
          <span className="h-10 w-px bg-gradient-to-b from-aqua to-transparent" />
        </a>
      </div>
    </section>
  );
}
