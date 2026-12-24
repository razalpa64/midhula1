import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BRAND_INFO, COMMUNITY_HIGHLIGHTS } from "../data/farmData";
import { ArrowDoodle } from "./Doodles";
import { Magnetic } from "./Magnetic";

gsap.registerPlugin(ScrollTrigger);

const LETTERS = ["M", "I", "D", "H", "U", "L", "A"];

export function Footer() {
  const wordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!wordRef.current) return;
      const chars = wordRef.current.querySelectorAll(".bounce-char");
      gsap.fromTo(
        chars,
        { y: -80, opacity: 0, rotate: -6 },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          duration: 1.0,
          stagger: 0.06,
          ease: "elastic.out(1, 0.42)",
          scrollTrigger: { trigger: wordRef.current, start: "top 92%", once: true },
        }
      );
    }, wordRef);

    return () => ctx.revert();
  }, []);

  const bounceLetter = (e: React.MouseEvent<HTMLSpanElement>) => {
    gsap.fromTo(
      e.currentTarget,
      { y: 0, scaleY: 1 },
      { y: -24, scaleY: 1.1, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1 }
    );
  };

  return (
    <footer className="bg-[#f8eee8] text-[#17120f] pt-6">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 pb-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <span className="font-mono-meta text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0e8c88]">
              Fresh from the ponds
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.035em]">
              Community{" "}
              <span className="font-serif-editorial italic font-normal text-[#0e8c88]">Highlights</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={BRAND_INFO.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="sticker-pill rounded-full border-2 border-[#17120f] bg-[#fffaf6] px-4 py-2 text-[12px] font-bold hover:bg-[#0e8c88] hover:text-[#fffaf6] hover:border-[#0e8c88] transition-colors"
            >
              Instagram · {BRAND_INFO.social.instagram.followers}
            </a>
            <a
              href={BRAND_INFO.social.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="sticker-pill rounded-full border-2 border-[#17120f] bg-[#fffaf6] px-4 py-2 text-[12px] font-bold hover:bg-[#0e8c88] hover:text-[#fffaf6] hover:border-[#0e8c88] transition-colors"
            >
              Facebook · {BRAND_INFO.social.facebook.followers}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COMMUNITY_HIGHLIGHTS.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-[22px] bg-[#fffaf6] border-2 border-[#17120f] shadow-[4px_4px_0_#17120f] hover:-translate-y-1 transition-transform flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex flex-1 flex-col">
                <span className="font-mono-meta text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0e8c88]">
                  {post.platform}
                </span>
                <h3 className="mt-1.5 font-display text-[16px] font-extrabold leading-snug group-hover:text-[#0e8c88] transition-colors">
                  {post.title}
                </h3>
                <span className="mt-auto pt-4 inline-flex items-center gap-1 text-[12px] font-bold">
                  {post.ctaLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Rounded Willpower Orange CTA */}
      <div className="mx-2 sm:mx-4 rounded-[36px] sm:rounded-[52px] bg-[#0e8c88] text-[#fffaf6] px-6 py-16 sm:px-14 sm:py-24 shadow-[0_24px_60px_rgba(14,140,136,0.2)]">
        <div className="mx-auto max-w-[1320px] flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[740px]">
            <span className="inline-block rounded-full bg-[#17120f] px-4 py-1 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f8eee8] -rotate-1 mb-5">
              Let&apos;s stock your tank
            </span>
            <h2 className="font-display text-[clamp(2.5rem,6.4vw,5.4rem)] font-extrabold leading-[0.94] tracking-[-0.045em]">
              Got a dream tank in mind?{" "}
              <span className="font-serif-editorial italic font-normal text-[#17120f]">Say hi!</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Magnetic strength={0.24}>
              <a
                href={BRAND_INFO.defaultWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-bounce pill-ink-bg inline-flex items-center gap-2 rounded-full bg-[#17120f] px-8 py-4 text-[14.5px] font-bold text-[#f8eee8] border-2 border-[#17120f]"
              >
                Chat on WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a
                href={BRAND_INFO.primaryPhoneHref}
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#fffaf6] bg-transparent px-7 py-4 text-[14.5px] font-bold text-[#fffaf6] hover:bg-[#fffaf6] hover:text-[#17120f] transition-colors"
              >
                <Phone className="h-4 w-4" />
                {BRAND_INFO.primaryPhoneDisplay}
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Contact + Elastic Bouncy Wordmark */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 pb-12 border-b-2 border-[#17120f]/12">
          <div>
            <div className="flex items-center gap-1.5 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0e8c88]">
              <MapPin className="h-3.5 w-3.5" />
              Visit Us
            </div>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[#4e423b] max-w-[300px]">{BRAND_INFO.address}</p>
            <a
              href={BRAND_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[13px] font-bold text-[#17120f] underline decoration-[#0e8c88] decoration-2 underline-offset-4 hover:text-[#0e8c88]"
            >
              Open Google Maps
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div>
            <div className="flex items-center gap-1.5 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0e8c88]">
              <Phone className="h-3.5 w-3.5" />
              Call or WhatsApp
            </div>
            <div className="mt-2.5 flex flex-col gap-1 font-display text-[17px] font-bold">
              <a href={BRAND_INFO.primaryPhoneHref} className="hover:text-[#0e8c88] transition-colors">
                {BRAND_INFO.primaryPhoneDisplay}
              </a>
              <a href={BRAND_INFO.secondaryPhoneHref} className="text-[#4e423b] hover:text-[#0e8c88] transition-colors">
                {BRAND_INFO.secondaryPhoneDisplay}
              </a>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0e8c88]">
              <Mail className="h-3.5 w-3.5" />
              Write & Follow
            </div>
            <a href={BRAND_INFO.emailHref} className="mt-2.5 block font-display text-[17px] font-bold hover:text-[#0e8c88] transition-colors">
              {BRAND_INFO.email}
            </a>
            <div className="mt-2.5 flex flex-wrap gap-4 text-[13px] font-semibold text-[#4e423b]">
              <a href={BRAND_INFO.social.youtube.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#0e8c88]">YouTube</a>
              <a href={BRAND_INFO.social.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#0e8c88]">Instagram</a>
              <a href={BRAND_INFO.social.facebook.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#0e8c88]">Facebook</a>
            </div>
          </div>
        </div>

        <div ref={wordRef} data-cursor="BOUNCE" className="relative py-8 sm:py-12 flex items-center justify-center select-none overflow-hidden">
          <div className="flex items-baseline justify-center">
            {LETTERS.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                onMouseEnter={bounceLetter}
                className="bounce-char inline-block font-display text-[clamp(3.6rem,15.5vw,13.5rem)] font-extrabold leading-[0.84] tracking-[-0.055em] cursor-pointer text-[#17120f] hover:text-[#0e8c88] transition-colors"
              >
                {char}
              </span>
            ))}
            <span className="bounce-char inline-block font-display text-[clamp(3.6rem,15.5vw,13.5rem)] font-extrabold leading-[0.84] text-[#0e8c88]">
              .
            </span>
          </div>
          <ArrowDoodle className="hidden lg:block absolute top-6 right-16 w-12 h-9 -rotate-45 opacity-80" />
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between font-mono-meta text-[11px] text-[#7f6f65] pt-4 border-t border-[#17120f]/10">
          <span>© {new Date().getFullYear()} Midhula Farm Hut · Thrissur, Kerala</span>
          <span>Made with love in honour of Midhula</span>
        </div>
      </div>
    </footer>
  );
}
