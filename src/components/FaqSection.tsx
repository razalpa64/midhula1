import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { BRAND_INFO } from "../data/farmData";
import { DrawUnderline } from "./Doodles";

type FaqCategory = "All" | "Orders" | "Shipping" | "Fish Care";

interface FaqItem {
  category: Exclude<FaqCategory, "All">;
  q: string;
  a: string;
}

const FAQ_CATEGORIES: FaqCategory[] = ["All", "Orders", "Shipping", "Fish Care"];

const FAQ_ITEMS: FaqItem[] = [
  {
    category: "Orders",
    q: "How do I order ornamental fish or live Moina culture?",
    a: "Pick your favourite varieties here, tap “Add to Enquiry” (or click the WhatsApp icon on any card), and send us your pre-filled list on +91 81291 20437. We confirm live batch availability, real-time photos, and exact pricing directly.",
  },
  {
    category: "Shipping",
    q: "Do you deliver outside Kerala (All-India)?",
    a: "Yes! We ship across Kerala and to serviceable pin codes across India using pure medical-grade oxygen inside insulated boxes. Share your city or PIN code on WhatsApp to confirm dispatch days, courier fees, and transit times.",
  },
  {
    category: "Shipping",
    q: "What about live arrival / DOA handling?",
    a: "Every order is packed carefully and checked before dispatch. Live-arrival / DOA handling terms are clearly confirmed with you on WhatsApp prior to shipping — zero hidden surprises.",
  },
  {
    category: "Fish Care",
    q: "Are your fish beginner-friendly for home aquariums?",
    a: "Absolutely. Fancy Guppies, Red Platies, Swordtails, and Green Zebra Danios are hardy, vibrant, and ideal for beginners. Open any fish card for its full Care Sheet, or watch our 729 Malayalam guides on YouTube.",
  },
  {
    category: "Orders",
    q: "Can I visit Midhula Farm Hut in Thrissur?",
    a: "We’re located in Nooluvally, Mupliyam–Chembuchira Road, Chembuchira, Thrissur – 680684, Kerala. Send a quick WhatsApp message before visiting so we can welcome you and show you the active breeding ponds.",
  },
  {
    category: "Fish Care",
    q: "What feeds do you recommend for fry growth & colour?",
    a: "Our core combo is live Moina culture (paired with our papaya-leaf tutorial) plus Peqon Artemia hatching capsules for newborn fry, followed by Artemia & Spirulina flakes for vibrant daily colour.",
  },
];

export function FaqSection() {
  const [category, setCategory] = useState<FaqCategory>("All");
  const [openQuestion, setOpenQuestion] = useState<string | null>(FAQ_ITEMS[0].q);

  const visible =
    category === "All"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === category);

  return (
    <section
      id="faq"
      className="bg-[#f0e2d7] py-24 sm:py-32 text-[#17120f] border-t-2 border-[#17120f]/10"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Sticky Left Heading + Quick Help Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="inline-block rounded-full bg-[#fffaf6] border-2 border-[#17120f] px-4 py-1 font-mono-meta text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff5400] -rotate-1">
              Got questions?
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.3rem,5vw,4.1rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
              Things you{" "}
              <span className="relative inline-block">
                <span className="font-serif-editorial italic font-normal text-[#ff5400]">
                  might ask
                </span>
                <DrawUnderline className="absolute -bottom-2 left-0 w-full h-4" />
              </span>
            </h2>
            <p className="mt-5 max-w-[400px] text-[15px] leading-[1.6] text-[#4e423b]">
              Filter by topic to jump straight to ordering, live fish courier
              craft, or daily care tips.
            </p>

            {/* Category Filter Pills */}
            <div className="mt-7 flex flex-wrap gap-2">
              {FAQ_CATEGORIES.map((cat) => {
                const active = cat === category;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat);
                      const first =
                        cat === "All"
                          ? FAQ_ITEMS[0]
                          : FAQ_ITEMS.find((i) => i.category === cat);
                      setOpenQuestion(first ? first.q : null);
                    }}
                    className={`rounded-full px-4 py-2 text-[12px] font-bold border-2 transition-all cursor-pointer ${
                      active
                        ? "bg-[#17120f] border-[#17120f] text-[#f8eee8] shadow-[3px_3px_0_#ff5400]"
                        : "bg-[#fffaf6] border-[#17120f]/20 text-[#17120f] hover:border-[#17120f]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Direct WhatsApp Helper Card */}
            <div className="mt-8 rounded-[24px] border-2 border-[#17120f] bg-[#fffaf6] p-6 shadow-[5px_5px_0_#17120f]">
              <div className="font-display text-[17px] font-extrabold">
                Still curious about something?
              </div>
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#4e423b]">
                Message us directly — we reply fast with real stock updates and
                honest care advice.
              </p>
              <a
                href={BRAND_INFO.defaultWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#ff5400] border-2 border-[#17120f] px-5 py-2.5 text-[12.5px] font-bold text-[#fffaf6] hover:bg-[#17120f] transition-colors"
              >
                Ask on WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Expandable Accordion List */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            {visible.map((item) => {
              const isOpen = openQuestion === item.q;
              return (
                <div
                  key={item.q}
                  className={`rounded-[22px] border-2 border-[#17120f] transition-all duration-300 ${
                    isOpen
                      ? "bg-[#fffaf6] shadow-[5px_5px_0_#ff5400]"
                      : "bg-[#f8eee8] hover:bg-[#fffaf6] shadow-[3px_3px_0_#17120f]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenQuestion(isOpen ? null : item.q)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 sm:px-7 sm:py-6 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <div className="pr-2">
                      <span className="font-mono-meta text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff5400]">
                        {item.category}
                      </span>
                      <div className="mt-1 font-display text-[17px] sm:text-[20px] font-bold tracking-[-0.02em] text-[#17120f]">
                        {item.q}
                      </div>
                    </div>
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#17120f] transition-all duration-300 ${
                        isOpen
                          ? "bg-[#ff5400] text-[#fffaf6] rotate-45"
                          : "bg-[#fffaf6] text-[#17120f]"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div className="faq-body" data-open={isOpen}>
                    <div>
                      <p className="px-6 pb-6 sm:px-7 text-[15px] leading-[1.65] text-[#4e423b] max-w-[760px]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
