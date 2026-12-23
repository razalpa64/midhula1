export type FishCategory =
  | "All"
  | "Guppies"
  | "Platies"
  | "Cichlids"
  | "Swordtails"
  | "Shrimp"
  | "Live Food & Feeds"
  | "Bettas & Zebras";

export interface CareSheet {
  tankSize: string;
  temperature: string;
  phHardness: string;
  temperament: string;
  diet: string;
  tip: string;
}

export interface FishItem {
  id: string;
  index: string;
  name: string;
  scientificName: string;
  category: Exclude<FishCategory, "All">;
  shortDescription: string;
  careNote: string;
  availabilityLabel: string;
  imageSrc: string;
  hoverImageSrc: string;
  obsidianImageSrc: string;
  imageAlt: string;
  featured?: boolean;
  careSheet: CareSheet;
}

export interface HeroSlide {
  id: string;
  index: string;
  label: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  tone: "linen" | "obsidian";
}

export interface ProofMetric {
  id: string;
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  sublabel: string;
}

export interface DeliveryStep {
  stepNumber: string;
  title: string;
  description: string;
  tag: string;
}

export interface YouTubeGuide {
  id: string;
  videoId: string;
  topic: string;
  title: string;
  tags: string[];
  viewsLabel: string;
  url: string;
  summary: string;
  thumbnail: string;
}

export interface SocialPostItem {
  id: string;
  platform: "YouTube" | "YouTube Community" | "YouTube Shorts" | "Facebook";
  title: string;
  excerpt: string;
  url: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  videoId?: string;
}

export const WHATSAPP_NUMBER = "918129120437";

export function buildFishEnquiryMessage(fishName: string, qty = 1): string {
  const qtySuffix = qty > 1 ? ` × ${qty}` : "";
  return `Hello Midhula Farm Hut, I am interested in ${fishName}${qtySuffix}. Could you please share current availability, price and delivery details?`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const BRAND_INFO = {
  name: "Midhula Farm Hut",
  shortName: "Midhula",
  tagline: "Ornamental Fish Farm & Live Feeds · Thrissur, Kerala",
  founderHandle: "@t_a_l_l___b_u_d_d_y",
  founderInstagramUrl: "https://www.instagram.com/t_a_l_l___b_u_d_d_y/",
  storyQuote:
    "While others saw just fish, I saw my future. What started as a passion has now grown into my home, my dream, and my identity. Named with love in honour of my sister, Midhula, today that dream proudly stands as Midhula Farm Hut.",
  storyQuoteUrl:
    "https://www.youtube.com/post/Ugkxcpnm6u7WU8VyqiUPWY3wn8XP0TBix8P1",
  address:
    "Nooluvally, Mupliyam–Chembuchira Road, Chembuchira, Thrissur – 680684, Kerala, India",
  shortLocation: "Nooluvally, Chembuchira · Thrissur, Kerala",
  coordinates: "10.3917° N, 76.3324° E",
  primaryPhoneDisplay: "+91 81291 20437",
  primaryPhoneHref: "tel:+918129120437",
  secondaryPhoneDisplay: "+91 86064 28768",
  secondaryPhoneHref: "tel:+918606428768",
  email: "midhulafarmhut@gmail.com",
  emailHref: "mailto:midhulafarmhut@gmail.com",
  googleMapsUrl: "https://maps.app.goo.gl/p2U7QPN2D6KcnkoA9",
  googleBusinessUrl: "https://g.page/midhula-farm-hut",
  whatsappBaseUrl: `https://wa.me/${WHATSAPP_NUMBER}`,
  defaultWhatsappUrl: buildWhatsAppUrl(
    "Hello Midhula Farm Hut, I would like to enquire about current ornamental fish availability, prices and delivery details."
  ),
  social: {
    youtube: {
      url: "https://www.youtube.com/channel/UCUtYMR_G5RFADsxhUkESfoQ",
      handle: "@Midhula_Farm_Hut",
      subscribers: "91.6K",
      videos: "729",
    },
    youtubeShorts: {
      url: "https://www.youtube.com/@Midhula_Farm_Hut/shorts",
      secondaryChannelUrl:
        "https://www.youtube.com/@midhulafarmhutshorts4050",
    },
    instagram: {
      url: "https://www.instagram.com/midhula_farm_hut/",
      handle: "@midhula_farm_hut",
      followers: "28.7K+",
      posts: "1,591",
    },
    facebook: {
      url: "https://www.facebook.com/people/Midhula-Farm-Hut/100064083908669/",
      followers: "28K+",
    },
  },
  shippingNote:
    "Live ornamental fish are packed with oxygen for Kerala & All-India courier dispatch. Exact dispatch days, minimum order requirements, courier charges, and live-arrival / DOA handling terms are confirmed directly via WhatsApp (+91 81291 20437) prior to dispatch.",
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "halfmoon-betta",
    index: "01",
    label: "Halfmoon Betta",
    subtitle: "Vermilion & pearlescent show-fin centrepiece",
    imageSrc: "/images/generated/hero-linen-betta.jpg",
    imageAlt:
      "Halfmoon Betta fish with sweeping vermilion-orange and pearlescent alabaster fins",
    tone: "linen",
  },
  {
    id: "swordtail-platy",
    index: "02",
    label: "Swordtail & Platy",
    subtitle: "Iridescent vermilion livebearers over emerald Vallisneria",
    imageSrc: "/images/generated/hero-swordtail-obsidian.jpg",
    imageAlt:
      "Glowing vermilion-red Swordtail and Platy fish gliding beside a rim-lit emerald leaf in obsidian water",
    tone: "obsidian",
  },
  {
    id: "green-zebra",
    index: "03",
    label: "Green Zebra",
    subtitle: "Chartreuse-lime schoolers — 235K+ view breeding star",
    imageSrc: "/images/generated/hero-zebra-16x9.jpg",
    imageAlt:
      "School of glowing chartreuse-lime Green Zebra danios gliding across deep obsidian water",
    tone: "obsidian",
  },
  {
    id: "thrissur-farm",
    index: "04",
    label: "Nooluvally Ponds",
    subtitle: "Shade-netted Kerala breeding tanks at first light",
    imageSrc: "/images/generated/hero-studio-farm.jpg",
    imageAlt:
      "Shade-netted freshwater ornamental fish breeding ponds framed by Kerala coconut palms at dawn",
    tone: "obsidian",
  },
];

