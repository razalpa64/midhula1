import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BRAND_INFO } from "../data/farmData";

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Aquatic preloader: a wave fills a glass orb while the wordmark
 * assembles, then the whole sheet peels away with a tide sweep.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const waveRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHidden(true);
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setHidden(true);
          onComplete();
        },
      });

      tl.fromTo(
        textRef.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
      )
        .fromTo(
          orbRef.current,
          { scale: 0.6, opacity: 0, rotate: -12 },
          { scale: 1, opacity: 1, rotate: 0, duration: 0.7, ease: "back.out(1.6)" },
          "-=0.25"
        )
        .fromTo(
          waveRef.current,
          { yPercent: 100 },
          { yPercent: 0, duration: 0.9, ease: "power2.inOut" },
          "-=0.45"
        )
        .fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: "power2.inOut" },
          "-=0.7"
        )
        .to(textRef.current, { y: -14, opacity: 0, duration: 0.3, ease: "power2.in" }, "+=0.15")
        .to(
          containerRef.current,
          {
            clipPath: "inset(0 0 100% 0)",
            duration: 0.8,
            ease: "power4.inOut",
          },
          "-=0.05"
        );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (hidden) return null;

  return (
    <div
      ref={containerRef}
      style={{ clipPath: "inset(0 0 0% 0)" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-abyss text-foam"
      aria-hidden="true"
    >
      <div ref={textRef} className="flex flex-col items-center gap-5 px-6 text-center">
        <span className="font-mono-meta text-[11px] tracking-[0.32em] uppercase text-aqua/70">
          {BRAND_INFO.shortLocation}
        </span>

        {/* Glass orb with rising water + wave */}
        <div
          ref={orbRef}
          className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-aqua/40 shadow-aqua"
          style={{ background: "rgba(8,38,49,0.6)" }}
        >
          <div
            ref={waveRef}
            className="absolute inset-x-0 bottom-0 h-1/2"
            style={{
              background: "linear-gradient(180deg, rgba(43,232,218,0.55), #12b5ac)",
            }}
          >
            <div
              className="absolute -top-3 left-0 h-6 w-[200%] rounded-[50%] bg-aqua/40"
              style={{ animation: "floaty 3s ease-in-out infinite" }}
            />
          </div>
          {/* fish glyph */}
          <svg viewBox="0 0 180 100" className="absolute inset-0 h-full w-full p-5" fill="none">
            <path d="M24 52C46 26 92 22 122 50C92 78 46 78 24 52Z" fill="#eaf7f5" />
            <path d="M122 50L156 30C148 46 149 56 160 72L122 50Z" fill="#eaf7f5" />
            <circle cx="48" cy="47" r="3.5" fill="#04141b" />
          </svg>
        </div>

        <div className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.04em]">
          Midhula{" "}
          <span className="font-serif-editorial italic font-normal text-aqua text-glow">
            Farm Hut
          </span>
        </div>
        <div className="mt-3 h-[3px] w-52 overflow-hidden rounded-full bg-foam/15">
          <div ref={barRef} className="h-full w-full origin-left bg-aqua" />
        </div>
        <span className="font-mono-meta text-[10px] tracking-[0.2em] uppercase text-mist/70">
          Filling the tank…
        </span>
      </div>
    </div>
  );
}
