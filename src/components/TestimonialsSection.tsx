import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { BRAND_INFO } from "../data/farmData";
import { DrawUnderline } from "./Doodles";

interface ReviewHighlight {
  id: string;
  tag: string;
  quote: string;
  source: string;
  channel: string;
  bg: string;
}

const COMMUNITY_VOICES: ReviewHighlight[] = [
  {
    id: "zebra-guide",
    tag: "235K+ VIEWS · BREEDING",
    quote:
      "The Green Zebra Malayalam breeding tutorial explains egg-tray setup and fry care so clearly that even first-time hobbyists get real results on their very first batch.",
    source: "YouTube Breeding Library",
    channel: "@Midhula_Farm_Hut",
    bg: "bg-[#fffaf6] text-[#17120f]",
  },
  {
    id: "moina-culture",
    tag: "185K+ VIEWS · LIVE FEEDS",
    quote:
      "Growing Moina live food naturally using papaya leaf changed how hobbyists across Kerala feed guppy and betta fry — simple, affordable, and genuinely high-protein.",
    source: "Live Culture Series",
    channel: "185K+ Community Views",
    bg: "bg-[#0e8c88] text-[#fffaf6]",
  },
  {
    id: "direct-support",
    tag: "DIRECT FARM DESK",
    quote:
      "Every enquiry goes straight to the farm on WhatsApp — current batch photos, transparent courier charges, and oxygen-packing dispatch confirmation before anything ships.",
    source: "Kerala & All-India Orders",
    channel: BRAND_INFO.primaryPhoneDisplay,
    bg: "bg-[#17120f] text-[#f8eee8]",
  },
];

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i - 1 + COMMUNITY_VOICES.length) % COMMUNITY_VOICES.length);
  const next = () => setIndex((i) => (i + 1) % COMMUNITY_VOICES.length);

  return (
    <section
      id="community-love"
      className="bg-[#f8eee8] py-24 sm:py-32 text-[#17120f]"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-12">
          <div>
            <span className="inline-block rounded-full bg-[#cdeeea] border-2 border-[#17120f]/12 px-4 py-1 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0e8c88] -rotate-1">
              Why 91.6K+ Follow Us
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,4.1rem)] font-extrabold leading-[0.96] tracking-[-0.04em]">
              Built on{" "}
              <span className="relative inline-block">
                <span className="font-serif-editorial italic font-normal text-[#0e8c88]">
                  real trust
                </span>
                <DrawUnderline className="absolute -bottom-2 left-0 w-full h-4" />
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#17120f] bg-[#fffaf6] text-[#17120f] hover:bg-[#0e8c88] hover:text-[#fffaf6] transition-colors cursor-pointer"
              aria-label="Previous highlight"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#17120f] bg-[#17120f] text-[#f8eee8] hover:bg-[#0e8c88] transition-colors cursor-pointer"
              aria-label="Next highlight"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {COMMUNITY_VOICES.map((item, idx) => {
            const isHighlighted = idx === index;
            const tilt = idx === 0 ? "-rotate-1" : idx === 1 ? "rotate-1" : "-rotate-1";
            return (
              <article
                key={item.id}
                onClick={() => setIndex(idx)}
                className={`sticker-pill flex flex-col justify-between rounded-[28px] border-2 border-[#17120f] p-7 sm:p-8 cursor-pointer transition-all duration-300 ${
                  item.bg
                } ${tilt} ${
                  isHighlighted
                    ? "shadow-[7px_7px_0_#17120f] scale-[1.02]"
                    : "shadow-[4px_4px_0_#17120f] opacity-90 hover:opacity-100"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-meta text-[10px] font-bold uppercase tracking-[0.14em] opacity-80">
                      {item.tag}
                    </span>
                    <Quote className="h-5 w-5 opacity-60 shrink-0" />
                  </div>
                  <p className="mt-5 font-serif-editorial italic text-[23px] sm:text-[26px] leading-[1.28]">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-current/15 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-display text-[14px] font-extrabold">
                      {item.source}
                    </div>
                    <div className="font-mono-meta text-[11px] opacity-75">
                      {item.channel}
                    </div>
                  </div>
                  <span className="font-mono-meta text-[11px] font-bold opacity-60">
                    0{idx + 1}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
