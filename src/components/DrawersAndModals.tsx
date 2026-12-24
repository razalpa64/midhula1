import { useEffect } from "react";
import { ArrowUpRight, Minus, Plus, Trash2, X } from "lucide-react";
import {
  buildFishEnquiryMessage,
  buildWhatsAppUrl,
  type FishItem,
  type YouTubeGuide,
} from "../data/farmData";

interface CareSheetModalProps {
  fish: FishItem | null;
  inBag: boolean;
  onToggleBag: (fish: FishItem) => void;
  onClose: () => void;
}

export function CareSheetModal({ fish, inBag, onToggleBag, onClose }: CareSheetModalProps) {
  useEffect(() => {
    if (!fish) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fish, onClose]);

  if (!fish) return null;

  const specs = [
    { label: "Tank size", value: fish.careSheet.tankSize },
    { label: "Temperature", value: fish.careSheet.temperature },
    { label: "Water & pH", value: fish.careSheet.phHardness },
    { label: "Temperament", value: fish.careSheet.temperament },
    { label: "Diet", value: fish.careSheet.diet },
  ];

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-abyss/70 p-4 backdrop-blur-xl sm:p-6 animate-[fadeIn_0.4s_ease]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${fish.name} care sheet`}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[90vh] w-full max-w-[940px] grid-cols-1 overflow-y-auto rounded-[2rem] border border-white/12 bg-tide shadow-glass md:grid-cols-12 animate-[modalIn_0.6s_cubic-bezier(0.22,1,0.36,1)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close care sheet"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full glass text-foam cursor-pointer hover:text-aqua"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative min-h-[260px] md:col-span-5">
          <img src={fish.obsidianImageSrc} alt={fish.imageAlt} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-tide via-transparent to-transparent md:bg-gradient-to-r" />
          <span className="absolute bottom-5 left-5 rounded-full bg-aqua px-3 py-1 font-mono-meta text-[10px] font-bold uppercase tracking-[0.14em] text-abyss">
            {fish.index} · {fish.category}
          </span>
        </div>

        <div className="p-7 sm:p-10 md:col-span-7">
          <h3 className="font-display text-3xl font-extrabold tracking-[-0.04em] text-foam sm:text-4xl">{fish.name}</h3>
          <p className="mt-1 font-serif-editorial text-lg italic text-mist-soft">{fish.scientificName}</p>
          <p className="mt-5 text-[15px] leading-relaxed text-mist">{fish.shortDescription}</p>

          <dl className="mt-7 divide-y divide-white/10 rounded-2xl border border-white/10">
            {specs.map((s) => (
              <div key={s.label} className="grid grid-cols-[120px_1fr] gap-4 px-5 py-3.5">
                <dt className="font-mono-meta text-[10.5px] uppercase tracking-[0.12em] text-aqua">{s.label}</dt>
                <dd className="text-[14px] text-foam">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 rounded-2xl bg-aqua/10 p-5 text-[14px] leading-relaxed text-foam">
            <span className="font-mono-meta text-[10.5px] uppercase tracking-[0.12em] text-aqua">Pro tip · </span>
            {fish.careSheet.tip}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onToggleBag(fish)}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-colors cursor-pointer ${
                inBag ? "bg-foam text-abyss" : "bg-aqua text-abyss hover:bg-aqua-bright"
              }`}
            >
              {inBag ? "Remove from list" : "Add to enquiry list"}
            </button>
            <a
              href={buildWhatsAppUrl(buildFishEnquiryMessage(fish.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-foam/20 px-6 py-3.5 text-sm font-bold text-foam hover:border-aqua hover:text-aqua"
            >
              WhatsApp enquiry <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export interface BagEntry {
  fish: FishItem;
  qty: number;
}

interface EnquiryBagDrawerProps {
  open: boolean;
  items: BagEntry[];
  onClose: () => void;
  onUpdateQty: (fishId: string, delta: number) => void;
  onRemove: (fishId: string) => void;
  onClear: () => void;
}

export function EnquiryBagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: EnquiryBagDrawerProps) {
  const total = items.reduce((s, e) => s + e.qty, 0);
  const lines = items.map((e) => `• ${e.fish.name}${e.qty > 1 ? ` × ${e.qty}` : ""}`).join("\n");
  const message = items.length
    ? `Hello Midhula Farm Hut, I would like to enquire about the following:\n${lines}\n\nPlease share current availability, price and delivery details.`
    : "";

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-[85] bg-abyss/60 backdrop-blur-sm transition-opacity duration-500 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        aria-label="Enquiry list"
        data-lenis-prevent
        className={`fixed right-0 top-0 z-[86] flex h-full w-full max-w-[440px] flex-col border-l border-white/10 bg-tide/95 backdrop-blur-2xl shadow-glass transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-7 py-6">
          <div>
            <div className="font-mono-meta text-[10.5px] uppercase tracking-[0.16em] text-aqua">Enquiry list</div>
            <div className="font-display text-2xl font-extrabold tracking-[-0.03em] text-foam">
              {total} {total === 1 ? "item" : "items"}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close list"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-foam cursor-pointer hover:border-aqua hover:text-aqua"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-7 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-5 h-16 w-16 rounded-full border border-aqua/30 bg-aqua/10 animate-[floaty_5s_ease-in-out_infinite]" />
              <p className="font-display text-xl font-bold text-foam">Your list is empty</p>
              <p className="mt-2 max-w-[260px] text-sm text-mist">Add varieties from the index and we’ll prepare one WhatsApp enquiry.</p>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {items.map((e) => (
                <li key={e.fish.id} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                  <img src={e.fish.imageSrc} alt="" className="h-20 w-20 shrink-0 rounded-xl object-cover" />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="truncate font-display text-[15px] font-bold text-foam">{e.fish.name}</div>
                        <div className="font-mono-meta text-[10.5px] text-mist-soft">{e.fish.category}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(e.fish.id)}
                        aria-label={`Remove ${e.fish.name}`}
                        className="text-mist-soft hover:text-coral cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(e.fish.id, -1)}
                        aria-label="Decrease quantity"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-foam cursor-pointer hover:border-aqua"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center font-mono-meta text-sm text-foam">{e.qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(e.fish.id, 1)}
                        aria-label="Increase quantity"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-foam cursor-pointer hover:border-aqua"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-white/10 px-7 py-6">
            <div className="flex flex-col gap-3">
              <a
                href={buildWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-aqua px-6 py-4 text-sm font-bold text-abyss shadow-aqua transition-transform hover:-translate-y-0.5"
              >
                Send list on WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onClear}
                className="text-[12.5px] font-semibold text-mist-soft hover:text-coral cursor-pointer"
              >
                Clear list
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

interface VideoModalProps {
  guide: YouTubeGuide | null;
  onClose: () => void;
}

export function VideoModal({ guide, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!guide) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [guide, onClose]);

  if (!guide) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-abyss/80 p-4 backdrop-blur-xl animate-[fadeIn_0.4s_ease]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={guide.title}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[960px] overflow-hidden rounded-[1.75rem] border border-white/12 bg-tide shadow-glass animate-[modalIn_0.6s_cubic-bezier(0.22,1,0.36,1)]"
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4">
          <div className="min-w-0">
            <div className="font-mono-meta text-[10.5px] uppercase tracking-[0.16em] text-aqua">{guide.topic}</div>
            <div className="truncate font-display text-lg font-bold text-foam">{guide.title}</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-foam cursor-pointer hover:border-aqua hover:text-aqua"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="aspect-video w-full bg-abyss">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${guide.videoId}?autoplay=1&rel=0`}
            title={guide.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
