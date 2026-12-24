import { useEffect, useRef } from "react";
import { gsap, reducedMotion } from "../lib/motion";

/** Dot + lagging ring cursor. The ring swells over elements marked data-cursor. */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;
    if (!window.matchMedia("(pointer: fine)").matches || reducedMotion()) return;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });
    const dx = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const dy = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
    const rx = gsap.quickTo(ring, "x", { duration: 0.55, ease: "power3.out" });
    const ry = gsap.quickTo(ring, "y", { duration: 0.55, ease: "power3.out" });

    let hovering = false;
    const onMove = (e: MouseEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]");
      const next = !!target;
      if (next !== hovering) {
        hovering = next;
        gsap.to(ring, {
          scale: next ? 2.4 : 1,
          backgroundColor: next ? "rgba(47,216,204,0.18)" : "rgba(47,216,204,0)",
          duration: 0.45,
          ease: "expo.out",
        });
        gsap.to(dot, { scale: next ? 0 : 1, duration: 0.3 });
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[120] hidden h-10 w-10 rounded-full border border-aqua/60 md:block"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[121] hidden h-2 w-2 rounded-full bg-aqua md:block"
      />
    </>
  );
}
