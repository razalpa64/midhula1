import { useEffect, useRef } from "react";
import { BRAND_INFO } from "../data/farmData";
import { Reveal, gsap, reducedMotion } from "../lib/motion";

const STATEMENT =
  "We breed calm, colourful fish in the same shaded ponds we grew up beside — then pack every batch like it is our own.";

/** Scroll-scrubbed statement: each word lights up as you read down the page. */
export function IntroStatement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = STATEMENT.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    const spans = el.querySelectorAll<HTMLElement>(".word");
    gsap.set(spans, { opacity: 0.14 });
    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 50%", scrub: true },
    });
    spans.forEach((s, i) => tl.to(s, { opacity: 1, duration: 1, ease: "none" }, i * 0.6));
    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <section id="about" className="relative mx-auto max-w-[1320px] px-5 py-32 sm:px-8 sm:py-44">
      <Reveal>
        <span className="eyebrow mb-10 block text-aqua">01 — About the farm</span>
      </Reveal>

      <p
        ref={ref}
        className="font-display text-[clamp(2rem,4.6vw,4.3rem)] font-bold leading-[1.08] tracking-[-0.045em] text-foam"
      >
        {words.map((w, i) => (
          <span key={i} className="word inline-block">
            {w}
            {"\u00A0"}
          </span>
        ))}
      </p>

      <div className="mt-20 grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="text-lg leading-relaxed text-mist">{BRAND_INFO.tagline}</p>
        </Reveal>
        <Reveal className="md:col-span-7" delay={0.1}>
          <div className="glass grid grid-cols-3 gap-6 rounded-[1.75rem] p-7">
            {[
              ["Kerala", "born & bred"],
              ["Live", "oxygen-packed"],
              ["Malayalam", "guides"],
            ].map(([a, b]) => (
              <div key={a}>
                <div className="font-serif text-4xl italic text-aqua">{a}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.14em] text-mist/70">{b}</div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-mist/70">{BRAND_INFO.shippingNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
