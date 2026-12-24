import { useEffect, useRef } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { BRAND_INFO } from "../data/farmData";
import { Reveal, SplitWords, gsap, reducedMotion } from "../lib/motion";
import { Magnetic } from "./Magnetic";

export function OriginStorySection() {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { clipPath: "inset(100% 0% 0% 0% round 32px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 32px)",
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top 90%", end: "top 35%", scrub: true },
        }
      );
      gsap.fromTo(
        img,
        { scale: 1.3 },
        { scale: 1, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } }
      );
    }, frame);
    return () => ctx.revert();
  }, []);

  return (
    <section id="story" className="relative overflow-hidden py-32 sm:py-44">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-aqua/10 blur-[130px]" />
      <div className="relative mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-16 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="eyebrow text-aqua">04 — Our story</span>
          <SplitWords
            as="h2"
            text="Named with love in honour of Midhula."
            className="mt-6 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-extrabold leading-[1.02] tracking-[-0.045em] text-foam"
          />
          <Reveal delay={0.1}>
            <blockquote className="mt-8 border-l-2 border-aqua/60 pl-6 font-serif text-[clamp(1.35rem,2.2vw,1.85rem)] italic leading-[1.35] text-foam/90">
              “{BRAND_INFO.storyQuote}”
            </blockquote>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={BRAND_INFO.founderInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[12px] font-semibold text-aqua hover:underline"
            >
              {BRAND_INFO.founderHandle}
            </a>
            <Magnetic strength={0.2}>
              <a
                href={BRAND_INFO.storyQuoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="read"
                className="inline-flex items-center gap-1.5 rounded-full border border-foam/20 bg-white/[0.04] px-5 py-2.5 text-[13px] font-bold text-foam backdrop-blur-md transition-colors hover:border-aqua hover:text-aqua"
              >
                Read original post
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <div ref={frameRef} className="relative mx-auto w-full max-w-[560px] overflow-hidden rounded-[2rem] border border-white/10 shadow-deep">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                ref={imgRef}
                src="/images/generated/hero-studio-farm.jpg"
                alt="Shade-netted freshwater fish breeding ponds at Midhula Farm Hut in Thrissur at dawn"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="glass absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
              <div className="inline-flex items-center gap-2 font-display text-[14px] font-bold text-foam">
                <MapPin className="h-4 w-4 text-aqua" />
                Nooluvally, Thrissur – 680684
              </div>
              <a
                href={BRAND_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-aqua px-3.5 py-1.5 font-mono text-[11px] font-bold text-abyss"
              >
                Maps
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
