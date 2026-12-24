import { ArrowUpRight, Play } from "lucide-react";
import { BRAND_INFO, YOUTUBE_GUIDES, type YouTubeGuide } from "../data/farmData";

interface GuidesSectionProps {
  onPlayGuide: (guide: YouTubeGuide) => void;
}

export function GuidesSection({ onPlayGuide }: GuidesSectionProps) {
  return (
    <section
      id="guides"
      className="bg-[#17120f] text-[#f8eee8] py-24 sm:py-32 rounded-[36px] sm:rounded-[52px] mx-2 sm:mx-4"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-14">
          <div>
            <span className="inline-block rounded-full bg-[#0e8c88] px-4 py-1 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.14em] text-[#fffaf6] -rotate-1">
              Malayalam Farm Library
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,4.1rem)] font-extrabold leading-[0.96] tracking-[-0.04em]">
              Watch &{" "}
              <span className="font-serif-editorial italic font-normal text-[#0e8c88]">Learn</span>{" "}
              Breeding
            </h2>
          </div>

          <a
            href={BRAND_INFO.social.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start sm:self-end inline-flex items-center gap-2 rounded-full border-2 border-[#f8eee8]/30 px-5 py-3 text-[12.5px] font-bold text-[#f8eee8] hover:bg-[#0e8c88] hover:border-[#0e8c88] transition-colors"
          >
            All 729 Videos · {BRAND_INFO.social.youtube.subscribers}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {YOUTUBE_GUIDES.map((guide, idx) => (
            <button
              key={guide.id}
              type="button"
              onClick={() => onPlayGuide(guide)}
              data-cursor="PLAY"
              className="group flex flex-col overflow-hidden rounded-[24px] bg-[#241c17] border-2 border-[#f8eee8]/15 hover:border-[#0e8c88] text-left cursor-pointer transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-[#17120f]">
                <img
                  src={guide.thumbnail}
                  alt={guide.title}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17120f]/75 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#0e8c88] text-[#fffaf6] shadow-[0_12px_32px_rgba(14,140,136,0.45)] transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-5 w-5 fill-current ml-0.5" />
                  </span>
                </div>
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span className="rounded-full bg-[#17120f]/80 backdrop-blur-sm px-2.5 py-1 font-mono-meta text-[10px] uppercase tracking-[0.12em] text-[#f8eee8]">
                    0{idx + 1} · {guide.topic}
                  </span>
                  <span className="rounded-full bg-[#f8eee8] px-2.5 py-1 font-mono-meta text-[10px] font-bold text-[#17120f]">
                    {guide.viewsLabel}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-[19px] font-bold leading-[1.25] tracking-[-0.02em] text-[#f8eee8] group-hover:text-[#0e8c88] transition-colors">
                  {guide.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#f8eee8]/70 line-clamp-2">{guide.summary}</p>
                <div className="mt-auto pt-4 flex items-center gap-2 font-mono-meta text-[10px] text-[#f8eee8]/45">
                  {guide.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
