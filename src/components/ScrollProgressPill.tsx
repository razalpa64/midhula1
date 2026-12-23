import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Zero-re-render circular scroll progress & back-to-top pill.
 * Drives SVG strokeDashoffset & visibility directly via DOM refs in rAF.
 */
export function ScrollProgressPill() {
  const btnRef = useRef<HTMLButtonElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const btn = btnRef.current;
    const circle = circleRef.current;
    if (!btn || !circle) return;

    const radius = 19;
    const circ = 2 * Math.PI * radius;
    circle.style.strokeDasharray = `${circ}`;
    circle.style.strokeDashoffset = `${circ}`;

    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = total > 0 ? Math.min(1, Math.max(0, y / total)) : 0;
      circle.style.strokeDashoffset = `${circ - ratio * circ}`;

      if (y > 360) {
        btn.style.opacity = "1";
        btn.style.transform = "scale(1)";
        btn.style.pointerEvents = "auto";
      } else {
        btn.style.opacity = "0";
        btn.style.transform = "scale(0.75)";
        btn.style.pointerEvents = "none";
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      data-cursor="TOP ↑"
      aria-label="Scroll back to top"
      style={{ opacity: 0, transform: "scale(0.75)", pointerEvents: "none" }}
      className="fixed bottom-6 right-5 sm:right-7 z-[85] inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#fffaf6] text-[#17120f] border-2 border-[#17120f] shadow-[4px_4px_0_#ff5400] cursor-pointer transition-[opacity,transform,background-color,color] duration-250 hover:bg-[#17120f] hover:text-[#f8eee8]"
    >
      <svg
        className="absolute inset-0 -rotate-90 w-full h-full pointer-events-none"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <circle
          ref={circleRef}
          cx="24"
          cy="24"
          r={19}
          fill="none"
          stroke="#ff5400"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <ArrowUp className="h-4 w-4 relative z-10" />
    </button>
  );
}