export const PROOF_METRICS: ProofMetric[] = [
  {
    id: "yt-subs",
    value: 91.6,
    suffix: "K",
    decimals: 1,
    label: "YouTube Subscribers",
    sublabel: "@Midhula_Farm_Hut community",
  },
  {
    id: "yt-videos",
    value: 729,
    suffix: "",
    label: "Farm Guides Published",
    sublabel: "Malayalam breeding & care library",
  },
  {
    id: "ig-followers",
    value: 28.7,
    suffix: "K+",
    decimals: 1,
    label: "Instagram Followers",
    sublabel: "Daily reels & batch drops",
  },
  {
    id: "top-guide",
    value: 235,
    suffix: "K+",
    label: "Top Tutorial Views",
    sublabel: "Green Zebra breeding guide",
  },
];

export const FISH_CATEGORIES: FishCategory[] = [
  "All",
  "Guppies",
  "Platies",
  "Cichlids",
  "Swordtails",
  "Shrimp",
  "Live Food & Feeds",
  "Bettas & Zebras",
];

export const FISH_COLLECTION: FishItem[] = [
  {
    id: "fancy-guppies",
    index: "01",
    name: "Fancy Guppies",
    scientificName: "Poecilia reticulata",
    category: "Guppies",
    shortDescription:
      "Multiple fancy guppy varieties and healthy fry raised in natural Thrissur outdoor and tank conditions.",
    careNote: "Peaceful community livebearer · Beginner friendly",
    availabilityLabel: "Confirm strains on WhatsApp",
    imageSrc: "/images/previews/guppies.jpg",
    hoverImageSrc: "/images/generated/alt-guppies.jpg",
    obsidianImageSrc: "/images/generated/alt-guppies.jpg",
    imageAlt: "Colourful fancy guppies swimming in planted freshwater",
    featured: true,
    careSheet: {
      tankSize: "20–40 L+ (5–10 gal)",
      temperature: "24–28 °C",
      phHardness: "pH 6.8–7.8 · Moderate",
      temperament: "Peaceful · Best in 1:2 male-to-female ratio",
      diet: "Live Moina, baby Artemia, Spirulina & fine flakes",
      tip: "Provide floating plants or moss so newborn fry can hide safely from adults.",
    },
  },
  {
    id: "betta-fish",
    index: "02",
    name: "Ornamental Betta Fish",
    scientificName: "Betta splendens",
    category: "Bettas & Zebras",
    shortDescription:
      "Showy, flowing-fin Betta varieties showcased across our farm updates — calm centrepiece fish for dedicated planted setups.",
    careNote: "Keep male Bettas solo · Gentle filtration preferred",
    availabilityLabel: "Confirm batch on WhatsApp",
    imageSrc: "/images/generated/hero-linen-betta.jpg",
    hoverImageSrc: "/images/generated/hero-betta-16x9.jpg",
    obsidianImageSrc: "/images/generated/hero-betta-16x9.jpg",
    imageAlt:
      "Ornamental Halfmoon Betta fish with sweeping ruby-crimson and cobalt fins",
    featured: true,
    careSheet: {
      tankSize: "15–25 L+ per male (covered tank)",
      temperature: "25–29 °C",
      phHardness: "pH 6.5–7.5 · Soft to neutral",
      temperament: "Keep males solo · Calm, low-flow water",
      diet: "Betta pellets, live Moina, Artemia & occasional bloodworms",
      tip: "Indian almond (badam) leaves tint water lightly and help soothe delicate fins.",
    },
  },
  {
    id: "polar-blue-cichlids",
    index: "03",
    name: "Polar Blue Parrot & Cichlids",
    scientificName: "Amatitlania nigrofasciata var.",
    category: "Cichlids",
    shortDescription:
      "Featured farm varieties including Polar Blue Parrot Cichlid, Green Terror, Red Jewel, and periodic baby combo batches.",
    careNote: "Semi-aggressive · Compatible tankmates advised",
    availabilityLabel: "Confirm batch on WhatsApp",
    imageSrc: "/images/previews/cichlids.jpg",
    hoverImageSrc: "/images/generated/hero-cichlids-16x9.jpg",
    obsidianImageSrc: "/images/generated/hero-cichlids-16x9.jpg",
    imageAlt: "Polar Blue Parrot cichlids hovering over volcanic stone",
    featured: true,
    careSheet: {
      tankSize: "75–120 L+ (20–30 gal)",
      temperature: "24–28 °C",
      phHardness: "pH 6.8–7.6 · Moderate",
      temperament: "Semi-aggressive · Territorial when breeding",
      diet: "Sinking pellets, Artemia, flakes & occasional live feed",
      tip: "Add smooth caves or volcanic rocks to give pairs secure resting territory.",
    },
  },
  {
    id: "green-zebra-fish",
    index: "04",
    name: "Green Zebra Danio",
    scientificName: "Danio rerio var.",
    category: "Bettas & Zebras",
    shortDescription:
      "Active, glowing Green Zebra danios — subject of Midhula Farm Hut's most-watched Malayalam breeding tutorial (235K+ views).",
    careNote: "Peaceful active schooler · Keep 5+ together",
    availabilityLabel: "Confirm batch on WhatsApp",
    imageSrc: "/images/previews/green-zebra.jpg",
    hoverImageSrc: "/images/generated/hero-zebra-16x9.jpg",
    obsidianImageSrc: "/images/generated/hero-zebra-16x9.jpg",
    imageAlt: "Schooling green zebra danios in planted aquarium",
    featured: true,
    careSheet: {
      tankSize: "40–60 L+ (horizontal swim room)",
      temperature: "20–27 °C",
      phHardness: "pH 6.5–7.5 · Soft to moderate",
      temperament: "Peaceful & energetic · Keep 5+ together",
      diet: "Micro-pellets, crushed flakes, live Moina & baby Artemia",
      tip: "Watch our Malayalam breeding guide below for egg-tray setup tips.",
    },
  },
  {
    id: "freshwater-shrimp-crayfish",
    index: "05",
    name: "Red Sakura Shrimp & Crayfish",
    scientificName: "Neocaridina davidi",
    category: "Shrimp",
    shortDescription:
      "Freshwater ornamental shrimps and crayfish batches suited for moss-rich planted tanks and hobby setups.",
    careNote: "Keep shrimps apart from larger predatory fish",
    availabilityLabel: "Confirm batch on WhatsApp",
    imageSrc: "/images/previews/shrimp.jpg",
    hoverImageSrc: "/images/generated/hero-shrimp-16x9.jpg",
    obsidianImageSrc: "/images/generated/hero-shrimp-16x9.jpg",
    imageAlt: "Crimson Red Sakura freshwater shrimp grazing on pearling moss",
    featured: true,
    careSheet: {
      tankSize: "20 L+ (Shrimp) · 40 L+ (Crayfish)",
      temperature: "22–27 °C",
      phHardness: "pH 6.5–7.6 · Stable parameters",
      temperament: "Peaceful (Shrimp) · Solo/species tank (Crayfish)",
      diet: "Biofilm, decaying moss, Spirulina & sinking wafers",
      tip: "Use a sponge pre-filter so tiny baby shrimp are never pulled into the intake.",
    },
  },
  {
    id: "swordtails",
    index: "06",
    name: "Swordtails",
    scientificName: "Xiphophorus hellerii",
    category: "Swordtails",
    shortDescription:
      "Graceful livebearers recognised by their vivid vermilion colouration and elongated lower tail sword fin.",
    careNote: "Active swimmer · Spacious planted tanks",
    availabilityLabel: "Confirm batch on WhatsApp",
    imageSrc: "/images/previews/swordtails.jpg",
    hoverImageSrc: "/images/generated/hero-swordtail-obsidian.jpg",
    obsidianImageSrc: "/images/generated/hero-swordtail-obsidian.jpg",
    imageAlt: "Vibrant orange-red swordtail fish beside aquatic plants",
    careSheet: {
      tankSize: "60–75 L+ (15–20 gal)",
      temperature: "22–28 °C",
      phHardness: "pH 7.0–8.0 · Moderate to hard",
      temperament: "Peaceful to active · Avoid overcrowding males",
      diet: "Quality flakes, Spirulina, Moina & micro-pellets",
      tip: "Always use a fitted tank lid — swordtails are confident jumpers.",
    },
  },
  {
    id: "red-platy-varieties",
    index: "07",
    name: "Red Platy & Varieties",
    scientificName: "Xiphophorus maculatus",
    category: "Platies",
    shortDescription:
      "Hardy, active platies including rich Red Platy batches suited for planted tanks and home aquariums.",
    careNote: "Peaceful community fish · Thrives in groups",
    availabilityLabel: "Confirm batch on WhatsApp",
    imageSrc: "/images/previews/platies.jpg",
    hoverImageSrc: "/images/generated/hero-swordtail-obsidian.jpg",
    obsidianImageSrc: "/images/generated/hero-swordtail-obsidian.jpg",
    imageAlt: "Vibrant red platies swimming near green aquatic foliage",
    careSheet: {
      tankSize: "40 L+ (10 gal)",
      temperature: "22–27 °C",
      phHardness: "pH 7.0–8.0 · Moderate to hard",
      temperament: "Peaceful · Ideal community tankmates",
      diet: "Omnivore · Spirulina flakes, blanched veggies & Moina",
      tip: "Platies graze lightly on soft algae and stay brightest in planted setups.",
    },
  },
  {
    id: "moina-live-culture",
    index: "08",
    name: "Moina Live Culture",
    scientificName: "Moina macrocopa",
    category: "Live Food & Feeds",
    shortDescription:
      "Nutrient-rich live Moina starter culture for raising guppy fry, bettas, and small ornamental fish — paired with our papaya-leaf guide.",
    careNote: "Natural high-protein live food for fry & adults",
    availabilityLabel: "Confirm culture batch",
    imageSrc: "/images/previews/live-food.jpg",
    hoverImageSrc: "/images/generated/alt-moina-live.jpg",
    obsidianImageSrc: "/images/generated/alt-moina-live.jpg",
    imageAlt: "Live Moina starter culture jars alongside papaya leaves",
    careSheet: {
      tankSize: "Wide bucket / tub (10–25 L)",
      temperature: "24–30 °C (Thrissur ambient ideal)",
      phHardness: "Dechlorinated aged water · Soft–moderate",
      temperament: "Live starter culture · Non-parasitic",
      diet: "Green water, yeast suspension or dried papaya leaf tea",
      tip: "Harvest lightly every day and split cultures across two tubs as backup.",
    },
  },
  {
    id: "artemia-spirulina-feeds",
    index: "09",
    name: "Artemia Capsules & Spirulina Flakes",
    scientificName: "Conditioning Fry Diet",
    category: "Live Food & Feeds",
    shortDescription:
      "Peqon Artemia (brine shrimp) hatching capsules alongside Artemia and Spirulina flakes for vibrant colour and healthy growth.",
    careNote: "Easy fry hatching & daily conditioning diet",
    availabilityLabel: "Enquire anytime on WhatsApp",
    imageSrc: "/images/previews/artemia-feeds.jpg",
    hoverImageSrc: "/images/generated/alt-artemia-feeds.jpg",
    obsidianImageSrc: "/images/generated/alt-artemia-feeds.jpg",
    imageAlt: "Artemia cysts and Spirulina fish food flakes",
    careSheet: {
      tankSize: "1 L bottle hatchery (for Artemia cysts)",
      temperature: "26–28 °C hatching water",
      phHardness: "pH 8.0 · Rock/marine salt mix",
      temperament: "All small & juvenile ornamental species",
      diet: "High-protein fry starter & daily colour-enhancing flakes",
      tip: "Keep flake tins sealed away from humidity; feed what fish finish in 2 minutes.",
    },
  },
];

