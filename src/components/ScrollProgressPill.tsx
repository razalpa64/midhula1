import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";

/**
 * Circular scroll-progress + back-to-top. Updates the SVG ring directly
 * in a rAF loop (no React re-renders).
 */
export function ScrollProgressPill() {
  const btnRef = useRef<HTMLButtonElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const btn = btnRef.current;
    const circle = circleRef.current;
    if (!btn || !circle) return;

    const r = 19;
    const circ = 2 * Math.PI * r;
    circle.style.strokeDasharray = `${circ}`;

    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = total > 0 ? Math.min(1, Math.max(0, y / total)) : 0;
      circle.style.strokeDashoffset = `${circ - ratio * circ}`;
      const show = y > 500;
      btn.style.opacity = show ? "1" : "0";
      btn.style.transform = show ? "scale(1)" : "scale(0.7)";
      btn.style.pointerEvents = show ? "auto" : "none";
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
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
      data-cursor="Top"
      aria-label="Scroll back to top"
      style={{ opacity: 0, transform: "scale(0.7)", pointerEvents: "none" }}
      className="fixed bottom-6 right-6 z-[60] flex h-14 w-14 items-center justify-center rounded-full glass text-aqua transition-all duration-300 cursor-pointer"
    >
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="19" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2.5" />
        <circle ref={circleRef} cx="22" cy="22" r="19" fill="none" stroke="#2be8da" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
