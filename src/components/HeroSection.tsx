import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowDownRight, MessageCircle } from "lucide-react";
import {
  BRAND_INFO,
  FISH_COLLECTION,
  HERO_SLIDES,
  PROOF_METRICS,
  type FishItem,
} from "../data/farmData";
import { Counter, SplitReveal, prefersReducedMotion } from "../lib/anim";
import { Magnetic } from "./Magnetic";

interface HeroSectionProps {
  ready: boolean;
  onSelectFish: (fish: FishItem) => void;
}

export function HeroSection({ ready, onSelectFish }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const slides = HERO_SLIDES;

  // entrance choreography, gated on preloader
  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-fade",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, stagger: 0.08, ease: "power4.out", delay: 0.1 }
      );
      gsap.fromTo(
        ".hero-card",
        { clipPath: "inset(100% 0 0 0)", scale: 1.15 },
        { clipPath: "inset(0% 0 0 0)", scale: 1, duration: 1.6, ease: "expo.inOut", delay: 0.15 }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [ready]);

  // auto-cycle slides
  useEffect(() => {
    const id = window.setInterval(() => setActive((i) => (i + 1) % slides.length), 4800);
    return () => window.clearInterval(id);
  }, [slides.length]);

  // scroll parallax on the stage
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to(stage, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // pointer tilt on the stage
  const onPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(".hero-tilt", { rotateY: px * 8, rotateX: -py * 6, duration: 0.8, ease: "power3.out" });
  };
  const resetTilt = () => gsap.to(".hero-tilt", { rotateY: 0, rotateX: 0, duration: 1, ease: "power3.out" });

  const betta = FISH_COLLECTION.find((f) => f.id === "betta-fish") ?? FISH_COLLECTION[0];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden pt-28 pb-16 sm:pt-32"
    >
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:min-h-[78svh]">
        {/* Copy */}
        <div className="relative z-10 lg:col-span-6 xl:col-span-5">
          <div className="hero-fade mb-7 inline-flex items-center gap-2.5 rounded-full border border-aqua/25 bg-aqua/[0.07] px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-aqua" />
            </span>
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-aqua">
              Live batches · Thrissur, Kerala
            </span>
          </div>

          <h1 className="font-display text-[clamp(3rem,8.4vw,7.6rem)] font-extrabold leading-[0.9] tracking-[-0.055em] text-foam">
            <SplitReveal text="Living" as="span" className="block" />
            <SplitReveal text="colour," as="span" className="block" delay={0.08} />
            <span className="hero-fade block font-serif-editorial text-[1.08em] font-normal italic tracking-[-0.02em] text-aqua text-glow">
              in still water.
            </span>
          </h1>

          <p className="hero-fade mt-8 max-w-[34rem] text-[17px] leading-relaxed text-mist sm:text-lg">
            Midhula Farm Hut raises ornamental fish, shrimp and live feeds in shade-netted
            ponds. Hand-picked strains, oxygen-packed courier to every corner of India.
          </p>

          <div className="hero-fade mt-10 flex flex-wrap items-center gap-3">
            <Magnetic strength={0.25}>
              <a
                href={BRAND_INFO.defaultWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Chat"
                className="group inline-flex items-center gap-2.5 rounded-full bg-aqua py-3.5 pl-5 pr-3 text-[15px] font-bold text-abyss shadow-aqua transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire on WhatsApp
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-abyss text-aqua transition-transform group-hover:rotate-45">
                  <ArrowDownRight className="h-3.5 w-3.5 -rotate-45" />
                </span>
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a
                href="#collection"
                data-cursor="Browse"
                className="inline-flex items-center gap-2 rounded-full border border-foam/20 bg-white/[0.04] px-6 py-3.5 text-[15px] font-semibold text-foam backdrop-blur-md transition-colors hover:border-aqua/50 hover:text-aqua"
              >
                Explore varieties
              </a>
            </Magnetic>
          </div>

          <div className="hero-fade mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-7 sm:grid-cols-4">
            {PROOF_METRICS.map((m) => (
              <div key={m.id}>
                <div className="font-display text-3xl font-extrabold tracking-[-0.04em] text-foam">
                  <Counter value={m.value} decimals={m.decimals ?? 0} suffix={m.suffix} />
                </div>
                <div className="mt-1 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-mist-soft">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stage */}
        <div className="relative lg:col-span-6 xl:col-span-7">
          <div
            ref={stageRef}
            onPointerMove={onPointer}
            onPointerLeave={resetTilt}
            className="hero-tilt relative mx-auto aspect-[4/5] w-full max-w-[560px] [transform-style:preserve-3d] will-change-transform"
            style={{ perspective: "1200px" }}
          >
            {/* glow halo */}
            <div className="absolute -inset-10 rounded-[3rem] bg-aqua/15 blur-3xl" />

            <div className="relative h-full w-full overflow-hidden rounded-[2.2rem] border border-white/10 bg-tide shadow-glass">
              {slides.map((s, i) => (
                <img
                  key={s.id}
                  src={s.imageSrc}
                  alt={s.imageAlt}
                  className={`hero-card absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                    i === active ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ transform: i === active ? "scale(1.04)" : "scale(1)", transition: "opacity 1s, transform 6s linear" }}
                  loading={i === 0 ? "eager" : "lazy"}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/10 to-transparent" />

              {/* caption */}
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                <div className="glass rounded-2xl px-4 py-3 backdrop-blur-xl">
                  <div className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-aqua">
                    {slides[active].index} / 0{slides.length}
                  </div>
                  <div className="mt-1 font-display text-lg font-bold text-foam">{slides[active].label}</div>
                  <div className="text-[12.5px] text-mist">{slides[active].subtitle}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectFish(betta)}
                  data-cursor="Care"
                  className="glass hidden shrink-0 rounded-full px-4 py-2.5 text-[12px] font-bold text-foam sm:block cursor-pointer hover:text-aqua"
                >
                  Care sheet →
                </button>
              </div>
            </div>

            {/* slide pips */}
            <div className="absolute -left-4 top-1/2 flex -translate-y-1/2 flex-col gap-2.5">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Show ${s.label}`}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                    i === active ? "h-8 bg-aqua" : "bg-foam/30 hover:bg-foam/60"
                  }`}
                />
              ))}
            </div>

            {/* floating chip */}
            <div className="glass absolute -right-3 top-8 hidden rounded-2xl px-4 py-3 sm:block animate-[floaty_6s_ease-in-out_infinite]">
              <div className="text-[11px] uppercase tracking-[0.14em] text-mist-soft">Courier</div>
              <div className="font-display text-sm font-bold text-foam">Oxygen-packed · All India</div>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#marquee"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-mist-soft lg:flex"
        aria-label="Scroll down"
      >
        <span className="font-mono-meta text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-aqua to-transparent" />
      </a>
    </section>
  );
}
