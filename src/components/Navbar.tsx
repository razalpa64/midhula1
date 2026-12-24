import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { BRAND_INFO } from "../data/farmData";
import { Magnetic } from "./Magnetic";

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { label: "Work", href: "#showcase" },
  { label: "Varieties", href: "#collection" },
  { label: "Services", href: "#services" },
  { label: "Story", href: "#story" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}>
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <nav
            className={`flex items-center justify-between rounded-full px-4 py-2 sm:px-5 transition-all duration-300 ${
              scrolled
                ? "bg-[#f8eee8]/96 border-2 border-[#17120f]/14 shadow-[0_8px_24px_rgba(23,18,15,0.08)]"
                : "bg-[#f8eee8]/90 border-2 border-[#17120f]/10"
            }`}
          >
            <a href="#top" className="flex items-center gap-2.5 group">
              <img
                src="/images/brand/logo-transparent.png"
                alt="Midhula Farm Hut"
                className="h-8 w-8 rounded-full object-cover transition-transform duration-500 group-hover:-rotate-12"
              />
              <span className="font-display text-[17px] font-extrabold tracking-[-0.03em] text-[#17120f]">
                midhula<span className="text-[#0e8c88]">.</span>
              </span>
            </a>

            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3.5 py-1.5 rounded-full text-[13.5px] font-semibold text-[#17120f]/80 hover:text-[#0e8c88] hover:bg-[#0e8c88]/8 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenBag}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#17120f]/14 bg-[#fffaf6] px-3.5 py-1.5 text-[12.5px] font-bold text-[#17120f] hover:border-[#0e8c88] transition-colors cursor-pointer"
                aria-label="Open Enquiry Bag"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">List</span>
                <span
                  className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-mono-meta font-semibold ${
                    bagCount > 0 ? "bg-[#0e8c88] text-[#fffaf6]" : "bg-[#17120f]/10 text-[#17120f]"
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
                  className="hidden sm:inline-flex pill-bounce pill-orange-bg items-center rounded-full bg-[#0e8c88] px-5 py-2 text-[13px] font-bold text-[#fffaf6]"
                >
                  Say hi!
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#17120f]/15 text-[#17120f] cursor-pointer"
                aria-label="Open menu"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[80] bg-[#0e8c88] text-[#fffaf6] transition-all duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <span className="font-display text-2xl font-extrabold tracking-[-0.03em]">midhula.</span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#17120f] text-[#f8eee8] cursor-pointer"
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
              className="flex items-baseline justify-between py-4 border-b border-[#fffaf6]/25"
            >
              <span className="font-display text-4xl font-extrabold tracking-[-0.04em]">{link.label}</span>
              <span className="font-mono-meta text-xs opacity-75">0{idx + 1}</span>
            </a>
          ))}
        </div>
        <div className="absolute bottom-8 left-6 right-6">
          <a
            href={BRAND_INFO.defaultWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-full bg-[#17120f] py-4 text-sm font-bold text-[#f8eee8]"
          >
            Say hi on WhatsApp · {BRAND_INFO.primaryPhoneDisplay}
          </a>
        </div>
      </div>
    </>
  );
}