export const DELIVERY_STEPS: DeliveryStep[] = [
  {
    stepNumber: "01",
    tag: "CURATE",
    title: "Choose Your Varieties",
    description:
      "Browse ornamental strains, freshwater shrimp, or live Moina cultures. Add multiple picks into your combined Enquiry Bag or enquire individually in one tap.",
  },
  {
    stepNumber: "02",
    tag: "VERIFY",
    title: "Confirm Direct on WhatsApp",
    description:
      "Message +91 81291 20437 with your selection and delivery city or PIN code. We send live batch availability, real-time photos, and transparent pricing.",
  },
  {
    stepNumber: "03",
    tag: "DISPATCH",
    title: "Oxygen-Packed Courier",
    description:
      "Every fish is carefully packed with pure medical-grade oxygen inside insulated boxes for Kerala & All-India dispatch. Handling & DOA terms are confirmed prior to shipping.",
  },
];

export const YOUTUBE_GUIDES: YouTubeGuide[] = [
  {
    id: "green-zebra-breeding",
    videoId: "QX29cm7MyLs",
    topic: "Fish Breeding",
    title: "Green Zebra Breeding Guide (Malayalam)",
    tags: ["#GreenZebra", "#BreedingGuide"],
    viewsLabel: "235K+ views",
    url: "https://www.youtube.com/watch?v=QX29cm7MyLs",
    summary:
      "Step-by-step Malayalam breeding setup and egg-care tips for Green Zebra / Glow Zebra fish.",
    thumbnail: "/images/generated/hero-zebra-16x9.jpg",
  },
  {
    id: "moina-papaya-leaf",
    videoId: "NDsRFq-HTw4",
    topic: "Moina Culture",
    title: "Moina Live Culture Using Papaya Leaf",
    tags: ["#MoinaCulture", "#LiveFood"],
    viewsLabel: "185K+ views",
    url: "https://www.youtube.com/watch?v=NDsRFq-HTw4",
    summary:
      "Practical natural method to grow thriving Moina live food for healthy guppy and ornamental fry.",
    thumbnail: "/images/generated/alt-moina-live.jpg",
  },
  {
    id: "artemia-hatching",
    videoId: "gBHRU-Lm16I",
    topic: "Artemia Hatching",
    title: "Peqon Artemia Capsule & Hatching Method",
    tags: ["#ArtemiaHatching", "#FryFood"],
    viewsLabel: "136K+ views",
    url: "https://www.youtube.com/watch?v=gBHRU-Lm16I",
    summary:
      "Reliable brine shrimp hatching steps for beginner and experienced breeders.",
    thumbnail: "/images/generated/alt-artemia-feeds.jpg",
  },
  {
    id: "guppy-buying-guide",
    videoId: "Kv2Ib_ttIMc",
    topic: "Guppy Care",
    title: "Guppy Buying & Tank Selection Guide",
    tags: ["#GuppyCare", "#TankSetup"],
    viewsLabel: "Malayalam Guide",
    url: "https://www.youtube.com/watch?v=Kv2Ib_ttIMc",
    summary:
      "What beginners should inspect before buying guppies and preparing a healthy tank.",
    thumbnail: "/images/generated/alt-guppies.jpg",
  },
  {
    id: "artemia-spirulina-flakes",
    videoId: "fe6TWzJuCHg",
    topic: "Fish Feeds",
    title: "Artemia & Spirulina Flakes Food Guide",
    tags: ["#SpirulinaFlakes", "#FishFood"],
    viewsLabel: "14.8K+ views",
    url: "https://www.youtube.com/watch?v=fe6TWzJuCHg",
    summary:
      "Overview of balanced daily flake nutrition for guppies and small ornamental fish.",
    thumbnail: "/images/previews/artemia-feeds.jpg",
  },
  {
    id: "multi-species-showcase",
    videoId: "6mtpcGiUBJE",
    topic: "Farm Varieties",
    title: "Platy, Betta, Zebra, Swordtail & Polar Blue",
    tags: ["#Platy", "#Betta", "#PolarBlue"],
    viewsLabel: "18.3K+ views",
    url: "https://www.youtube.com/watch?v=6mtpcGiUBJE",
    summary:
      "Multi-species care and management walkthrough across Midhula Farm Hut varieties.",
    thumbnail: "/images/generated/hero-cichlids-16x9.jpg",
  },
];

