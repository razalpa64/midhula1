import { DELIVERY_STEPS } from "../data/farmData";
import { Reveal, SplitReveal } from "../lib/anim";

export function DeliverySection() {
  return (
    <section id="delivery" className="relative py-32 sm:py-44">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <Reveal>
          <span className="font-mono-meta text-[11px] uppercase tracking-[0.25em] text-aqua">05 — How it works</span>
        </Reveal>
        <SplitReveal
          as="h2"
          text="Three steps from pond to your tank."
          className="mt-5 max-w-[16ch] font-display text-[clamp(2.4rem,5.6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-foam"
        />

        <div className="relative mt-20 grid gap-6 md:grid-cols-3">
          {/* connecting wave */}
          <div className="pointer-events-none absolute left-0 right-0 top-14 hidden h-px bg-gradient-to-r from-transparent via-aqua/40 to-transparent md:block" />
          {DELIVERY_STEPS.map((step, idx) => (
            <Reveal key={step.stepNumber} delay={idx * 0.12}>
              <article className="group relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-aqua/35 hover:bg-white/[0.06] sm:p-10">
                <div className="absolute -right-6 -top-10 font-display text-[10rem] font-extrabold leading-none tracking-[-0.06em] text-aqua/[0.06] transition-colors duration-500 group-hover:text-aqua/[0.12]">
                  {step.stepNumber}
                </div>
                <div className="relative flex h-full flex-col">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-aqua/10 px-3 py-1 font-mono-meta text-[10px] font-semibold uppercase tracking-[0.18em] text-aqua">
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
    </section>
  );
}
