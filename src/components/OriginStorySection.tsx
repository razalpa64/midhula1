import { ArrowUpRight, MapPin } from "lucide-react";
import { BRAND_INFO } from "../data/farmData";
import { DrawUnderline } from "./Doodles";

export function OriginStorySection() {
  return (
    <section
      id="story"
      className="bg-[#f0e2d7] py-24 sm:py-32 text-[#17120f] border-y-2 border-[#17120f]/10"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#fffaf6] border-2 border-[#17120f] px-4 py-1 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ff5400] -rotate-1">
              Our Story
            </span>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
              Named with{" "}
              <span className="relative inline-block">
                <span className="font-serif-editorial italic font-normal text-[#ff5400]">
                  love
                </span>
                <DrawUnderline className="absolute -bottom-1 left-0 w-full h-3.5" />
              </span>{" "}
              in honour of Midhula.
            </h2>
            <p className="mt-6 font-serif-editorial italic text-[clamp(1.5rem,2.5vw,2.1rem)] leading-[1.3] text-[#17120f]/90">
              “{BRAND_INFO.storyQuote}”
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={BRAND_INFO.founderInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-meta text-[12px] font-semibold text-[#ff5400] hover:underline"
              >
                {BRAND_INFO.founderHandle}
              </a>
              <a
                href={BRAND_INFO.storyQuoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#17120f] bg-[#fffaf6] px-4 py-2 text-[12px] font-bold text-[#17120f] hover:bg-[#17120f] hover:text-[#f8eee8] transition-colors"
              >
                Read Original Post
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[540px] rounded-[30px] bg-[#fffaf6] p-3 pb-16 border-[3px] border-[#17120f] shadow-[8px_8px_0_#ff5400] rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="overflow-hidden rounded-[22px] aspect-[4/3] border-2 border-[#17120f]/12">
                <img
                  src="/images/generated/hero-studio-farm.jpg"
                  alt="Shade-netted freshwater fish breeding ponds at Midhula Farm Hut in Thrissur at dawn"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 font-display text-[14px] font-extrabold text-[#17120f]">
                  <MapPin className="h-4 w-4 text-[#ff5400]" />
                  Nooluvally, Thrissur – 680684
                </div>
                <a
                  href={BRAND_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#17120f] px-3.5 py-1.5 font-mono-meta text-[11px] font-bold text-[#f8eee8] hover:bg-[#ff5400] transition-colors"
                >
                  Open Maps
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
