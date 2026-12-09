export interface JournalArticle {
  slug: string;
  title: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  excerpt: string;
  image: string;
  sections: {
    heading?: string;
    paragraphs: string[];
  }[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "the-reefs-we-swim-at-on-our-day-off",
    title: "The reefs we swim at on our day off",
    category: "Coast",
    date: "February 14, 2026",
    author: "Devinda Fernando",
    readTime: "5 min read",
    excerpt:
      "Three sheltered coral rock-pools within twenty minutes of the house, and the exact hour of morning tide to visit each one.",
    image: "/images/location-cove.jpg",
    sections: [
      {
        paragraphs: [
          "Everyone asks about the main beach strip at Unawatuna. It is lively, and by ten in January it is also busy. These are the coral rock-pools and quiet coves we actually slip into before breakfast.",
          "Mihiripenna reef pool before eight. Walk five minutes down the sandy lane across from our west gate. At low tide the outer coral shelf holds a calm turquoise lagoon where green sea turtles graze undisturbed.",
        ],
      },
      {
        heading: "Dalawella west curve & Rumassala trail",
        paragraphs: [
          "Walk five minutes past the palms at the centre of Dalawella and the reef forms a clear waist-deep sanctuary shaded on the west rocks until nearly eleven.",
          "Every cove is marked on the hand-drawn coastal card we leave in your room. Borrow a cream bicycle, pack the woven reef basket and ask at reception about the morning swell before setting out.",
        ],
      },
    ],
  },
  {
    slug: "a-morning-inside-galle-fort",
    title: "A morning inside Galle Fort",
    category: "Food & Craft",
    date: "January 22, 2026",
    author: "Dilani Perera",
    readTime: "4 min read",
    excerpt:
      "Where our kitchen shops on Saturday mornings, and what to carry back for a slow lunch on your veranda.",
    image: "/images/dining-lunu.jpg",
    sections: [
      {
        paragraphs: [
          "The coral ramparts of Galle Fort are twelve minutes west by car or twenty-five along the back lanes on an e-bike. Go before half-past eight, while the limewashed walls are still cool and the day-boats are unloading by the pier.",
          "Stop at the small fish wharf just outside the main gate first, before the catch is spoken for. Look for line-caught red snapper, reef prawns and silver mullet still glistening from the overnight boats.",
        ],
      },
      {
        heading: "What we bring home",
        paragraphs: [
          "True Ceylon alba cinnamon quills rolled thin as parchment on Pedlar Street. Dark kithul palm treacle in glass bottles. Fresh buffalo curd in unglazed clay pots, and warm roast paan straight from the wood-fired bakery on Church Street.",
        ],
      },
    ],
  },
  {
    slug: "what-to-pack-for-galle-in-january",
    title: "What to pack for Galle in January",
    category: "Planning",
    date: "December 18, 2025",
    author: "Anushka Fernando",
    readTime: "3 min read",
    excerpt:
      "Less than you think. A short list from six seasons of watching guests arrive with twice what they needed.",
    image: "/images/room-veranda-int.jpg",
    sections: [
      {
        paragraphs: [
          "The southern coast is warm all day and soft at night. The Indian Ocean stays twenty-eight degrees, and nobody dresses formally for dinner under the frangipani trees.",
          "Pack two swimsuits, flat leather sandals that handle Fort cobblestones easily, loose unlined linen shirts, a wide straw hat and one paperback you have been putting off all year.",
        ],
      },
      {
        heading: "What is already waiting in your room",
        paragraphs: [
          "We keep thick linen beach towels, handloom sarongs, snorkel masks, bicycles, rain umbrellas, botanical soaps and a quiet library shelf at the house. Leave the rest behind.",
        ],
      },
    ],
  },
  {
    slug: "how-we-restored-the-1824-manor",
    title: "How we restored the 1824 manor",
    category: "The house",
    date: "November 10, 2025",
    author: "Devinda Fernando",
    readTime: "7 min read",
    excerpt:
      "Three years, one conservation architect, hand-slaked coral lime and an old frangipani tree we refused to move.",
    image: "/images/manor-before.jpg",
    sections: [
      {
        paragraphs: [
          "When we first unlocked the teak carriage gates in 2017, half the terracotta roof had slipped in a monsoon storm and a forty-year-old white frangipani leaned straight across the inner courtyard. We built the colonnade around it.",
          "Our single rule from day one was to introduce nothing the 1824 walauwa did not already recognise: hand-slaked lime plaster that breathes in tropical humidity, reclaimed Burma teak and honed southern sandstone.",
        ],
      },
      {
        heading: "Knowing when to stop",
        paragraphs: [
          "Where an original wall leaned slightly out of true, we left it leaning. Where the stone drain channelled monsoon rain into the underground cistern, we cleaned it and kept it working. The result feels less like a new hotel and more like a coastal home that has simply been cared for.",
        ],
      },
    ],
  },
  {
    slug: "the-bread-and-hoppers-at-six",
    title: "The bread and hoppers at six",
    category: "Food",
    date: "October 04, 2025",
    author: "Dilani Perera",
    readTime: "3 min read",
    excerpt:
      "Our brick wood oven wakes before the birds do, alongside fermented rice batter poured into seasoned cast-iron pans.",
    image: "/images/journal-bread.jpg",
    sections: [
      {
        paragraphs: [
          "If you wake early for a seven o'clock swim, you will smell the bakery before you reach the pool. Every morning at five, our baker fires the brick oven with fallen coconut husks and cinnamon branches, sliding in eighteen country sourdough loaves fermented overnight.",
          "Right beside the oven, cast-iron pans heat over steady flame for crisp lace-edged egg hoppers made from stone-ground red rice flour and first-press coconut milk, served warm with seeni sambol and fresh lime.",
        ],
      },
      {
        heading: "Why breakfast runs until eleven",
        paragraphs: [
          "Nothing ruins a holiday faster than setting an alarm for a buffet that closes at nine-thirty. At Seraia, the long courtyard table stays laid until eleven — come straight from the reef and stay as long as the shade holds.",
        ],
      },
    ],
  },
  {
    slug: "a-walk-along-the-ramparts-at-dusk",
    title: "A walk along the ramparts at dusk",
    category: "Walks",
    date: "September 19, 2025",
    author: "Devinda Fernando",
    readTime: "6 min read",
    excerpt:
      "Ninety minutes on foot around Galle Fort's coral bastions, the quiet lanes behind the lighthouse and where to watch the light go.",
    image: "/images/exp-ebike.jpg",
    sections: [
      {
        paragraphs: [
          "Twelve minutes west of Seraia, the seventeenth-century ramparts of Galle Fort jut out into the southern swell. Go at midday and the stone radiates fierce heat; go at half-past four and the sea wind returns, kites rise over Flag Rock and the whole town walks slowly onto the grass walls.",
        ],
      },
      {
        heading: "The loop we recommend",
        paragraphs: [
          "Start at the old Clock Tower, turn left past the Utrecht Bastion and follow the outer coral wall south toward the white lighthouse. Cut back inland along Pedlar Street as warm lamps flicker inside timber verandahs, then let our house car meet you at the Main Gate in time for dinner at Veranda.",
        ],
      },
    ],
  },
];

export function getJournalBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
