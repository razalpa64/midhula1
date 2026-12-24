import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { BRAND_INFO, FISH_COLLECTION, type FishItem } from "../data/farmData";
import { DrawCircle } from "./Doodles";
import { Magnetic } from "./Magnetic";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
  onSelectFish?: (fish: FishItem) => void;
}

const MINI_SHOWCASE = [
  { id: "betta-fish", tilt: "-rotate-3", label: "Halfmoon Betta", shift: -26 },
  { id: "fancy-guppies", tilt: "rotate-2", label: "Fancy Guppies", shift: 18 },
  { id: "green-zebra-fish", tilt: "-rotate-1", label: "Green Zebra", shift: -18 },
  { id: "freshwater-shrimp-crayfish", tilt: "rotate-3", label: "Red Sakura", shift: 26 },
];

/**
 * Expressive Two26-caliber illustrated Betta mascot.
 * Click to trigger a joyful wiggle + floating bubble burst!
 */
function InteractiveBettaMascot() {
  const wrapRef = useRef<HTMLButtonElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [taps, setTaps] = useState(0);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    gsap.to(svg, {
      y: -7,
      rotation: 3,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  const handleBoop = () => {
    setTaps((n) => n + 1);
    const btn = wrapRef.current;
    const svg = svgRef.current;
    if (!btn || !svg) return;

    // Elastic playful swim flip
    gsap.fromTo(
      svg,
      { scale: 1, rotation: 0 },
      {
        scale: 1.18,
        rotation: 12,
        duration: 0.2,
        ease: "power2.out",
        yoyo: true,
        repeat: 1,
      }
    );

    // Spawn 7 joyful popping bubbles
    for (let i = 0; i < 7; i++) {
      const b = document.createElement("span");
      const size = 7 + Math.random() * 10;
      b.style.cssText = `
        position:absolute; left:50%; top:42%; width:${size}px; height:${size}px;
        border-radius:999px; pointer-events:none; z-index:30;
        border:2px solid #17120f;
        background:${i % 2 === 0 ? "#0e8c88" : "#fffaf6"};
      `;
      btn.appendChild(b);
      gsap.to(b, {
        x: (Math.random() - 0.5) * 140,
        y: -50 - Math.random() * 80,
        scale: 0.4,
        opacity: 0,
        duration: 0.85 + Math.random() * 0.35,
        ease: "power2.out",
        onComplete: () => b.remove(),
      });
    }
  };

  return (
    <button
      ref={wrapRef}
      type="button"
      onClick={handleBoop}
      data-cursor={taps > 0 ? `SPLASH ×${taps}` : "BOOP ME"}
      aria-label="Play with the Midhula Betta mascot"
      className="relative group inline-flex items-center justify-center cursor-pointer focus:outline-none"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 180 112"
        fill="none"
        className="w-28 sm:w-36 h-auto overflow-visible"
      >
        {/* Sweeping Halfmoon Tail Fan */}
        <path
          d="M110 56C128 24 162 18 168 56C162 94 128 88 110 56Z"
          fill="#0e8c88"
          stroke="#17120f"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Tail inner rays */}
        <path d="M116 56L160 40" stroke="#17120f" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
        <path d="M116 56L162 56" stroke="#17120f" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
        <path d="M116 56L160 72" stroke="#17120f" strokeWidth="2" strokeLinecap="round" opacity="0.45" />

        {/* Dorsal Fin */}
        <path
          d="M62 36C72 10 104 8 116 36"
          fill="#cdeeea"
          stroke="#17120f"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Ventral Flowing Fin */}
        <path
          d="M68 74C76 96 102 102 114 78"
          fill="#cdeeea"
          stroke="#17120f"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Body */}
        <path
          d="M18 58C36 28 84 26 116 56C84 86 36 88 18 58Z"
          fill="#fffaf6"
          stroke="#17120f"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Cheek Blush */}
        <circle cx="48" cy="64" r="5" fill="#0e8c88" opacity="0.28" />
        {/* Expressive Eye */}
        <circle cx="46" cy="52" r="5.2" fill="#17120f" />
        <circle cx="47.8" cy="50.2" r="1.8" fill="#fffaf6" />
        {/* Happy Smile */}
        <path
          d="M28 62C33 67 39 67 43 63"
          stroke="#17120f"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Pectoral Fin */}
        <path
          d="M64 60C74 58 80 65 73 72"
          fill="#0e8c88"
          stroke="#17120f"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Cute floating bubble */}
        <circle cx="10" cy="40" r="4.5" fill="#fffaf6" stroke="#17120f" strokeWidth="2.5" />
        <circle cx="18" cy="24" r="3" fill="#0e8c88" stroke="#17120f" strokeWidth="2" />
      </svg>
    </button>
  );
}

