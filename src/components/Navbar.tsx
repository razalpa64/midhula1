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
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  // lock scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <nav
            className={`flex items-center justify-between rounded-full px-4 py-2 sm:px-5 transition-all duration-300 ${
              scrolled
                ? "glass shadow-glass"
                : "border border-white/10 bg-white/[0.04] backdrop-blur-md"
            }`}
          >
            <a href="#top" className="group flex items-center gap-2.5">
              <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-aqua/15 ring-1 ring-aqua/40">
                <span className="h-2 w-2 rounded-full bg-aqua shadow-aqua" />
              </span>
              <span className="font-display text-[17px] font-extrabold tracking-[-0.03em] text-foam">
                midhula<span className="text-aqua">.</span>
              </span>
            </a>

            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`relative px-3.5 py-1.5 rounded-full text-[13.5px] font-semibold transition-colors ${
                      isActive
                        ? "text-aqua"
                        : "text-mist hover:text-foam"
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
                className="inline-flex items-center gap-1.5 rounded-full border border-aqua/30 bg-aqua/10 px-3.5 py-1.5 text-[12.5px] font-bold text-foam hover:bg-aqua/20 transition-colors cursor-pointer"
                aria-label="Open Enquiry List"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">List</span>
                <span
                  className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-mono-meta font-semibold ${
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
                  className="hidden sm:inline-flex items-center rounded-full bg-aqua px-5 py-2 text-[13px] font-bold text-abyss hover:bg-aqua-bright transition-colors shadow-aqua"
                >
                  Say hi!
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-foam cursor-pointer"
                aria-label="Open menu"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-[80] bg-abyss/95 backdrop-blur-xl text-foam transition-all duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <span className="font-display text-2xl font-extrabold tracking-[-0.03em]">
            midhula<span className="text-aqua">.</span>
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-aqua text-abyss cursor-pointer"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex flex-col gap-1 px-6 pt-8">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-baseline justify-between py-4 border-b border-white/10"
            >
              <span className="font-display text-4xl font-extrabold tracking-[-0.04em]">
                {link.label}
              </span>
              <span className="font-mono-meta text-xs text-aqua opacity-80">
                0{idx + 1}
              </span>
            </a>
          ))}
        </div>
        <div className="absolute bottom-8 left-6 right-6">
          <a
            href={BRAND_INFO.defaultWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-full bg-aqua py-4 text-sm font-bold text-abyss"
          >
            Say hi on WhatsApp · {BRAND_INFO.primaryPhoneDisplay}
          </a>
        </div>
      </div>
    </>
  );
}
