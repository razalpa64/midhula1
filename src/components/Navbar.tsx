import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { BRAND_INFO } from "../data/farmData";
import { Magnetic } from "./Magnetic";

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { label: "Showcase", href: "#showcase" },
  { label: "Varieties", href: "#collection" },
  { label: "Services", href: "#services" },
  { label: "Story", href: "#story" },
  { label: "Guides", href: "#guides" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.href.slice(1))).filter(
      (el): el is HTMLElement => !!el
    );
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}>
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <nav
            className={`flex items-center justify-between rounded-full px-4 py-2 transition-all duration-500 sm:px-5 ${
              scrolled ? "glass shadow-deep" : "bg-transparent"
            }`}
          >
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-aqua/15 ring-1 ring-aqua/40">
                <span className="h-2 w-2 rounded-full bg-aqua shadow-aqua" />
              </span>
              <span className="font-display text-[17px] font-extrabold tracking-[-0.03em] text-foam">
                midhula<span className="text-aqua">.</span>
              </span>
            </a>

            <div className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`relative rounded-full px-3.5 py-1.5 text-[13.5px] font-semibold transition-colors ${
                      isActive ? "text-aqua" : "text-mist hover:text-foam"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-0.5 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-aqua transition-all duration-300 ${
                        isActive ? "w-4 opacity-100" : "w-0 opacity-0"
                      }`}
                    />
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenBag}
                aria-label="Open enquiry list"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-aqua/30 bg-aqua/10 px-3.5 py-1.5 text-[12.5px] font-bold text-foam transition-colors hover:bg-aqua/20"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">List</span>
                <span
                  className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 font-mono text-[10px] font-semibold ${
                    bagCount > 0 ? "bg-aqua text-abyss" : "bg-white/10 text-mist"
                  }`}
                >
                  {bagCount}
                </span>
              </button>

              <Magnetic strength={0.22}>
                <a
                  href={BRAND_INFO.defaultWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden rounded-full bg-aqua px-5 py-2 text-[13px] font-bold text-abyss shadow-aqua transition-colors hover:bg-mint sm:inline-flex"
                >
                  Say hi
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-foam lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[80] bg-abyss/97 backdrop-blur-xl transition-opacity duration-500 ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <span className="font-display text-2xl font-extrabold tracking-[-0.03em] text-foam">
            midhula<span className="text-aqua">.</span>
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-aqua text-abyss"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex flex-col px-6 pt-8">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-baseline justify-between border-b border-white/10 py-4 text-foam"
              style={{ transform: menuOpen ? "none" : "translateY(20px)", opacity: menuOpen ? 1 : 0, transition: `all .6s cubic-bezier(.22,1,.36,1) ${idx * 60}ms` }}
            >
              <span className="font-display text-4xl font-extrabold tracking-[-0.04em]">{link.label}</span>
              <span className="font-mono text-xs text-aqua">0{idx + 1}</span>
            </a>
          ))}
        </div>
        <div className="absolute inset-x-6 bottom-8">
          <a
            href={BRAND_INFO.defaultWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-full bg-aqua py-4 text-sm font-bold text-abyss"
          >
            WhatsApp · {BRAND_INFO.primaryPhoneDisplay}
          </a>
        </div>
      </div>
    </>
  );
}
