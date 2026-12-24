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

export function CareSheetModal({
  fish,
  inBag,
  onToggleBag,
  onClose,
}: CareSheetModalProps) {
  if (!fish) return null;

  const specs = [
    { label: "Tank Size", value: fish.careSheet.tankSize },
    { label: "Temperature", value: fish.careSheet.temperature },
    { label: "Water & pH", value: fish.careSheet.phHardness },
    { label: "Temperament", value: fish.careSheet.temperament },
    { label: "Recommended Diet", value: fish.careSheet.diet },
  ];

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#17120f]/70 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-[920px] overflow-y-auto rounded-[28px] bg-[#f8eee8] text-[#17120f] shadow-[8px_8px_0_#0e8c88] border-[3px] border-[#17120f] grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#fffaf6] text-[#17120f] border-2 border-[#17120f] hover:bg-[#17120f] hover:text-[#f8eee8] transition-colors cursor-pointer"
          aria-label="Close care sheet"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="md:col-span-5 relative min-h-[260px] bg-[#17120f]">
          <img
            src={fish.obsidianImageSrc}
            alt={fish.imageAlt}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-4 left-4 right-4">
            <span className="inline-block rounded-full bg-[#0e8c88] border border-[#17120f] px-3 py-1 font-mono-meta text-[10px] font-bold uppercase tracking-[0.14em] text-[#fffaf6]">
              {fish.index} · {fish.category}
            </span>
          </div>
        </div>

        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col">
          <div className="font-mono-meta text-[11px] italic text-[#7f6f65]">
            {fish.scientificName}
          </div>
          <h3 className="mt-1 font-display text-3xl font-extrabold tracking-[-0.03em]">
            {fish.name}
          </h3>
          <p className="mt-3 text-[14.5px] leading-[1.6] text-[#4e423b]">
            {fish.shortDescription}
          </p>

          <dl className="mt-6 divide-y-2 divide-[#17120f]/10 border-y-2 border-[#17120f]/10">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="flex flex-col sm:flex-row sm:justify-between gap-1 py-3 text-[13px]"
              >
                <dt className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#7f6f65]">
                  {spec.label}
                </dt>
                <dd className="font-semibold text-[#17120f] sm:text-right max-w-[280px]">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 rounded-[16px] bg-[#fffaf6] border-2 border-[#17120f]/14 p-3.5 text-[12.5px] leading-[1.55] text-[#4e423b]">
            <strong className="text-[#0e8c88]">Farm tip:</strong>{" "}
            {fish.careSheet.tip}
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => onToggleBag(fish)}
              className={`inline-flex flex-1 items-center justify-center rounded-full px-5 py-3 text-[13px] font-bold transition-all cursor-pointer border-2 border-[#17120f] ${
                inBag
                  ? "bg-[#17120f] text-[#f8eee8] hover:bg-[#312822]"
                  : "bg-[#fffaf6] text-[#17120f] hover:bg-[#17120f] hover:text-[#f8eee8]"
              }`}
            >
              {inBag ? "Added to Enquiry List ✓" : "+ Add to Enquiry List"}
            </button>
            <a
              href={buildWhatsAppUrl(buildFishEnquiryMessage(fish.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0e8c88] border-2 border-[#17120f] px-5 py-3 text-[13px] font-bold text-[#fffaf6] hover:bg-[#17120f] transition-colors"
            >
              WhatsApp Enquiry
              <ArrowUpRight className="h-4 w-4" />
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
  const combinedMessage =
    items.length > 0
      ? `Hello Midhula Farm Hut, I would like to enquire about:\n${items
          .map((e) => `• ${e.fish.name} × ${e.qty}`)
          .join("\n")}\n\nPlease share current availability, pricing, and delivery details.`
      : "";

  return (
    <div
      className={`fixed inset-0 z-[95] transition-opacity duration-300 ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        className="absolute inset-0 bg-[#17120f]/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <aside
        className={`absolute top-0 right-0 bottom-0 flex w-full max-w-[440px] flex-col bg-[#f8eee8] text-[#17120f] border-l-[3px] border-[#17120f] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        data-lenis-prevent
      >
        <div className="flex items-center justify-between px-6 py-5 border-b-2 border-[#17120f]/12">
          <div>
            <h3 className="font-display text-xl font-extrabold">Enquiry List</h3>
            <p className="font-mono-meta text-[11px] text-[#7f6f65]">
              {items.length} {items.length === 1 ? "variety" : "varieties"} selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#17120f] bg-[#fffaf6] hover:bg-[#17120f] hover:text-[#f8eee8] transition-colors cursor-pointer"
            aria-label="Close enquiry bag"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center px-6">
              <p className="font-serif-editorial italic text-3xl text-[#17120f]/80">
                Your enquiry list is empty.
              </p>
              <p className="mt-3 text-[13.5px] text-[#7f6f65]">
                Add varieties from the collection to send one neat combined
                message on WhatsApp.
              </p>
            </div>
          ) : (
            <div className="divide-y-2 divide-[#17120f]/10">
              {items.map(({ fish, qty }) => (
                <div key={fish.id} className="flex items-center gap-4 py-4">
                  <img
                    src={fish.imageSrc}
                    alt={fish.name}
                    className="h-16 w-20 rounded-[12px] object-cover border-2 border-[#17120f] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-[15px] font-extrabold truncate">
                      {fish.name}
                    </div>
                    <div className="font-mono-meta text-[10px] text-[#7f6f65]">
                      {fish.category}
                    </div>
                    <div className="mt-2 inline-flex items-center gap-2 rounded-full border-2 border-[#17120f] bg-[#fffaf6] px-2 py-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(fish.id, -1)}
                        className="p-1 cursor-pointer hover:text-[#0e8c88]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="font-mono-meta text-[11px] font-bold min-w-4 text-center">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(fish.id, 1)}
                        className="p-1 cursor-pointer hover:text-[#0e8c88]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(fish.id)}
                    className="p-2 text-[#7f6f65] hover:text-[#0e8c88] cursor-pointer"
                    aria-label={`Remove ${fish.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t-2 border-[#17120f]/12 p-6 flex flex-col gap-2.5 bg-[#fffaf6]">
            <a
              href={buildWhatsAppUrl(combinedMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#0e8c88] border-2 border-[#17120f] py-4 text-[13.5px] font-bold text-[#fffaf6] hover:bg-[#17120f] transition-colors shadow-[4px_4px_0_#17120f]"
            >
              Send Combined Enquiry on WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onClear}
              className="text-[12px] font-bold text-[#7f6f65] hover:text-[#17120f] py-1 cursor-pointer"
            >
              Clear list
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

interface VideoModalProps {
  guide: YouTubeGuide | null;
  onClose: () => void;
}

export function VideoModal({ guide, onClose }: VideoModalProps) {
  if (!guide) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-[#17120f]/80 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[960px] overflow-hidden rounded-[24px] bg-[#17120f] border-[3px] border-[#f8eee8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#f8eee8]/15 text-[#f8eee8]">
          <div className="min-w-0 pr-4">
            <span className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[#0e8c88]">
              {guide.topic} · {guide.viewsLabel}
            </span>
            <h3 className="font-display text-base sm:text-lg font-bold truncate">
              {guide.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#f8eee8]/25 hover:bg-[#0e8c88] hover:border-[#0e8c88] transition-colors cursor-pointer"
            aria-label="Close video"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="aspect-video w-full bg-black">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${guide.videoId}?autoplay=1&rel=0`}
            title={guide.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
