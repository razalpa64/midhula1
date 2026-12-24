import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { BRAND_INFO } from "../data/farmData";
import { SplitWords, gsap, reducedMotion } from "../lib/motion";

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
  const quoteRef = useRef<HTMLDivElement>(null);
  const voice = COMMUNITY_VOICES[index];

  const step = (dir: number) => setIndex((i) => (i + dir + COMMUNITY_VOICES.length) % COMMUNITY_VOICES.length);

  useEffect(() => {
    if (reducedMotion() || !quoteRef.current) return;
    gsap.fromTo(quoteRef.current, { opacity: 0, y: 24, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.9, ease: "expo.out" });
  }, [index]);

  return (
    <section id="community" className="relative overflow-hidden bg-pearl py-32 text-ink sm:py-44">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aqua/20 blur-[150px]" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mb-16 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow text-lagoon">07 — Community</span>
            <SplitWords
              as="h2"
              text="Built on real trust."
              className="mt-5 font-display text-[clamp(2.4rem,5.6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-ink"
            />
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous voice"
              className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-lagoon hover:text-lagoon"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next voice"
              className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-ink text-pearl transition-transform hover:scale-105"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative min-h-[360px] overflow-hidden rounded-[2.5rem] bg-ink p-8 text-foam sm:p-14">
          <Quote className="absolute right-10 top-10 h-24 w-24 text-aqua/10" />
          <div ref={quoteRef}>
            <span className="eyebrow text-aqua">{voice.tag}</span>
            <p className="mt-8 max-w-[52ch] font-serif text-[clamp(1.7rem,3.4vw,2.9rem)] italic leading-[1.22] text-foam">
              “{voice.quote}”
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6">
              <div className="font-display text-[15px] font-bold">{voice.source}</div>
              <div className="font-mono text-[12px] text-mist/70">{voice.channel}</div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {COMMUNITY_VOICES.map((v, idx) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setIndex(idx)}
              className={`cursor-pointer rounded-2xl border p-5 text-left transition-all duration-500 ${
                idx === index ? "border-lagoon bg-lagoon/10" : "border-ink/10 bg-white/50 hover:border-ink/30"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-ink-soft">0{idx + 1}</span>
                <span className={`h-2 rounded-full transition-all duration-500 ${idx === index ? "w-10 bg-lagoon" : "w-2 bg-ink/25"}`} />
              </div>
              <div className="mt-4 text-sm text-ink-soft">{v.source}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
