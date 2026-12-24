import { ArrowUpRight, MapPin } from "lucide-react";
import { BRAND_INFO } from "../data/farmData";
import { Parallax, Reveal, SplitReveal } from "../lib/anim";
import { Magnetic } from "./Magnetic";

export function OriginStorySection() {
  return (
    <section id="story" className="relative overflow-hidden py-32 sm:py-44">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-aqua/10 blur-[120px]" />
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-16 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal>
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.25em] text-aqua">04 — Our story</span>
          </Reveal>
          <SplitReveal
            as="h2"
            text="Named with love in honour of Midhula."
            className="mt-6 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-foam"
          />
          <Reveal delay={0.1}>
            <blockquote className="mt-8 border-l-2 border-aqua/60 pl-6 font-serif-editorial text-[clamp(1.35rem,2.2vw,1.85rem)] italic leading-[1.35] text-foam/90">
              “{BRAND_INFO.storyQuote}”
            </blockquote>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={BRAND_INFO.founderInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-meta text-[12px] font-semibold text-aqua hover:underline"
            >
              {BRAND_INFO.founderHandle}
            </a>
            <Magnetic strength={0.2}>
              <a
                href={BRAND_INFO.storyQuoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-foam/20 bg-white/[0.04] px-5 py-2.5 text-[13px] font-bold text-foam backdrop-blur-md transition-colors hover:border-aqua hover:text-aqua"
              >
                Read original post
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <Parallax speed={0.1}>
            <Reveal clip>
              <div className="relative mx-auto w-full max-w-[560px]">
                <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-aqua/25 to-transparent blur-2xl" />
                <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-tide p-3 shadow-glass">
                  <div className="aspect-[4/3] overflow-hidden rounded-[1.6rem]">
                    <img
                      src="/images/generated/hero-studio-farm.jpg"
                      alt="Shade-netted freshwater fish breeding ponds at Midhula Farm Hut in Thrissur at dawn"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[1.6s] hover:scale-105"
                    />
                  </div>
                  <div className="glass absolute bottom-6 left-6 right-6 flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
                    <div className="inline-flex items-center gap-2 font-display text-[14px] font-bold text-foam">
                      <MapPin className="h-4 w-4 text-aqua" />
                      Nooluvally, Thrissur – 680684
                    </div>
                    <a
                      href={BRAND_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-aqua px-3.5 py-1.5 font-mono-meta text-[11px] font-bold text-abyss"
                    >
                      Open Maps
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