export const COMMUNITY_HIGHLIGHTS: SocialPostItem[] = [
  {
    id: "post-origin-story",
    platform: "YouTube Community",
    title: "Named with love in honour of Midhula",
    excerpt:
      "What started as a passion has now grown into my home, my dream, and my identity.",
    url: "https://www.youtube.com/post/Ugkxcpnm6u7WU8VyqiUPWY3wn8XP0TBix8P1",
    ctaLabel: "Read post",
    image: "/images/generated/hero-studio-farm.jpg",
    imageAlt: "Shade-netted freshwater fish breeding ponds in Thrissur at dawn",
  },
  {
    id: "post-farm-updates",
    platform: "YouTube",
    title: "Guppy, Shrimps, Platy & Crayfish Updates",
    excerpt:
      "Direct tank & outdoor pond updates showcasing freshly hatched fry and shrimps.",
    url: "https://www.youtube.com/watch?v=okVYBoPCxpM",
    ctaLabel: "Watch update",
    videoId: "okVYBoPCxpM",
    image: "/images/generated/hero-shrimp-16x9.jpg",
    imageAlt: "Freshwater red ornamental shrimp grazing on moss",
  },
  {
    id: "post-all-india-courier",
    platform: "YouTube Community",
    title: "All-India Live Fish Courier Updates",
    excerpt:
      "Community announcement sharing oxygen-packed live ornamental fish enquiries across India.",
    url: "https://www.youtube.com/post/UgkxSqtsuYdqYSjSiaY-O4sERXnPWJdiUuoP",
    ctaLabel: "View update",
    image: "/images/generated/editorial-oxygen-craft.jpg",
    imageAlt: "Oxygen-sealed live fish transport bags on dark basalt stone",
  },
  {
    id: "post-facebook-reel",
    platform: "Facebook",
    title: "Farm Reel: Freshwater Crab Update",
    excerpt:
      "Short reel directly from Midhula Farm Hut's official Facebook page (28K+ followers).",
    url: "https://www.facebook.com/reel/1502279191833245/",
    ctaLabel: "View on Facebook",
    image: "/images/previews/farm-sanctuary.jpg",
    imageAlt: "Midhula Farm Hut outdoor Kerala breeding ponds",
  },
];

export const MARQUEE_ITEMS = [
  "Fancy Guppies",
  "91.6K YouTube Subscribers",
  "Halfmoon Ornamental Bettas",
  "28.7K+ Instagram Community",
  "Polar Blue Parrot Cichlids",
  "729 Malayalam Farm Guides",
  "Green Zebra Danios",
  "Thrissur, Kerala — 680684",
  "Moina Live Cultures",
  "Oxygen-Packed All-India Courier",
  "Red Sakura Shrimps",
  "Artemia & Spirulina Feeds",
];
