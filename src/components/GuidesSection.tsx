import { ArrowUpRight, Play } from "lucide-react";
import { BRAND_INFO, YOUTUBE_GUIDES, type YouTubeGuide } from "../data/farmData";
import { Reveal, SplitReveal } from "../lib/anim";

interface GuidesSectionProps {
  onPlayGuide: (guide: YouTubeGuide) => void;
}

export function GuidesSection({ onPlayGuide }: GuidesSectionProps) {
  const [featured, ...rest] = YOUTUBE_GUIDES;

  return (
    <section id="guides" className="relative py-32 sm:py-44">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.25em] text-aqua">06 — Farm guides</span>
            </Reveal>
            <SplitReveal
              as="h2"
              text="Learn it in Malayalam."
              className="mt-5 font-display text-[clamp(2.4rem,5.6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-foam"
            />
          </div>
          <Reveal>
            <a
              href={BRAND_INFO.social.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Subscribe"
              className="inline-flex items-center gap-2 rounded-full border border-foam/20 px-6 py-3 text-sm font-bold text-foam transition-colors hover:border-aqua hover:text-aqua"
            >
              {BRAND_INFO.social.youtube.handle} · {BRAND_INFO.social.youtube.subscribers}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Featured */}
          <Reveal className="lg:col-span-7">
            <GuideCard guide={featured} onPlay={onPlayGuide} large />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5">
            {rest.slice(0, 4).map((g, i) => (
              <Reveal key={g.id} delay={i * 0.08}>
                <GuideCard guide={g} onPlay={onPlayGuide} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function GuideCard({
  guide,
  onPlay,
  large = false,
}: {
  guide: YouTubeGuide;
  onPlay: (g: YouTubeGuide) => void;
  large?: boolean;
}) {
  return (
    <button
      type="button"
      data-cursor="Play"
      onClick={() => onPlay(guide)}
      className={`group relative w-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-tide text-left cursor-pointer ${
        large ? "h-full min-h-[420px]" : "min-h-[200px]"
      }`}
    >
      <img
        src={guide.thumbnail}
        alt={guide.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/50 to-abyss/10" />
      <span className="absolute left-5 top-5 glass rounded-full px-3 py-1 font-mono-meta text-[10px] uppercase tracking-[0.14em] text-aqua">
        {guide.topic}
      </span>
      <span className="absolute right-5 top-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-aqua text-abyss shadow-aqua transition-transform duration-500 group-hover:scale-110">
        <Play className="ml-0.5 h-5 w-5 fill-current" />
      </span>
      <div className="absolute inset-x-6 bottom-6">
        <div className="font-mono-meta text-[11px] text-mist">{guide.viewsLabel}</div>
        <h3
          className={`mt-2 font-display font-extrabold leading-tight tracking-[-0.03em] text-foam ${
            large ? "text-3xl sm:text-4xl" : "text-lg"
          }`}
        >
          {guide.title}
        </h3>
        {large && <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">{guide.summary}</p>}
      </div>
    </button>
  );
}
