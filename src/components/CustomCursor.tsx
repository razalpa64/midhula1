import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Bioluminescent bubble cursor. Zero React re-renders — updates DOM
 * directly on mousemove. Expands + glows over [data-cursor] targets.
 */
export function CustomCursor() {
  const pillRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pill = pillRef.current;
    const ring = ringRef.current;
    if (!pill || !ring) return;

    const qx = gsap.quickTo(pill, "x", { duration: 0.22, ease: "power3.out" });
    const qy = gsap.quickTo(pill, "y", { duration: 0.22, ease: "power3.out" });
    const rx = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3.out" });
    const ry = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3.out" });

    let activeLabel = "";

    const onMove = (e: MouseEvent) => {
      qx(e.clientX);
      qy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor]"
      );
      const next = target?.dataset.cursor || "";
      if (next !== activeLabel) {
        activeLabel = next;
        if (next) {
          pill.textContent = next;
          gsap.to(pill, {
            opacity: 1,
            scale: 1,
            width: "auto",
            paddingLeft: 14,
            paddingRight: 14,
            duration: 0.25,
            ease: "back.out(2)",
          });
          gsap.to(ring, { scale: 1.8, opacity: 0.6, borderColor: "rgba(43,232,218,0.9)", duration: 0.3 });
        } else {
          gsap.to(pill, {
            opacity: 0,
            scale: 0.5,
            width: 0,
            paddingLeft: 0,
            paddingRight: 0,
            duration: 0.2,
          });
          gsap.to(ring, { scale: 1, opacity: 0.4, borderColor: "rgba(125,242,232,0.5)", duration: 0.3 });
        }
      }
    };

    const onLeave = () => {
      activeLabel = "";
      gsap.to(pill, { opacity: 0, scale: 0.5, width: 0, paddingLeft: 0, paddingRight: 0, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[119] hidden md:block h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#7df2e8]/50 opacity-40"
      />
      <div
        ref={pillRef}
        aria-hidden="true"
        style={{ opacity: 0, transform: "translate(-50%, -50%) scale(0.5)", width: 0, paddingLeft: 0, paddingRight: 0 }}
        className="pointer-events-none fixed top-0 left-0 z-[120] hidden md:flex items-center justify-center h-9 rounded-full bg-[#2be8da] font-mono-meta text-[10px] font-bold uppercase tracking-[0.14em] text-[#04141b] shadow-[0_0_24px_rgba(43,232,218,0.55)]"
      />
    </>
  );
}
