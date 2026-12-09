export type RoomCategory = "Room" | "Suite" | "Villa";

export interface RoomItem {
  slug: string;
  name: string;
  category: RoomCategory;
  size: string;
  guests: string;
  maxGuests: number;
  bed: string;
  view: string;
  price: number;
  featured?: boolean;
  homeOrder?: number;
  tagline: string;
  story: string[];
  amenities: string[];
  image: string;
  hoverImage: string;
  gallery: [string, string, string];
}

export const ROOMS: RoomItem[] = [
  {
    slug: "terrace-room",
    name: "Terrace Room",
    category: "Room",
    size: "34 m²",
    guests: "2 guests",
    maxGuests: 2,
    bed: "King, Belgian linen",
    view: "Sunlit stone terrace & palms",
    price: 295,
    featured: true,
    homeOrder: 1,
    tagline:
      "Tall Burma teak doors open straight onto a private limestone terrace shaded by mature frangipani.",
    story: [
      "The Terrace Rooms occupy the upper east wing of the 1824 manor, where the morning breeze comes straight off the Indian Ocean through hand-carved teak louvres. Hand-slaked coral-lime plaster keeps every corner cool through midday.",
      "Outside, a private limestone terrace holds two linen loungers and a low stoneware table for morning coffee or a quiet glass before dinner. Ask for Room 11 if you like to read through the afternoon.",
    ],
    amenities: [
      "King Burma teak bed with unbleached organic linen",
      "Private stone terrace with linen loungers and carafe",
      "Walk-in sandstone rain shower & island botanical soaps",
      "Silent air conditioning and antique teak ceiling fan",
      "Filtered spring water, Ceylon single-estate tea & pour-over coffee",
      "Woven reef basket with linen towels, sarongs and snorkel masks",
    ],
    image: "/images/room-terrace-int.jpg",
    hoverImage: "/images/room-terrace-ext.jpg",
    gallery: [
      "/images/room-terrace-int.jpg",
      "/images/room-terrace-ext.jpg",
      "/images/courtyard-table.jpg",
    ],
  },
  {
    slug: "veranda-room",
    name: "Veranda Room",
    category: "Room",
    size: "30 m²",
    guests: "2 guests",
    maxGuests: 2,
    bed: "King or twin",
    view: "Shaded colonnade & frangipani garden",
    price: 250,
    homeOrder: 2,
    tagline:
      "Set along the ground-floor pillared colonnade with honed sandstone floors and cool garden light.",
    story: [
      "Opening onto the original pillared veranda of the old manor house, these rooms stay naturally shaded all afternoon. Honed sandstone slabs and reclaimed Burma teak furniture hold the calm rhythm of the coast.",
      "Step straight from your threshold across the lawn to the twenty-metre salt-water pool before breakfast, or spend an unhurried afternoon reading on your cane planter chair.",
    ],
    amenities: [
      "King or twin bed dressed in breathable handloom linen",
      "Direct access to shaded colonnade veranda and garden lawn",
      "Open-air courtyard rain shower and honed stone basin",
      "Silent air conditioning and overhead timber fan",
      "Filtered water, artisan Ceylon tea and local roast coffee",
      "Reef bag with towels, parasols and coastal path map",
    ],
    image: "/images/room-veranda-int.jpg",
    hoverImage: "/images/manor-today.jpg",
    gallery: [
      "/images/room-veranda-int.jpg",
      "/images/manor-today.jpg",
      "/images/wellness-pool.jpg",
    ],
  },
  {
    slug: "courtyard-room",
    name: "Courtyard Room",
    category: "Room",
    size: "28 m²",
    guests: "2 guests",
    maxGuests: 2,
    bed: "Queen",
    view: "Walled limewash courtyard",
    price: 230,
    homeOrder: 3,
    tagline:
      "Intimate and quiet inside the original thick coral-lime walls, looking onto the vine-shaded courtyard.",
    story: [
      "The Courtyard Rooms sit on the ground floor of the oldest wing, where half-metre lime-and-coral walls hush everything to a whisper. Soft light enters through deep arched shutters overlooking the central courtyard.",
      "They are our most intimate rooms and closest to everything: the brick wood oven, the salt-water pool and the quiet sandy lane down to the reef.",
    ],
    amenities: [
      "Queen teak bed with natural organic cotton and linen",
      "Built-in window seat and writing desk overlooking the courtyard",
      "Walk-in rain shower with handmade cinnamon-leaf bath oils",
      "Silent air conditioning and overhead ceiling fan",
      "Filtered water, Ceylon leaf tea and kettle",
      "Reef bag with towels, sarongs and snorkel set",
    ],
    image: "/images/room-courtyard-int.jpg",
    hoverImage: "/images/courtyard-table.jpg",
    gallery: [
      "/images/room-courtyard-int.jpg",
      "/images/courtyard-table.jpg",
      "/images/manor-today.jpg",
    ],
  },
  {
    slug: "frangipani-suite",
    name: "Frangipani Suite",
    category: "Suite",
    size: "48 m²",
    guests: "2 guests",
    maxGuests: 2,
    bed: "Super-king, Belgian linen",
    view: "Private walled garden & plunge pool",
    price: 390,
    homeOrder: 4,
    tagline:
      "A separate sitting salon, limewash hearth and a private plunge pool tucked under white frangipani.",
    story: [
      "Designed for slow mornings that drift easily into evening, the Frangipani Suites divide naturally into a sunlit sitting salon and a cool bedroom opening straight onto a walled pocket garden.",
      "Slide back the tall teak doors to step into your private limestone plunge pool, scented by fallen frangipani petals and framed in high limewashed walls for complete seclusion.",
    ],
    amenities: [
      "Private walled garden with heated limestone plunge pool",
      "Separate sitting salon with deep natural linen sofa",
      "Freestanding stone soaking tub and outdoor garden shower",
      "Super-king bed and bespoke Ceylon tea & coffee larder",
      "Complimentary sunset aperitif at The Salt Pergola on arrival",
      "Fibre wifi, speaker and full reef basket",
    ],
    image: "/images/room-frangipani-int.jpg",
    hoverImage: "/images/room-pool-villa.jpg",
    gallery: [
      "/images/room-frangipani-int.jpg",
      "/images/room-pool-villa.jpg",
      "/images/wellness-pool.jpg",
    ],
  },
  {
    slug: "ocean-suite",
    name: "Ocean Suite",
    category: "Suite",
    size: "54 m²",
    guests: "3 guests",
    maxGuests: 3,
    bed: "Super-king + linen daybed",
    view: "Unobstructed Indian Ocean horizon",
    price: 465,
    homeOrder: 5,
    tagline:
      "Wide teak shutters fold back directly onto the southern horizon, with sea sound through every hour.",
    story: [
      "Occupying the highest seaward corner of the manor, the Ocean Suites are framed by three pairs of tall shuttered doors that fold completely open to bring the southern swell and sea light indoors.",
      "A broad linen daybed beneath the east window easily welcomes a third guest or serves as the finest afternoon nap spot in the house, looking straight over the palm tops to the reef.",
    ],
    amenities: [
      "Panoramic seaward balcony with Burma teak loungers",
      "Super-king bed plus full-size linen daybed (sleeps 3)",
      "Double vanity sandstone bath with sea-breeze window",
      "Curated coastal library, binoculars and teak writing desk",
      "Complimentary sunset drink at The Salt Pergola on first evening",
      "Fibre wifi, espresso bar and complete reef basket",
    ],
    image: "/images/room-ocean-int.jpg",
    hoverImage: "/images/panel-daysout.jpg",
    gallery: [
      "/images/room-ocean-int.jpg",
      "/images/panel-daysout.jpg",
      "/images/sea-cta.jpg",
    ],
  },
  {
    slug: "pavilion-suite",
    name: "Pavilion Suite",
    category: "Suite",
    size: "60 m²",
    guests: "2 guests",
    maxGuests: 2,
    bed: "Super-king four-poster teak",
    view: "360° palm canopy & ocean",
    price: 530,
    tagline:
      "Our top-floor timber-raftered sanctuary with a wrap-around veranda and hand-carved limestone tub.",
    story: [
      "Set alone beneath the pitched terracotta roof of the south pavilion, this suite celebrates exposed jackwood rafters, cross-breezes from four directions and extraordinary golden light at dusk.",
      "A hand-carved limestone soaking tub sits right beside an arched opening facing the ocean canopy, and a wrap-around terrace lets you follow sun or shade throughout the day.",
    ],
    amenities: [
      "Top-floor privacy with wrap-around panoramic veranda",
      "Hand-carved limestone soaking tub beside arched sea window",
      "Exposed antique timber ceiling and four-poster teak bed",
      "Private dressing corridor and double rainfall shower",
      "In-room breakfast served on the veranda at no extra charge",
      "Fibre wifi, vinyl turntable and full reef kit",
    ],
    image: "/images/room-pavilion-int.jpg",
    hoverImage: "/images/room-terrace-ext.jpg",
    gallery: [
      "/images/room-pavilion-int.jpg",
      "/images/room-terrace-ext.jpg",
      "/images/dining-roof.jpg",
    ],
  },
  {
    slug: "pool-villa",
    name: "Reef Pool Villa",
    category: "Villa",
    size: "96 m²",
    guests: "4 guests",
    maxGuests: 4,
    bed: "Two bedrooms (King + King/Twin)",
    view: "Private 9m pool & walled orchard",
    price: 790,
    tagline:
      "A self-contained two-bedroom sanctuary with its own nine-metre stone pool, dining pergola and garden gate.",
    story: [
      "Tucked behind limewashed orchard walls a short gravel walk from the main house, the Reef Pool Villa gives families or two couples the complete quiet of a private coastal home with every service of Seraia.",
      "Two generous bedrooms sit on opposite sides of an open-air living pavilion overlooking a nine-metre pale green stone pool, complete with a shaded teak dining table where Veranda can serve private dinners.",
    ],
    amenities: [
      "Private 9-metre green-stone swimming pool & travertine sun deck",
      "Two en-suite bedrooms with indoor & outdoor garden showers",
      "Open-sided living pavilion, pantry and dining pergola",
      "Dedicated villa host and private breakfast service",
      "Complimentary round-trip transfer from Galle Fort or Koggala",
      "High-speed fibre wifi, bicycles at the gate and beach kit",
    ],
    image: "/images/room-pool-villa.jpg",
    hoverImage: "/images/room-frangipani-int.jpg",
    gallery: [
      "/images/room-pool-villa.jpg",
      "/images/room-frangipani-int.jpg",
      "/images/courtyard-table.jpg",
    ],
  },
  {
    slug: "manor-house",
    name: "The Manor House",
    category: "Villa",
    size: "145 m²",
    guests: "6 guests",
    maxGuests: 6,
    bed: "Three bedrooms (2 King + 1 Twin)",
    view: "Private courtyard, 12m pool & coast",
    price: 1180,
    tagline:
      "Our standalone three-bedroom estate house with grand colonnaded veranda, walled courtyard and twelve-metre pool.",
    story: [
      "Originally the estate steward's residence built alongside the main manor in 1824, The Manor House stands in its own acre of coconut palms and flowering shrubs, with a full kitchen, private courtyard and twelve-metre pool.",
      "Breakfast can be laid on your long veranda table every morning, Chef Dilani's team can cook private candlelit dinners in your courtyard, and the reef cove lies five minutes down the lane.",
    ],
    amenities: [
      "Three spacious en-suite bedrooms sleeping up to six guests",
      "Private 12-metre pool, walled courtyard and grand colonnade",
      "Full dining room, library salon and stocked island larder",
      "Private chef dinner on one evening included for stays of 4+ nights",
      "Dedicated house host and four complimentary e-bikes",
      "Fibre wifi throughout house and private garden",
    ],
    image: "/images/room-manor-house.jpg",
    hoverImage: "/images/gatherings-courtyard.jpg",
    gallery: [
      "/images/room-manor-house.jpg",
      "/images/gatherings-courtyard.jpg",
      "/images/room-pool-villa.jpg",
    ],
  },
];

export const HOME_FEATURED_ROOMS = ROOMS.filter((r) => r.homeOrder !== undefined).sort(
  (a, b) => (a.homeOrder ?? 99) - (b.homeOrder ?? 99)
);

export function getRoomBySlug(slug: string): RoomItem | undefined {
  return ROOMS.find((r) => r.slug === slug);
}
