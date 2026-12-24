import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { BRAND_INFO } from "../data/farmData";
import { Reveal, SplitReveal } from "../lib/anim";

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
  const visible = category === "All" ? FAQ_ITEMS : FAQ_ITEMS.filter((i) => i.category === category);

  return (
    <section id="faq" className="relative py-32 sm:py-44">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <Reveal>
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.25em] text-aqua">08 — FAQ</span>
          </Reveal>
          <SplitReveal
            as="h2"
            text="Questions, answered."
            className="mt-5 font-display text-[clamp(2.4rem,5.6vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-foam"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-mist">
              Can’t find it? Message the farm directly — usually within the hour.
            </p>
            <a
              href={BRAND_INFO.defaultWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-3.5 text-sm font-bold text-abyss shadow-aqua transition-transform hover:-translate-y-0.5"
            >
              Ask on WhatsApp <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <div className="mb-8 flex flex-wrap gap-2">
            {FAQ_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-all cursor-pointer ${
                  category === c
                    ? "bg-foam text-abyss"
                    : "border border-white/15 text-mist hover:border-aqua/50 hover:text-foam"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {visible.map((item) => {
              const open = openQuestion === item.q;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenQuestion(open ? null : item.q)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer group"
                  >
                    <span className={`font-display text-lg font-bold tracking-[-0.02em] transition-colors sm:text-xl ${open ? "text-aqua" : "text-foam group-hover:text-aqua"}`}>
                      {item.q}
                    </span>
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                        open ? "rotate-45 border-aqua bg-aqua text-abyss" : "border-white/20 text-foam"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <div className="faq-body" data-open={open}>
                    <div>
                      <p className="pb-7 pr-12 text-[15px] leading-relaxed text-mist">{item.a}</p>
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
