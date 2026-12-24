import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROOF_METRICS } from "../data/farmData";
import { DrawUnderline } from "./Doodles";

gsap.registerPlugin(ScrollTrigger);

export function IntroStatement() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counters = gsap.utils.toArray<HTMLElement>(".metric-counter");
      counters.forEach((el) => {
        const target = parseFloat(el.dataset.target || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => {
            el.textContent = obj.val.toFixed(decimals);
          },
        });
      });

      gsap.fromTo(
        ".stat-card-bounce",
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "back.out(1.45)",
          scrollTrigger: { trigger: ".stat-grid", start: "top 85%", once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const rotations = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

  return (
    <section ref={sectionRef} className="bg-[#f8eee8] py-20 sm:py-28 text-[#17120f]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="mx-auto max-w-[960px] text-center">
          <span className="inline-block font-mono-meta text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff5400] mb-4">
            A healthy obsession for the details
          </span>
          <h2 className="font-display text-[clamp(2rem,4.9vw,4.1rem)] font-extrabold leading-[1.06] tracking-[-0.035em]">
            We don&apos;t just ship fish. We raise{" "}
            <span className="relative inline-block">
              <span className="font-serif-editorial italic font-normal text-[#ff5400]">
                thriving colonies
              </span>
              <DrawUnderline className="absolute -bottom-2 left-0 w-full h-5" />
            </span>{" "}
            ready to light up your tank from day one.
          </h2>
        </div>

        <div className="stat-grid mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_METRICS.map((metric, idx) => (
            <div
              key={metric.id}
              className={`stat-card-bounce sticker-pill rounded-[26px] border-2 border-[#17120f] bg-[#fffaf6] p-7 shadow-[5px_5px_0_#17120f] ${rotations[idx]}`}
            >
              <div className="font-display text-[clamp(2.5rem,4vw,3.6rem)] font-extrabold leading-none tracking-[-0.04em] text-[#17120f]">
                <span className="metric-counter" data-target={metric.value} data-decimals={metric.decimals ?? 0}>
                  0
                </span>
                <span className="text-[#ff5400]">{metric.suffix}</span>
              </div>
              <div className="mt-5 font-display text-[15px] font-bold">{metric.label}</div>
              <div className="mt-1 font-mono-meta text-[11px] text-[#7f6f65]">{metric.sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
