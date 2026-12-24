import { useEffect, useRef, useState } from "react";
import { BRAND_INFO } from "../data/farmData";
import { gsap, reducedMotion } from "../lib/motion";

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Tide preloader: a counter fills while a wave rises, then the sheet
 * drains upward to reveal the page.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const waveRef = useRef<SVGGElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(() => reducedMotion());

  useEffect(() => {
    if (reducedMotion()) {
      onComplete();
      return;
    }
    const count = { v: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setGone(true);
          onComplete();
        },
      });
      tl.to(count, {
        v: 100,
        duration: 1.7,
        ease: "power2.inOut",
        onUpdate: () => {
          if (numRef.current) numRef.current.textContent = String(Math.round(count.v)).padStart(3, "0");
        },
      })
        .fromTo(waveRef.current, { yPercent: 100 }, { yPercent: -4, duration: 1, ease: "power2.inOut" }, "-=0.3")
        .to(wrapRef.current, { yPercent: -100, duration: 1.1, ease: "expo.inOut", delay: 0.1 });
    }, wrapRef);
    return () => ctx.revert();
  }, [onComplete]);

  if (gone) return null;

  return (
    <div ref={wrapRef} aria-hidden="true" className="fixed inset-0 z-[100] overflow-hidden bg-abyss text-foam">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <g ref={waveRef}>
          <path
            d="M0 8 Q 25 0 50 8 T 100 8 V 120 H 0 Z"
            fill="#2fd8cc"
            opacity="0.35"
            transform="translate(0 -6)"
          />
          <path d="M0 8 Q 25 0 50 8 T 100 8 V 120 H 0 Z" fill="#0f6e73" />
        </g>
      </svg>
      <div className="relative z-10 flex h-full flex-col items-center justify-center gap-6 px-6 text-center">
        <span className="eyebrow text-mint/80">{BRAND_INFO.shortLocation}</span>
        <div className="font-display text-5xl font-extrabold tracking-[-0.05em] sm:text-7xl">
          Midhula <span className="font-serif italic font-normal text-aqua">Farm Hut</span>
        </div>
        <span ref={numRef} className="font-mono text-sm tracking-[0.3em] text-mint">
          000
        </span>
      </div>
    </div>
  );
}
