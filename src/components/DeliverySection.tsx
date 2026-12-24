import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { BRAND_INFO, DELIVERY_STEPS } from "../data/farmData";

export function DeliverySection() {
  const cardStyles = [
    "bg-[#fffaf6] text-[#17120f] -rotate-1",
    "bg-[#ff5400] text-[#fffaf6] rotate-1",
    "bg-[#17120f] text-[#f8eee8] -rotate-1",
  ];

  return (
    <section id="dispatch" className="bg-[#f8eee8] py-24 sm:py-32 text-[#17120f]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-[#ffdfd0] px-4 py-1 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff5400] -rotate-2">
              How it ships
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.7rem)] font-extrabold leading-[0.96] tracking-[-0.04em]">
              Oxygen-packed for{" "}
              <span className="font-serif-editorial italic font-normal text-[#ff5400]">safe arrival.</span>
            </h2>

            <div className="mt-8 relative">
              <div className="absolute -inset-2.5 rounded-[30px] bg-[#17120f] -rotate-2" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[26px] border-[3px] border-[#17120f] aspect-[4/3] bg-[#fffaf6] rotate-1">
                <img
                  src="/images/generated/editorial-oxygen-craft.jpg"
                  alt="Crystal-clear oxygen-filled live ornamental fish transport bags"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-7 flex items-start gap-3 rounded-[18px] bg-[#fffaf6] p-4 border-2 border-[#17120f]/12">
              <ShieldCheck className="h-4 w-4 text-[#ff5400] shrink-0 mt-0.5" />
              <p className="text-[12.5px] leading-[1.55] text-[#4e423b]">{BRAND_INFO.shippingNote}</p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            {DELIVERY_STEPS.map((step, idx) => (
              <div
                key={step.stepNumber}
                className={`sticker-pill rounded-[26px] border-2 border-[#17120f] p-7 sm:p-8 shadow-[5px_5px_0_#17120f] ${cardStyles[idx]}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-meta text-[11px] font-semibold uppercase tracking-[0.16em] opacity-75">
                    {step.tag}
                  </span>
                  <span className="font-display text-3xl font-extrabold leading-none">{step.stepNumber}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl sm:text-[27px] font-extrabold tracking-[-0.03em]">{step.title}</h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] opacity-85 max-w-[560px]">{step.description}</p>
              </div>
            ))}

            <div className="pt-3 flex flex-wrap items-center justify-between gap-4">
              <span className="font-display text-lg font-extrabold">Questions about shipping to your city?</span>
              <a
                href={BRAND_INFO.defaultWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-bounce pill-orange-bg inline-flex items-center gap-2 rounded-full bg-[#ff5400] px-6 py-3.5 text-[13.5px] font-bold text-[#fffaf6] border-2 border-[#17120f]"
              >
                Check PIN Code on WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
