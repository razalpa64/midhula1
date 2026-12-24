import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { BRAND_INFO } from "../data/farmData";
import { Reveal, SplitReveal } from "../lib/anim";

interface Voice {
  id: string;
  tag: string;
  quote: string;
  source: string;
  channel: string;
}

const COMMUNITY_VOICES: Voice[] = [
  {
    id: "zebra-guide",
    tag: "235K+ VIEWS · BREEDING",
    quote:
      "The Green Zebra Malayalam breeding tutorial explains egg-tray setup and fry care so clearly that even first-time hobbyists get real results on their very first batch.",
    source: "YouTube Breeding Library",
    channel: "@Midhula_Farm_Hut",
  },
  {
    id: "moina-culture",
    tag: "185K+ VIEWS · LIVE FEEDS",
    quote:
      "Growing Moina live food naturally using papaya leaf changed how hobbyists across Kerala feed guppy and betta fry — simple, affordable, and genuinely high-protein.",
    source: "Live Culture Series",
    channel: "185K+ Community Views",
  },
  {
    id: "direct-support",
    tag: "DIRECT FARM DESK",
    quote:
      "Every enquiry goes straight to the farm on WhatsApp — current batch photos, transparent courier charges, and oxygen-packing dispatch confirmation before anything ships.",
    source: "Kerala & All-India Orders",
    channel: BRAND_INFO.primaryPhoneDisplay,
  },
];

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const prev = () => setIndex((i) => (i - 1 + COMMUNITY_VOICES.length) % COMMUNITY_VOICES.length);
  const next = () => setIndex((i) => (i + 1) % COMMUNITY_VOICES.length);
  const voice = COMMUNITY_VOICES[index];

  return (
    <section id="community" className="relative overflow-hidden py-32 sm:py-44">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aqua/[0.07] blur-[140px]" />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="mb-16 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.25em] text-aqua">07 — Community</span>
            </Reveal>
            <SplitReveal
              as="h2"
              text="Built on real trust."
              className="mt-5 font-display text-[clamp(2.4rem,5.6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-foam"
            />
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous highlight"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-foam/20 text-foam transition-colors hover:border-aqua hover:text-aqua cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next highlight"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-aqua text-abyss transition-transform hover:scale-105 cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Featured quote */}
        <Reveal>
          <div className="relative min-h-[320px] overflow-hidden rounded-[2.25rem] border border-white/10 bg-gradient-to-br from-tide via-trench/60 to-tide p-8 sm:p-14 shimmer-border">
            <Quote className="absolute right-10 top-10 h-24 w-24 text-aqua/10" />
            <div key={voice.id} className="animate-[fadeUp_0.7s_cubic-bezier(0.22,1,0.36,1)]">
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-aqua">{voice.tag}</span>
              <p className="mt-8 max-w-[52ch] font-serif-editorial text-[clamp(1.7rem,3.4vw,2.9rem)] italic leading-[1.22] text-foam">
                “{voice.quote}”
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6">
                <div className="font-display text-[15px] font-bold text-foam">{voice.source}</div>
                <div className="font-mono-meta text-[12px] text-mist-soft">{voice.channel}</div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Selector cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {COMMUNITY_VOICES.map((v, idx) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setIndex(idx)}
              className={`group rounded-2xl border p-5 text-left transition-all duration-500 cursor-pointer ${
                idx === index
                  ? "border-aqua/50 bg-aqua/10"
                  : "border-white/10 bg-white/[0.02] hover:border-white/25"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-meta text-[11px] text-mist-soft">0{idx + 1}</span>
                <span
                  className={`h-2 rounded-full transition-all duration-500 ${
                    idx === index ? "w-10 bg-aqua" : "w-2 bg-foam/30"
                  }`}
                />
              </div>
              <div className="mt-4 line-clamp-2 text-sm text-mist">{v.source}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
