import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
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
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" }
      )
        .fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.58, ease: "power2.inOut" },
          "-=0.18"
        )
        .to(textRef.current, { y: -16, opacity: 0, duration: 0.24, ease: "power2.in" })
        .to(
          containerRef.current,
          { clipPath: "inset(0 0 100% 0)", duration: 0.6, ease: "power4.inOut" },
          "-=0.06"
        );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (hidden) return null;

  return (
    <div
      ref={containerRef}
      style={{ clipPath: "inset(0 0 0% 0)" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#17120f] text-[#f8eee8]"
      aria-hidden="true"
    >
      <div ref={textRef} className="flex flex-col items-center gap-4 px-6 text-center">
        <span className="font-mono-meta text-[11px] tracking-[0.26em] uppercase text-[#f8eee8]/55">
          Thrissur · Kerala · 680684
        </span>
        <div className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.04em]">
          Midhula{" "}
          <span className="font-serif-editorial italic font-normal text-[#0e8c88]">
            Farm Hut
          </span>
        </div>
        <div className="mt-4 h-[3px] w-48 sm:w-64 overflow-hidden bg-[#f8eee8]/15 rounded-full">
          <div ref={barRef} className="h-full w-full origin-left bg-[#0e8c88]" />
        </div>
      </div>
    </div>
  );
}
