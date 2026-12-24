import { useState } from "react";
import { ArrowUpRight, Droplets, Fish, PackageCheck, PlayCircle } from "lucide-react";
import { BRAND_INFO, buildWhatsAppUrl } from "../data/farmData";
import { Reveal, SplitReveal } from "../lib/anim";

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
    shortTag: "HEALTHY STRAINS",
    description:
      "Locally-acclimated fancy guppies, Halfmoon bettas, Polar Blue Parrot cichlids, Green Zebra danios, platies, swordtails, and freshwater shrimp raised in Thrissur water.",
    highlights: [
      "Natural Kerala outdoor & tank conditioning",
      "Real-time batch photos shared before confirmation",
      "Beginner-friendly & show-grade varieties",
    ],
    ctaLabel: "Ask Current Stock",
    ctaUrl: buildWhatsAppUrl(
      "Hello Midhula Farm Hut, I would like to know which ornamental fish batches are currently available."
    ),
    icon: Fish,
  },
  {
    id: "feeds",
    number: "02",
    title: "Live Food & Fry Conditioning",
    shortTag: "NUTRITION",
    description:
      "High-protein live Moina starter cultures paired with our papaya-leaf method, plus Peqon Artemia hatching capsules and Spirulina flakes for rapid growth & vivid colour.",
    highlights: [
      "Live Moina starter cultures for guppy & betta fry",
      "Easy-hatch Artemia capsules & daily flakes",
      "Backed by our 185K+ view culture guide",
    ],
    ctaLabel: "Order Live Cultures",
    ctaUrl: buildWhatsAppUrl(
      "Hello Midhula Farm Hut, I am interested in live Moina culture / Artemia capsules / Spirulina flakes."
    ),
    icon: Droplets,
  },
  {
    id: "shipping",
    number: "03",
    title: "Oxygen-Packed Courier Dispatch",
    shortTag: "ALL-INDIA",
    description:
      "Careful, temperature-aware live fish packing using pure medical-grade oxygen inside insulated boxes for Kerala & serviceable pin codes across India.",
    highlights: [
      "Confirm PIN code & dispatch day before paying",
      "Transparent courier fee & handling terms",
      "Clear DOA / live-arrival unboxing policy",
    ],
    ctaLabel: "Check Your PIN Code",
    ctaUrl: buildWhatsAppUrl(
      "Hello Midhula Farm Hut, could you confirm live fish courier availability and dispatch days to my PIN code?"
    ),
    icon: PackageCheck,
  },
  {
    id: "guidance",
    number: "04",
    title: "Care Sheets & Malayalam Guides",
    shortTag: "COMMUNITY",
    description:
      "Practical, no-jargon fishkeeping help — from first tank cycling to Green Zebra breeding setups, backed by 729 free Malayalam videos on @Midhula_Farm_Hut.",
    highlights: [
      "729 free Malayalam YouTube tutorials",
      "Species care sheets built right into this site",
      "Direct WhatsApp tips for new hobbyists",
    ],
    ctaLabel: "Explore YouTube Library",
    ctaUrl: BRAND_INFO.social.youtube.url,
    icon: PlayCircle,
  },
];

export function ServicesSection() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);

  return (
    <section id="services" className="relative py-32 sm:py-44">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[760px]">
            <Reveal>
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.25em] text-aqua">03 — Services</span>
            </Reveal>
            <SplitReveal
              as="h2"
              text="More than fish — the whole setup."
              className="mt-5 font-display text-[clamp(2.4rem,5.6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-foam"
            />
          </div>
          <Reveal>
            <p className="max-w-[360px] text-[15px] leading-relaxed text-mist">
              Open any service to see how we help beginners, breeders, and planted-tank
              enthusiasts across India.
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col gap-3">
          {SERVICES.map((service, idx) => {
            const isActive = activeId === service.id;
            const Icon = service.icon;
            return (
              <Reveal key={service.id} delay={idx * 0.05}>
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  data-cursor={isActive ? "Close" : "Open"}
                  onClick={() => setActiveId(service.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setActiveId(service.id);
                  }}
                  className={`group relative overflow-hidden rounded-[1.75rem] border transition-all duration-500 cursor-pointer ${
                    isActive
                      ? "border-aqua/40 bg-gradient-to-br from-tide to-trench shadow-aqua"
                      : "border-white/10 bg-white/[0.03] hover:border-aqua/25 hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="flex flex-col gap-5 px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10">
                    <div className="flex items-center gap-5 sm:gap-8">
                      <span className="font-mono-meta text-[13px] font-semibold text-aqua">{service.number}</span>
                      <span
                        className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-all duration-500 ${
                          isActive ? "bg-aqua text-abyss rotate-[-8deg]" : "bg-aqua/10 text-aqua"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-display text-2xl font-extrabold tracking-[-0.035em] text-foam sm:text-[34px]">
                        {service.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-3 self-start sm:self-center">
                      <span className="hidden rounded-full border border-white/10 px-3 py-1 font-mono-meta text-[10px] uppercase tracking-[0.14em] text-mist md:inline-block">
                        {service.shortTag}
                      </span>
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 ${
                          isActive ? "rotate-45 border-aqua bg-aqua text-abyss" : "border-white/15 text-foam"
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  <div className="faq-body" data-open={isActive}>
                    <div>
                      <div className="grid grid-cols-1 gap-8 border-t border-white/10 px-6 pb-8 pt-6 sm:px-10 lg:grid-cols-12">
                        <p className="text-[15px] leading-relaxed text-mist lg:col-span-5">{service.description}</p>
                        <ul className="flex flex-col gap-3 lg:col-span-4">
                          {service.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-3 text-[14px] font-semibold text-foam">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-aqua shadow-aqua" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex items-end lg:col-span-3 lg:justify-end">
                          <a
                            href={service.ctaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-2 rounded-full bg-aqua px-5 py-3 text-[13px] font-bold text-abyss transition-transform hover:-translate-y-0.5"
                          >
                            {service.ctaLabel}
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
