import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BRAND_INFO, COMMUNITY_HIGHLIGHTS } from "../data/farmData";
import { Reveal, SplitReveal } from "../lib/anim";
import { Magnetic } from "./Magnetic";

gsap.registerPlugin(ScrollTrigger);

const LETTERS = ["M", "I", "D", "H", "U", "L", "A"];

export function Footer() {
  const wordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!wordRef.current) return;
      gsap.fromTo(
        wordRef.current.querySelectorAll(".bounce-char"),
        { y: "60%", opacity: 0, rotate: -6 },
        {
          y: "0%",
          opacity: 1,
          rotate: 0,
          duration: 1.2,
          stagger: 0.07,
          ease: "elastic.out(1, 0.5)",
          scrollTrigger: { trigger: wordRef.current, start: "top 92%", once: true },
        }
      );
    }, wordRef);
    return () => ctx.revert();
  }, []);

  const bounce = (e: React.MouseEvent<HTMLSpanElement>) => {
    gsap.fromTo(
      e.currentTarget,
      { y: 0 },
      { y: -22, duration: 0.25, ease: "power2.out", yoyo: true, repeat: 1 }
    );
  };

  return (
    <footer className="relative pt-10">
      {/* Community highlights */}
      <div className="mx-auto max-w-[1440px] px-5 pb-28 sm:px-8">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.25em] text-aqua">Fresh from the ponds</span>
            </Reveal>
            <SplitReveal
              as="h2"
              text="Community highlights."
              className="mt-4 font-display text-3xl font-extrabold tracking-[-0.04em] text-foam sm:text-5xl"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { href: BRAND_INFO.social.instagram.url, label: `Instagram · ${BRAND_INFO.social.instagram.followers}` },
              { href: BRAND_INFO.social.facebook.url, label: `Facebook · ${BRAND_INFO.social.facebook.followers}` },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-[12px] font-bold text-foam transition-colors hover:border-aqua hover:text-aqua"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COMMUNITY_HIGHLIGHTS.map((post, i) => (
            <Reveal key={post.id} delay={i * 0.08}>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Open"
                className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-tide transition-all duration-500 hover:-translate-y-1.5 hover:border-aqua/35"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-aqua">{post.platform}</span>
                  <h3 className="mt-2 font-display text-[16px] font-bold leading-snug text-foam">{post.title}</h3>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[12px] font-bold text-mist transition-colors group-hover:text-aqua">
                    {post.ctaLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Big CTA */}
      <div className="relative mx-3 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-aqua via-lagoon to-[#0f8f8a] px-6 py-16 text-abyss sm:mx-6 sm:px-14 sm:py-24">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
        <div className="relative mx-auto flex max-w-[1320px] flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[760px]">
            <span className="mb-5 inline-block rounded-full bg-abyss px-4 py-1 font-mono-meta text-[11px] uppercase tracking-[0.16em] text-aqua">
              Let’s stock your tank
            </span>
            <h2 className="font-display text-[clamp(2.6rem,6.4vw,5.6rem)] font-extrabold leading-[0.93] tracking-[-0.05em]">
              Got a dream tank in mind?{" "}
              <span className="font-serif-editorial font-normal italic">Say hi!</span>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic strength={0.24}>
              <a
                href={BRAND_INFO.defaultWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Chat"
                className="inline-flex items-center gap-2 rounded-full bg-abyss px-8 py-4 text-[15px] font-bold text-foam transition-transform hover:-translate-y-0.5"
              >
                Chat on WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a
                href={BRAND_INFO.primaryPhoneHref}
                className="inline-flex items-center gap-2 rounded-full border-2 border-abyss/80 px-7 py-4 text-[15px] font-bold text-abyss transition-colors hover:bg-abyss hover:text-foam"
              >
                <Phone className="h-4 w-4" />
                {BRAND_INFO.primaryPhoneDisplay}
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Contact + wordmark */}
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-20 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-14 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.16em] text-aqua">
              <MapPin className="h-3.5 w-3.5" /> Visit us
            </div>
            <p className="mt-3 max-w-[300px] text-[14px] leading-relaxed text-mist">{BRAND_INFO.address}</p>
            <a
              href={BRAND_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-[13px] font-bold text-foam underline decoration-aqua decoration-2 underline-offset-4 hover:text-aqua"
            >
              Open Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <div>
            <div className="flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.16em] text-aqua">
              <Phone className="h-3.5 w-3.5" /> Call or WhatsApp
            </div>
            <div className="mt-3 flex flex-col gap-1 font-display text-[17px] font-bold">
              <a href={BRAND_INFO.primaryPhoneHref} className="text-foam hover:text-aqua transition-colors">
                {BRAND_INFO.primaryPhoneDisplay}
              </a>
              <a href={BRAND_INFO.secondaryPhoneHref} className="text-mist hover:text-aqua transition-colors">
                {BRAND_INFO.secondaryPhoneDisplay}
              </a>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.16em] text-aqua">
              <Mail className="h-3.5 w-3.5" /> Write & follow
            </div>
            <a href={BRAND_INFO.emailHref} className="mt-3 block font-display text-[17px] font-bold text-foam hover:text-aqua transition-colors">
              {BRAND_INFO.email}
            </a>
            <div className="mt-3 flex flex-wrap gap-4 text-[13px] font-semibold text-mist">
              <a href={BRAND_INFO.social.youtube.url} target="_blank" rel="noopener noreferrer" className="hover:text-aqua">YouTube</a>
              <a href={BRAND_INFO.social.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-aqua">Instagram</a>
              <a href={BRAND_INFO.social.facebook.url} target="_blank" rel="noopener noreferrer" className="hover:text-aqua">Facebook</a>
            </div>
          </div>
        </div>

        <div ref={wordRef} data-cursor="Splash" className="relative flex select-none items-center justify-center overflow-hidden py-10 sm:py-14">
          <div className="flex items-baseline justify-center">
            {LETTERS.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                onMouseEnter={bounce}
                className="bounce-char inline-block cursor-pointer font-display text-[clamp(3.6rem,16vw,14rem)] font-extrabold leading-[0.84] tracking-[-0.055em] text-foam transition-colors hover:text-aqua"
              >
                {char}
              </span>
            ))}
            <span className="bounce-char inline-block font-display text-[clamp(3.6rem,16vw,14rem)] font-extrabold leading-[0.84] text-aqua">
              .
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-5 font-mono-meta text-[11px] text-mist-soft sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Midhula Farm Hut · Thrissur, Kerala</span>
          <span>Made with love in honour of Midhula</span>
        </div>
      </div>
    </footer>
  );
}
