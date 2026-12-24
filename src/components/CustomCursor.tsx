import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Zero-re-render tactile floating cursor label.
 * Updates DOM textContent & classes directly instead of triggering React state on mousemove.
 */
export function CustomCursor() {
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pill = pillRef.current;
    if (!pill) return;

    const qx = gsap.quickTo(pill, "x", { duration: 0.24, ease: "power3.out" });
    const qy = gsap.quickTo(pill, "y", { duration: 0.24, ease: "power3.out" });
    let activeLabel = "";

    const onMove = (e: MouseEvent) => {
      qx(e.clientX);
      qy(e.clientY);
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor]"
      );
      const next = target?.dataset.cursor || "";
      if (next !== activeLabel) {
        activeLabel = next;
        if (next) {
          pill.textContent = next;
          pill.style.opacity = "1";
          pill.style.transform = "translate(-50%, -50%) scale(1)";
        } else {
          pill.style.opacity = "0";
          pill.style.transform = "translate(-50%, -50%) scale(0.55)";
        }
      }
    };

    const onLeave = () => {
      activeLabel = "";
      pill.style.opacity = "0";
      pill.style.transform = "translate(-50%, -50%) scale(0.55)";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      style={{ opacity: 0, transform: "translate(-50%, -50%) scale(0.55)" }}
      className="pointer-events-none fixed top-0 left-0 z-[120] hidden md:flex items-center justify-center rounded-full border-2 border-[#17120f] bg-[#ff5400] px-3.5 py-1.5 font-mono-meta text-[10px] font-bold uppercase tracking-[0.14em] text-[#fffaf6] shadow-[3px_3px_0_#17120f] transition-[opacity,transform] duration-150 will-change-transform"
    />
  );
}