export function HeroSection({ ready, onSelectFish }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".t26-hero-el",
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: "back.out(1.35)",
          delay: 0.05,
        }
      );

      gsap.fromTo(
        ".t26-mini-card",
        { y: 28, opacity: 0, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "back.out(1.45)",
          delay: 0.42,
        }
      );

      // Subtle scroll-linked depth spread on the 4 mini-specimen Polaroids
      gsap.utils.toArray<HTMLElement>(".t26-mini-card").forEach((card) => {
        const shift = parseFloat(card.dataset.shift || "0");
        gsap.to(card, {
          y: shift,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative bg-[#f8eee8] text-[#17120f] pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 flex flex-col items-center text-center">
        <div className="t26-hero-el inline-flex items-center gap-2 rounded-full border-2 border-[#17120f] bg-[#fffaf6] px-4 py-1.5 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.14em] text-[#17120f] shadow-[3px_3px_0_#0e8c88] -rotate-1">
          <span className="h-2 w-2 rounded-full bg-[#0e8c88]" />
          Ornamental Fish Farm · Thrissur, Kerala
        </div>

        <div className="t26-hero-el mt-5">
          <InteractiveBettaMascot />
        </div>

        <h1 className="t26-hero-el mt-2 font-display font-extrabold text-[clamp(2.65rem,6.8vw,6rem)] leading-[0.95] tracking-[-0.045em] text-[#17120f] max-w-[960px]">
          We breed fish with{" "}
          <span className="relative inline-block">
            <span className="font-serif-editorial italic font-normal text-[#0e8c88] tracking-[-0.01em] px-1">
              care,
            </span>
            <DrawCircle
              className="absolute -inset-x-3 -inset-y-1.5 w-[calc(100%+24px)] h-[calc(100%+12px)] opacity-90"
              color="#0e8c88"
              delay={0.5}
            />
          </span>{" "}
          colour & a healthy obsession for every fin.
        </h1>

        <p className="t26-hero-el mt-6 max-w-[540px] text-[15.5px] sm:text-[17.5px] leading-[1.6] text-[#4e423b] font-medium">
          Fancy guppies, Halfmoon bettas, Polar Blue cichlids & live Moina
          cultures — loved by <strong className="text-[#17120f]">91.6K+</strong>{" "}
          aquarists and shipped oxygen-packed across India.
        </p>

        <div className="t26-hero-el mt-8 flex flex-wrap items-center justify-center gap-3">
          <Magnetic strength={0.25}>
            <a
              href="#collection"
              className="pill-bounce pill-ink-bg inline-flex items-center gap-2 rounded-full bg-[#17120f] px-7 py-3.5 text-[14px] font-bold text-[#f8eee8] border-2 border-[#17120f]"
            >
              Explore Varieties
              <ArrowDownRight className="h-4 w-4" />
            </a>
          </Magnetic>

          <Magnetic strength={0.25}>
            <a
              href={BRAND_INFO.defaultWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-bounce pill-orange-bg inline-flex items-center gap-2 rounded-full bg-[#0e8c88] px-7 py-3.5 text-[14px] font-bold text-[#fffaf6] border-2 border-[#0e8c88]"
            >
              Say hi on WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Magnetic>
        </div>

        {/* 4 Scroll-Spread Interactive Mini-Specimen Polaroids */}
        <div className="mt-14 w-full max-w-[980px] grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 px-2">
          {MINI_SHOWCASE.map((slot) => {
            const fish = FISH_COLLECTION.find((f) => f.id === slot.id);
            if (!fish) return null;
            return (
              <button
                key={slot.id}
                type="button"
                data-shift={slot.shift}
                onClick={() => onSelectFish?.(fish)}
                data-cursor="VIEW"
                className={`t26-mini-card sticker-pill group rounded-[20px] bg-[#fffaf6] p-2 pb-3 border-2 border-[#17120f] shadow-[4px_4px_0_#17120f] hover:shadow-[6px_6px_0_#0e8c88] text-left cursor-pointer ${slot.tilt}`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[13px] bg-[#17120f]">
                  <img
                    src={fish.obsidianImageSrc}
                    alt={fish.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="mt-2 px-1 flex items-center justify-between gap-1">
                  <span className="font-display text-[12px] sm:text-[13px] font-extrabold text-[#17120f] truncate">
                    {slot.label}
                  </span>
                  <span className="font-mono-meta text-[10px] font-bold text-[#0e8c88] shrink-0">
                    ↗
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
