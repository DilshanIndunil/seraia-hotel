export type Locale = "en" | "si" | "fr";

export const BRAND = {
  name: "Seraia",
  tagline: "Coral-limed Rooms above the Reef",
  foundedYear: 1824,
  restoredYears: "2017–2020",
  roomCount: 22,
  nearestCoveMinutes: 5,
  rating: "4.9",
  reviewCount: 318,
  reviewPlatforms: "Google, Booking.com and Tripadvisor",
  reviewSources: "Google, Booking.com and Tripadvisor",
  startingPrice: 230,
  locationShort: "South Coast, near Galle Fort",
  region: "Thalpe, Galle, Sri Lanka",
  addressLine1: "Matara Road, Mile 76, Thalpe",
  addressLine2: "80615 Galle, Sri Lanka",
  addressLines: [
    "Matara Road, Mile 76, Thalpe",
    "80615 Galle, Sri Lanka",
  ] as const,
  coordinates: "5.998° N, 80.285° E",
  mapQuery: "Thalpe+Beach+Galle+Sri+Lanka",
  mapEmbedUrl: "https://www.google.com/maps?q=5.998,80.285&z=13&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Thalpe+Beach+Galle+Sri+Lanka",
  phone: "+94 91 228 4190",
  phoneDisplay: "+94 91 228 4190",
  phoneHref: "tel:+94912284190",
  whatsappNumber: "94912284190",
  email: "stay@seraia.hotel",
  instagramHandle: "@seraiagalle",
  instagramUrl: "https://instagram.com/",
  owners: "Anushka & Devinda Fernando",
  hosts: "Anushka & Devinda Fernando",
  chef: "Chef Dilani Perera",
  restaurantName: "Veranda",
  barName: "The Salt Pergola",
  hours: {
    reception: "7am to 11pm",
    checkIn: "from 3pm",
    checkOut: "by 11am",
    breakfast: "7.30 to 11",
    cancellation: "Free up to 14 days before arrival",
    minimumStay: "Two nights, three in peak season",
  },
  hoursList: [
    "Reception 7am to 11pm",
    "Check-in from 3pm",
    "Check-out by 11am",
    "Breakfast 7.30 to 11",
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { href: "/rooms", key: "rooms" as const },
  { href: "/dining", key: "dining" as const },
  { href: "/wellness", key: "wellness" as const },
  { href: "/experiences", key: "experiences" as const },
  { href: "/journal", key: "journal" as const },
  { href: "/about", key: "about" as const },
];

export const MOBILE_MENU_LINKS = [
  { href: "/rooms", label: "Rooms" },
  { href: "/dining", label: "Dining" },
  { href: "/wellness", label: "Wellness" },
  { href: "/experiences", label: "Experiences" },
  { href: "/offers", label: "Offers" },
  { href: "/gallery", label: "Gallery" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
  { href: "/gatherings", label: "Gatherings" },
  { href: "/location", label: "Location" },
  { href: "/contact", label: "Contact" },
];

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  si: "සිංහල",
  fr: "Français",
};

export const DICTIONARY = {
  en: {
    nav: {
      rooms: "Rooms",
      dining: "Dining",
      wellness: "Wellness",
      experiences: "Experiences",
      journal: "Journal",
      about: "About",
      checkAvailability: "Check availability",
      menu: "Menu",
      close: "Close",
    },
    hero: {
      since: "Since 1824",
      location: "South Coast, near Galle Fort",
      reviews: "4.9 from 318 guest reviews",
      platforms: "Google, Booking.com and Tripadvisor",
      headlineLine1Pre: "Coral-",
      headlineItalic: "limed",
      headlineLine1Post: " Rooms",
      headlineLine2: "above the Reef",
      subcopy:
        "Twenty-two rooms in a restored coastal manor from 1824, twelve minutes from Galle Fort. From $230 a night with breakfast.",
      seeRooms: "See the rooms",
    },
    home: {
      introHeading: "A quiet house above the reef.",
      roomsHeading: "Eight ways to sleep here",
      perksHeading: "Included when you book direct",
      ctaHeading: "Come and slow down.",
    },
    footer: {
      newsletterTitle: "A letter from the house, four times a year",
      newsletterDesc:
        "What is in season, which cove is calm and the odd offer for people who read this far.",
      subscribe: "Subscribe",
      subscribed: "Thank you — you are on the list for our next seasonal letter.",
      stay: "Stay",
      theHouse: "The house",
      findUs: "Find us",
      hours: "Hours",
      rights: "© 2026 Seraia. All rights reserved.",
      privacy: "Privacy",
      terms: "Terms",
    },
  },
  si: {
    nav: {
      rooms: "කාමර",
      dining: "ආහාර",
      wellness: "සුවතාව",
      experiences: "අත්දැකීම්",
      journal: "සටහන්",
      about: "අප ගැන",
      checkAvailability: "වෙන්කරවා ගන්න",
      menu: "මෙනුව",
      close: "වසන්න",
    },
    hero: {
      since: "1824 සිට",
      location: "දකුණු වෙරළ, ගාල්ල කොටුව අසල",
      reviews: "අමුත්තන් 318කගෙන් 4.9 අගය කිරීමක්",
      platforms: "Google, Booking.com සහ Tripadvisor",
      headlineLine1Pre: "සාගරය ",
      headlineItalic: "අබියස",
      headlineLine1Post: " නිසල",
      headlineLine2: "කොරල් මන්දිරය",
      subcopy:
        "ගාල්ල කොටුවට විනාඩි දොළහක් දුරින්, 1824 ඓතිහාසික මන්දිරයක පිහිටි කාමර විසිදෙකක්. උදෑසන ආහාරය සමඟ රාත්‍රියකට $230 සිට.",
      seeRooms: "කාමර බලන්න",
    },
    home: {
      introHeading: "මුහුදු රළට ඉහළින් නිසල නිවහනක්.",
      roomsHeading: "මෙහි නවාතැන් ගැනීමට ක්‍රම අටක්",
      perksHeading: "සෘජු වෙන්කිරීම් සඳහා ඇතුළත් පහසුකම්",
      ctaHeading: "පැමිණ නිදහසේ ගත කරන්න.",
    },
    footer: {
      newsletterTitle: "වසරකට සිව් වතාවක් මන්දිරයෙන් ලිපියක්",
      newsletterDesc:
        "සෘතුවට අනුව ආහාර, නිසල වෙරළ තීරයන් සහ සෘජු දීමනා පිළිබඳ තොරතුරු.",
      subscribe: "එක්වන්න",
      subscribed: "ස්තූතියි — ඔබව ලැයිස්තුවට එක් කරන ලදී.",
      stay: "නවාතැන්",
      theHouse: "මන්දිරය",
      findUs: "අපව සොයන්න",
      hours: "වේලාවන්",
      rights: "© 2026 Seraia. සියලුම හිමිකම් ඇවිරිණි.",
      privacy: "පෞද්ගලිකත්වය",
      terms: "කොන්දේසි",
    },
  },
  fr: {
    nav: {
      rooms: "Chambres",
      dining: "Table",
      wellness: "Bien-être",
      experiences: "Expériences",
      journal: "Journal",
      about: "La maison",
      checkAvailability: "Disponibilités",
      menu: "Menu",
      close: "Fermer",
    },
    hero: {
      since: "Depuis 1824",
      location: "Côte Sud, près du Fort de Galle",
      reviews: "4,9 sur 318 avis voyageurs",
      platforms: "Google, Booking.com et Tripadvisor",
      headlineLine1Pre: "Chambres ",
      headlineItalic: "blanchies",
      headlineLine1Post: " à la chaux",
      headlineLine2: "face au Récif",
      subcopy:
        "Vingt-deux chambres dans une demeure côtière de 1824, à douze minutes du Fort de Galle. Dès 230 $ la nuit, petit-déjeuner inclus.",
      seeRooms: "Voir les chambres",
    },
    home: {
      introHeading: "Une maison paisible au-dessus du récif.",
      roomsHeading: "Huit façons de séjourner ici",
      perksHeading: "Inclus en réservant en direct",
      ctaHeading: "Venez ralentir le rythme.",
    },
    footer: {
      newsletterTitle: "Une lettre de la maison, quatre fois par an",
      newsletterDesc:
        "Ce qui est de saison, quelle crique est calme et quelques offres choisies.",
      subscribe: "S'inscrire",
      subscribed: "Merci — vous êtes inscrit à notre lettre saisonnière.",
      stay: "Séjourner",
      theHouse: "La maison",
      findUs: "Nous trouver",
      hours: "Horaires",
      rights: "© 2026 Seraia. Tous droits réservés.",
      privacy: "Confidentialité",
      terms: "Conditions",
    },
  },
} as const;

export const HOME_STATS = [
  { value: 22, suffix: "", decimals: 0, label: "rooms, suites and villas" },
  { value: 1824, suffix: "", decimals: 0, label: "the year the manor was built" },
  { value: 5, suffix: " min", decimals: 0, label: "walk to the reef pool" },
  { value: 4.9, suffix: "", decimals: 1, label: "from 318 guest reviews" },
];

export const FOUR_PILLARS = [
  {
    id: "dining",
    prefix: "the",
    title: "(Dining)",
    description:
      "Line-caught fish from Galle harbour, greens from the estate garden and sourdough from the wood oven. Long dinners, never rushed.",
    linkLabel: "Dining and menus",
    href: "/dining",
    image: "/images/panel-dining.jpg",
  },
  {
    id: "wellness",
    prefix: "the",
    title: "(Wellness)",
    description:
      "A stone bathhouse in the old cistern wing, two Ayurvedic treatment suites in the garden and quiet yoga on the roof at sunrise.",
    linkLabel: "Wellness",
    href: "/wellness",
    image: "/images/panel-wellness.jpg",
  },
  {
    id: "days-out",
    prefix: "the",
    title: "(Days out)",
    description:
      "A catamaran, a bicycle, a spice-garden kitchen and a quiet lagoon at dawn. Everything run by people we know.",
    linkLabel: "All experiences",
    href: "/experiences",
    image: "/images/panel-daysout.jpg",
  },
  {
    id: "the-house",
    prefix: "the",
    title: "(House)",
    description:
      "A Dutch-period manor from 1824, restored over three years and reopened in 2020. Twenty-two rooms, a walled frangipani garden and a twenty-metre pool.",
    linkLabel: "About the house",
    href: "/about",
    image: "/images/manor-today.jpg",
  },
] as const;

export const DIRECT_PERKS = [
  {
    icon: "croissant",
    title: "Breakfast until 11",
    description:
      "Warm hoppers, wood-oven sourdough, orchard fruit, Ceylon single-estate tea and coffee on the veranda.",
  },
  {
    icon: "pool",
    title: "The pool",
    description:
      "Twenty metres of salt water shaded by frangipani trees, open from seven in the morning.",
  },
  {
    icon: "bike",
    title: "Bicycles",
    description:
      "Cream coastal bicycles and e-bikes, with our hand-drawn map of the Thalpe lanes and Galle Fort.",
  },
  {
    icon: "wifi",
    title: "Fast fibre wifi",
    description:
      "Dedicated fibre in every room and across the verandas, so you can work quietly if you must.",
  },
  {
    icon: "umbrella",
    title: "Reef kit",
    description:
      "Woven beach basket with thick linen towels, snorkel masks, sarongs and reef-safe sun balm in every room.",
  },
  {
    icon: "parking",
    title: "Shaded parking",
    description:
      "Complimentary, beneath the ancient rain trees beside the coral-stone carriage gate.",
  },
] as const;

export const FEATURED_REVIEWS = [
  {
    quote:
      "We came for four nights and stayed seven. Breakfast under the frangipani pergola was the quietest hour of our year, and the five-minute walk to the reef pool felt like a secret.",
    author: "Claire Ashworth",
    meta: "Veranda Room, February 2026 · Google",
    initials: "CA",
  },
  {
    quote:
      "The private plunge pool between the frangipani trees, warm monsoon rain on the clay tiles and complete stillness. We did not hear a single car in five days.",
    author: "Julien Moreau",
    meta: "Frangipani Suite, January 2026 · Booking.com",
    initials: "JM",
  },
  {
    quote:
      "The timber shutters really do frame the entire ocean. We had string hoppers and fresh mango brought up twice and watched the reef change colour from silver to jade.",
    author: "Astrid Lindholm",
    meta: "Ocean Suite, December 2025 · Tripadvisor",
    initials: "AL",
  },
] as const;

export const REVIEW_TICKER = [
  { name: "Claire Ashworth", detail: "Veranda Room, Feb 2026 · Google" },
  { name: "Julien Moreau", detail: "Frangipani Suite, Jan 2026 · Booking.com" },
  { name: "Astrid Lindholm", detail: "Ocean Suite, Dec 2025 · Tripadvisor" },
  { name: "Rohan & Maya Senanayake", detail: "Pool Villa, Mar 2026 · Google" },
  { name: "Elena Cortázar", detail: "Courtyard Room, Nov 2025 · Booking.com" },
  { name: "David Osei", detail: "Pavilion Suite, Feb 2026 · Tripadvisor" },
  { name: "Camille Laurent", detail: "Terrace Room, Jan 2026 · Google" },
  { name: "Marcus Vance", detail: "The Manor House, Dec 2025 · Booking.com" },
] as const;

export const TRAVEL_DISTANCES = [
  { label: "From Colombo Airport (CMB)", value: "2 hrs 15 min via Expressway" },
  { label: "From Galle Fort", value: "12 min by car, 25 by bike" },
  { label: "Nearest reef cove", value: "5 min walk across the lane" },
  { label: "Koggala Lake & cinnamon islands", value: "15 min by tuk-tuk" },
  { label: "Private airport transfer", value: "$135 each way, book with us" },
] as const;

export const HOME_FAQS = [
  {
    question: "Is breakfast included?",
    answer:
      "Yes. Breakfast is served on the courtyard veranda from 7.30 to 11 and is included in every direct rate. Fresh Ceylon hoppers, wood-oven sourdough, orchard fruit and single-estate tea are prepared to order, or brought to your terrace if you ask the night before.",
  },
  {
    question: "How do I get to the hotel from Colombo airport?",
    answer:
      "Bandaranaike International Airport is two hours and fifteen minutes south on the Southern Expressway. Our house driver can meet you at arrivals in an air-conditioned sedan or van ($135 each way) with cold king-coconut towels and chilled water.",
  },
  {
    question: "Can we bring children?",
    answer:
      "Children of all ages are welcome in our Terrace Rooms, Ocean Suites and both private villas. We keep wooden cots, child bicycle seats and gentle reef snorkels at reception, and our kitchen gladly cooks early dinners.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Direct bookings include free cancellation or one complimentary date change up to 14 days before arrival. Inside 14 days we charge the first night. Nothing is charged at the moment you enquire.",
  },
  {
    question: "Do you have private parking and driver quarters?",
    answer:
      "Yes. Complimentary shaded parking sits beneath the rain trees by the west gate, and we can arrange clean, comfortable accommodation nearby for private tour drivers on request.",
  },
] as const;

export const INSTAGRAM_STRIP = [
  { src: "/images/courtyard-table.jpg", alt: "Morning breakfast table under the vine pergola at Seraia" },
  { src: "/images/room-veranda-int.jpg", alt: "Sunlit coral-lime Veranda Room interior" },
  { src: "/images/exp-sailing.jpg", alt: "Morning sail along the southern reef coves" },
  { src: "/images/panel-wellness.jpg", alt: "The pale limestone thermal bathhouse at Seraia" },
  { src: "/images/manor-today.jpg", alt: "The restored 1824 coastal manor facade" },
  { src: "/images/exp-cooking.jpg", alt: "Fresh curry leaves and clay pots in the outdoor kitchen" },
  { src: "/images/room-pool-villa.jpg", alt: "Private plunge pool shaded by frangipani trees" },
  { src: "/images/dining-lunu.jpg", alt: "Evening candlelight at Veranda restaurant" },
  { src: "/images/exp-yoga.jpg", alt: "Sunrise yoga mats laid out on the coral-lime roof" },
  { src: "/images/journal-bread.jpg", alt: "Warm wood-oven sourdough baked at six" },
] as const;
