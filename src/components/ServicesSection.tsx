import { useState } from "react";
import { ArrowUpRight, Droplets, Fish, PackageCheck, PlayCircle } from "lucide-react";
import { BRAND_INFO, buildWhatsAppUrl } from "../data/farmData";
import { DrawUnderline } from "./Doodles";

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
  accentBg: string;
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
    accentBg: "bg-[#ffdfd0]",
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
    accentBg: "bg-[#f0e2d7]",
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
    accentBg: "bg-[#ff5400] text-[#fffaf6]",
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
    accentBg: "bg-[#17120f] text-[#f8eee8]",
  },
];

export function ServicesSection() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);

  return (
    <section
      id="services"
      className="bg-[#f0e2d7] py-24 sm:py-32 text-[#17120f] border-y-2 border-[#17120f]/10"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-14">
          <div className="max-w-[700px]">
            <span className="inline-block rounded-full bg-[#fffaf6] border-2 border-[#17120f] px-4 py-1 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ff5400] -rotate-1">
              What We Do
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
              More than fish —{" "}
              <span className="relative inline-block">
                <span className="font-serif-editorial italic font-normal text-[#ff5400]">
                  the whole setup.
                </span>
                <DrawUnderline className="absolute -bottom-2 left-0 w-full h-4" />
              </span>
            </h2>
          </div>

          <p className="max-w-[380px] text-[15px] leading-[1.6] text-[#4e423b] font-medium">
            Click any service below to see how we help beginners, breeders, and
            planted-tank enthusiasts across India.
          </p>
        </div>

        {/* Two26-Inspired Interactive Expanding Service Rows */}
        <div className="flex flex-col gap-4">
          {SERVICES.map((service) => {
            const isActive = activeId === service.id;
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                onClick={() => setActiveId(service.id)}
                className={`rounded-[26px] border-2 border-[#17120f] transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#fffaf6] shadow-[6px_6px_0_#ff5400]"
                    : "bg-[#f8eee8]/80 hover:bg-[#fffaf6] shadow-[3px_3px_0_#17120f]"
                }`}
              >
                <div className="flex flex-col gap-4 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="font-mono-meta text-[13px] font-bold text-[#ff5400]">
                      {service.number}
                    </span>
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#17120f] ${
                        isActive
                          ? "bg-[#ff5400] text-[#fffaf6]"
                          : "bg-[#f8eee8] text-[#17120f]"
                      } transition-colors`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-2xl sm:text-[30px] font-extrabold tracking-[-0.03em] text-[#17120f]">
                      {service.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 self-start sm:self-center">
                    <span className="rounded-full border border-[#17120f]/15 bg-[#f0e2d7] px-3 py-1 font-mono-meta text-[10px] font-semibold uppercase tracking-[0.12em] text-[#17120f]">
                      {service.shortTag}
                    </span>
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#17120f] transition-transform duration-300 ${
                        isActive ? "bg-[#17120f] text-[#f8eee8] rotate-45" : ""
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>

                {/* Smooth CSS Grid Expand */}
                <div className="faq-body" data-open={isActive}>
                  <div>
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 px-6 pb-7 sm:px-8 pt-2 border-t-2 border-[#17120f]/10">
                      <p className="lg:col-span-5 text-[15px] leading-[1.65] text-[#4e423b] pt-4">
                        {service.description}
                      </p>

                      <ul className="lg:col-span-4 flex flex-col gap-2 pt-4">
                        {service.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2.5 text-[13.5px] font-semibold text-[#17120f]"
                          >
                            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#ff5400]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="lg:col-span-3 flex items-end lg:justify-end pt-4">
                        <a
                          href={service.ctaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="pill-bounce pill-orange-bg inline-flex items-center gap-2 rounded-full bg-[#ff5400] px-5 py-3 text-[13px] font-bold text-[#fffaf6] border-2 border-[#17120f]"
                        >
                          {service.ctaLabel}
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
