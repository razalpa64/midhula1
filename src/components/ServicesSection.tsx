import { useEffect, useRef } from "react";
import { ArrowUpRight, Droplets, Fish, PackageCheck, PlayCircle } from "lucide-react";
import { BRAND_INFO, buildWhatsAppUrl } from "../data/farmData";
import { SplitWords, gsap, reducedMotion } from "../lib/motion";

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTag: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaUrl: string;
  icon: typeof Fish;
}

const SERVICES: ServiceItem[] = [
  {
    id: "breeding",
    number: "01",
    title: "Ornamental Fish Breeding",
    shortTag: "Healthy strains",
    description:
      "Locally-acclimated fancy guppies, Halfmoon bettas, Polar Blue Parrot cichlids, Green Zebra danios, platies, swordtails, and freshwater shrimp raised in Thrissur water.",
    highlights: [
      "Natural Kerala outdoor & tank conditioning",
      "Real-time batch photos shared before confirmation",
      "Beginner-friendly & show-grade varieties",
    ],
    ctaLabel: "Ask current stock",
    ctaUrl: buildWhatsAppUrl(
      "Hello Midhula Farm Hut, I would like to know which ornamental fish batches are currently available."
    ),
    icon: Fish,
  },
  {
    id: "feeds",
    number: "02",
    title: "Live Food & Fry Conditioning",
    shortTag: "Nutrition",
    description:
      "High-protein live Moina starter cultures paired with our papaya-leaf method, plus Peqon Artemia hatching capsules and Spirulina flakes for rapid growth & vivid colour.",
    highlights: [
      "Live Moina starter cultures for guppy & betta fry",
      "Easy-hatch Artemia capsules & daily flakes",
      "Backed by our 185K+ view culture guide",
    ],
    ctaLabel: "Order live cultures",
    ctaUrl: buildWhatsAppUrl(
      "Hello Midhula Farm Hut, I am interested in live Moina culture / Artemia capsules / Spirulina flakes."
    ),
    icon: Droplets,
  },
  {
    id: "shipping",
    number: "03",
    title: "Oxygen-Packed Courier Dispatch",
    shortTag: "All-India",
    description:
      "Careful, temperature-aware live fish packing using pure medical-grade oxygen inside insulated boxes for Kerala & serviceable pin codes across India.",
    highlights: [
      "Confirm PIN code & dispatch day before paying",
      "Transparent courier fee & handling terms",
      "Clear DOA / live-arrival unboxing policy",
    ],
    ctaLabel: "Check your PIN code",
    ctaUrl: buildWhatsAppUrl(
      "Hello Midhula Farm Hut, could you confirm live fish courier availability and dispatch days to my PIN code?"
    ),
    icon: PackageCheck,
  },
  {
    id: "guidance",
    number: "04",
    title: "Care Sheets & Malayalam Guides",
    shortTag: "Community",
    description:
      "Practical, no-jargon fishkeeping help — from first tank cycling to Green Zebra breeding setups, backed by 729 free Malayalam videos on @Midhula_Farm_Hut.",
    highlights: [
      "729 free Malayalam YouTube tutorials",
      "Species care sheets built right into this site",
      "Direct WhatsApp tips for new hobbyists",
    ],
    ctaLabel: "Explore YouTube library",
    ctaUrl: BRAND_INFO.social.youtube.url,
    icon: PlayCircle,
  },
];

/** Sticky stacking cards: each card sinks back as the next one slides over it. */
export function ServicesSection() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (reducedMotion()) return;
    const cards = cardRefs.current.filter((c): c is HTMLDivElement => !!c);
    const ctx = gsap.context(() => {
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.to(card, {
          scale: 0.92,
          opacity: 0.4,
          ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top 120px", scrub: true },
        });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="relative py-32 sm:py-44">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[760px]">
            <span className="eyebrow text-aqua">03 — Services</span>
            <SplitWords
              as="h2"
              text="More than fish — the whole setup."
              className="mt-5 font-display text-[clamp(2.4rem,5.6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-foam"
            />
          </div>
          <p className="max-w-[360px] text-[15px] leading-relaxed text-mist">
            Four ways we help beginners, breeders and planted-tank keepers across India.
          </p>
        </div>

        <div className="relative">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="sticky mb-8 origin-top"
                style={{ top: 110 + i * 22 }}
              >
                <article className="grid min-h-[360px] grid-cols-1 gap-8 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-deep via-[#0b3c48] to-lagoon/60 p-7 shadow-deep sm:p-10 lg:grid-cols-12">
                  <div className="flex flex-col justify-between lg:col-span-5">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[13px] text-aqua">{service.number}</span>
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-aqua text-abyss">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="eyebrow text-[10px] text-mint/70">{service.shortTag}</span>
                    </div>
                    <h3 className="mt-10 font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.04em] text-foam sm:text-[40px]">
                      {service.title}
                    </h3>
                  </div>
                  <div className="flex flex-col justify-between gap-8 lg:col-span-7">
                    <p className="text-[15.5px] leading-relaxed text-foam/85">{service.description}</p>
                    <ul className="flex flex-col gap-3">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-3 text-[14px] font-semibold text-foam">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua shadow-aqua" />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <div>
                      <a
                        href={service.ctaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="go"
                        className="inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-3.5 text-[13.5px] font-bold text-abyss transition-transform hover:-translate-y-0.5"
                      >
                        {service.ctaLabel}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
