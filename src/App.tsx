import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type FishItem, type YouTubeGuide } from "./data/farmData";
import { Preloader } from "./components/Preloader";
import { AquariumBackground } from "./components/AquariumBackground";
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

  // Lenis inertial smooth scroll, driven by the GSAP ticker
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      wheelMultiplier: 0.95,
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

  // GPU scaleX scroll progress hairline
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

  const handleCloseFish = useCallback(() => setSelectedFish(null), []);
  const handleCloseGuide = useCallback(() => setActiveGuide(null), []);

  const bagIds = bag.map((e) => e.fish.id);
  const bagCount = bag.reduce((sum, e) => sum + e.qty, 0);

  return (
    <div className="relative min-h-screen bg-abyss text-foam selection:bg-aqua selection:text-abyss">
      <AquariumBackground />
      <div className="grain-overlay" aria-hidden="true" />

      {/* Scroll progress hairline */}
      <div
        ref={progressBarRef}
        className="fixed top-0 left-0 z-[70] h-[2px] w-full origin-left bg-gradient-to-r from-aqua via-aqua-bright to-coral will-change-transform"
        style={{ transform: "scaleX(0)" }}
        aria-hidden="true"
      />

      <Preloader onComplete={handlePreloaderDone} />

      <Navbar bagCount={bagCount} onOpenBag={() => setBagOpen(true)} />

      <main className="relative z-[1]">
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

      <div className="relative z-[1]">
        <Footer />
      </div>

      <CareSheetModal
        fish={selectedFish}
        inBag={selectedFish ? bagIds.includes(selectedFish.id) : false}
        onToggleBag={handleToggleBag}
        onClose={handleCloseFish}
      />

      <EnquiryBagDrawer
        open={bagOpen}
        items={bag}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setBag([])}
      />

      <VideoModal guide={activeGuide} onClose={handleCloseGuide} />

      <CustomCursor />
      <ScrollProgressPill />

      {/* Enquiry toast */}
      <div
        className={`fixed bottom-6 left-1/2 z-[110] -translate-x-1/2 transition-all duration-500 ${
          toast ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <div className="glass flex items-center gap-3 rounded-full py-2.5 pl-5 pr-2.5 text-[13px] font-semibold text-foam shadow-glass">
          <span className="h-1.5 w-1.5 rounded-full bg-aqua shadow-aqua" />
          <span>{toast}</span>
          {bag.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setToast(null);
                setBagOpen(true);
              }}
              className="cursor-pointer rounded-full bg-aqua px-3 py-1 text-[11.5px] font-bold text-abyss transition-colors hover:bg-aqua-bright"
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
