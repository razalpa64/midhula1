import { BRAND_INFO } from "../data/farmData";
import { Parallax, Reveal, SplitReveal } from "../lib/anim";

export function IntroStatement() {
  return (
    <section id="about" className="relative mx-auto max-w-[1440px] px-5 py-32 sm:px-8 sm:py-44">
      <Reveal className="mb-10 flex items-center gap-4">
        <span className="font-mono-meta text-[11px] uppercase tracking-[0.25em] text-aqua">01 — About the farm</span>
        <span className="h-px flex-1 bg-gradient-to-r from-aqua/40 to-transparent" />
      </Reveal>

      <SplitReveal
        as="p"
        text="We breed calm, colourful fish in the same shaded ponds we grew up beside — then pack every batch like it is our own."
        className="font-display text-[clamp(2rem,4.6vw,4.4rem)] font-bold leading-[1.06] tracking-[-0.045em] text-foam"
      />

      <div className="mt-16 grid gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="text-lg leading-relaxed text-mist">{BRAND_INFO.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-mist-soft">{BRAND_INFO.shippingNote}</p>
        </Reveal>
        <Parallax className="md:col-span-7" speed={0.08}>
          <Reveal>
            <div className="glass grid grid-cols-3 gap-6 rounded-[1.75rem] p-7">
              {[
                ["Kerala", "born & bred"],
                ["Live", "oxygen-packed"],
                ["Malayalam", "guides"],
              ].map(([a, b]) => (
                <div key={a}>
                  <div className="font-serif-editorial text-4xl italic text-aqua text-glow-soft">{a}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.14em] text-mist-soft">{b}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </Parallax>
      </div>
    </section>
  );
}
