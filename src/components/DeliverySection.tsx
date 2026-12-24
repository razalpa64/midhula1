import { useEffect, useRef } from "react";
import { DELIVERY_STEPS } from "../data/farmData";
import { Reveal, SplitWords, gsap, reducedMotion } from "../lib/motion";

/** Three steps joined by a route line that draws itself as you scroll. */
export function DeliverySection() {
  const pathRef = useRef<SVGPathElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const section = sectionRef.current;
    if (!path || !section || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        path,
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: section, start: "top 60%", end: "bottom 60%", scrub: true } }
      );
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section id="delivery" ref={sectionRef} className="relative overflow-hidden bg-deep/50 py-32 sm:py-44">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <span className="eyebrow text-aqua">05 — How it works</span>
        <SplitWords
          as="h2"
          text="Three steps from pond to your tank."
          className="mt-5 max-w-[16ch] font-display text-[clamp(2.4rem,5.6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-foam"
        />

        <div className="relative mt-20">
          <svg
            className="pointer-events-none absolute left-0 top-10 hidden h-24 w-full md:block"
            viewBox="0 0 1200 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={pathRef}
              d="M 60 50 C 260 0, 340 100, 600 50 S 940 0, 1140 50"
              pathLength={1}
              fill="none"
              stroke="#2fd8cc"
              strokeWidth={2}
              strokeLinecap="round"
              strokeDasharray={1}
              strokeDashoffset={1}
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="relative grid gap-6 md:grid-cols-3">
            {DELIVERY_STEPS.map((step, idx) => (
              <Reveal key={step.stepNumber} delay={idx * 0.12}>
                <article className="group relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-abyss/60 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-aqua/35 sm:p-10">
                  <div className="absolute -right-4 -top-10 font-display text-[10rem] font-extrabold leading-none tracking-[-0.06em] text-aqua/[0.06] transition-colors duration-500 group-hover:text-aqua/[0.14]">
                    {step.stepNumber}
                  </div>
                  <div className="relative flex h-full flex-col">
                    <span className="eyebrow inline-flex w-fit items-center gap-2 rounded-full bg-aqua/10 px-3 py-1 text-[10px] text-aqua">
                      <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
                      {step.tag}
                    </span>
                    <h3 className="mt-8 font-display text-2xl font-extrabold tracking-[-0.03em] text-foam sm:text-[28px]">
                      {step.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-mist">{step.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
