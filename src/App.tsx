import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type FishItem, type YouTubeGuide } from "./data/farmData";
import { Preloader } from "./components/Preloader";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { MarqueeStrip } from "./components/MarqueeStrip";
import { IntroStatement } from "./components/IntroStatement";
import { ObsidianShowcase } from "./components/ObsidianShowcase";
import { SpeciesCollection } from "./components/SpeciesCollection";
import { ServicesSection } from "./components/ServicesSection";
import { OriginStorySection } from "./components/OriginStorySection";
import { DeliverySection } from "./components/DeliverySection";
import { GuidesSection } from "./components/GuidesSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";
import { CustomCursor } from "./components/CustomCursor";
import { ScrollProgressPill } from "./components/ScrollProgressPill";
import {
  CareSheetModal,
  EnquiryBagDrawer,
  VideoModal,
  type BagEntry,
} from "./components/DrawersAndModals";

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [ready, setReady] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [selectedFish, setSelectedFish] = useState<FishItem | null>(null);
  const [activeGuide, setActiveGuide] = useState<YouTubeGuide | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState<BagEntry[]>(() => {
    try {
      const saved = window.localStorage.getItem("midhula-enquiry-bag");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [toast, setToast] = useState<string | null>(null);
  const handlePreloaderDone = useCallback(() => setReady(true), []);

  useEffect(() => {
    try {
      window.localStorage.setItem("midhula-enquiry-bag", JSON.stringify(bag));
    } catch {
      // ignore storage errors
    }
  }, [bag]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Tuned ultra-smooth Lenis synced with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 0.95,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // ZERO-re-render GPU transform scroll hairline
  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar) return;

    let ticking = false;
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleToggleBag = useCallback((fish: FishItem) => {
    setBag((prev) => {
      const exists = prev.find((e) => e.fish.id === fish.id);
      if (exists) {
        setToast(`Removed ${fish.name}`);
        return prev.filter((e) => e.fish.id !== fish.id);
      }
      setToast(`Added ${fish.name} to Enquiry List`);
      return [...prev, { fish, qty: 1 }];
    });
  }, []);

  const handleUpdateQty = useCallback((fishId: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((e) => (e.fish.id === fishId ? { ...e, qty: e.qty + delta } : e))
        .filter((e) => e.qty > 0)
    );
  }, []);

  const handleRemove = useCallback((fishId: string) => {
    setBag((prev) => prev.filter((e) => e.fish.id !== fishId));
  }, []);

  const bagIds = bag.map((e) => e.fish.id);
  const bagCount = bag.reduce((sum, e) => sum + e.qty, 0);

  return (
    <div className="relative min-h-screen bg-[#f8eee8] text-[#17120f]">
      {/* GPU-only scaleX scroll progress hairline */}
      <div
        ref={progressBarRef}
        className="fixed top-0 left-0 z-[70] h-[3px] w-full origin-left bg-[#0e8c88] will-change-transform"
        style={{ transform: "scaleX(0)" }}
        aria-hidden="true"
      />

      <Preloader onComplete={handlePreloaderDone} />

      <Navbar bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

      <main>
        <HeroSection ready={ready} onSelectFish={setSelectedFish} />
        <MarqueeStrip />
        <IntroStatement />
        <ObsidianShowcase onSelectFish={setSelectedFish} />
        <SpeciesCollection
          bagIds={bagIds}
          onToggleBag={handleToggleBag}
          onSelectFish={setSelectedFish}
        />
        <ServicesSection />
        <OriginStorySection />
        <DeliverySection />
        <GuidesSection onPlayGuide={setActiveGuide} />
        <TestimonialsSection />
        <FaqSection />
      </main>

      <Footer />

      <CareSheetModal
        fish={selectedFish}
        inBag={selectedFish ? bagIds.includes(selectedFish.id) : false}
        onToggleBag={handleToggleBag}
        onClose={() => setSelectedFish(null)}
      />

      <EnquiryBagDrawer
        open={bagOpen}
        items={bag}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setBag([])}
      />

      <VideoModal guide={activeGuide} onClose={() => setActiveGuide(null)} />

      <CustomCursor />
      <ScrollProgressPill />

      {/* Tactile Enquiry Toast */}
      <div
        className={`fixed bottom-6 left-1/2 z-[110] -translate-x-1/2 transition-all duration-300 ${
          toast
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-3 rounded-full border-2 border-[#17120f] bg-[#17120f] px-5 py-2.5 text-[12.5px] font-bold text-[#f8eee8] shadow-[4px_4px_0_#0e8c88]">
          <span>{toast}</span>
          {bag.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setToast(null);
                setBagOpen(true);
              }}
              className="rounded-full bg-[#0e8c88] px-2.5 py-0.5 text-[11px] font-bold text-[#fffaf6] cursor-pointer hover:bg-[#fffaf6] hover:text-[#17120f] transition-colors"
            >
              View ({bagCount})
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
