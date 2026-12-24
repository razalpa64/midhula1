import { useEffect, useRef } from "react";
import { MARQUEE_ITEMS } from "../data/farmData";
import { ScrollTrigger, gsap, reducedMotion } from "../lib/motion";

/** Infinite marquee that leans into scroll velocity (skew). */
export function MarqueeStrip() {
  const skewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = skewRef.current;
    if (!el || reducedMotion()) return;
    const setSkew = gsap.quickTo(el, "skewX", { duration: 0.5, ease: "power3.out" });
    let timer = 0;
    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const v = Math.max(-10, Math.min(10, self.getVelocity() / -320));
        setSkew(v);
        window.clearTimeout(timer);
        timer = window.setTimeout(() => setSkew(0), 140);
      },
    });
    return () => {
      st.kill();
      window.clearTimeout(timer);
    };
  }, []);

  const row = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section id="marquee" className="relative overflow-hidden border-y border-white/[0.06] bg-deep/70 py-7">
      <div ref={skewRef} className="will-change-transform">
        <div className="marquee-track">
          {row.map((item, i) => (
            <span key={i} className="flex shrink-0 items-center gap-10 whitespace-nowrap pr-10">
              <span className="font-display text-3xl font-bold tracking-[-0.03em] text-foam/90 sm:text-4xl">{item}</span>
              <span className="h-2.5 w-2.5 rounded-full bg-aqua/80 shadow-aqua" />
            </span>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-abyss to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-abyss to-transparent" />
    </section>
  );
}
