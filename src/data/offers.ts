export interface OfferItem {
  slug: string;
  title: string;
  tickerTitle: string;
  tickerSubtitle: string;
  validDates: string;
  perkLabel: string;
  minStay: string;
  summary: string;
  description: string;
  inclusions: string[];
  image: string;
}

export const OFFERS: OfferItem[] = [
  {
    slug: "quiet-monsoon",
    title: "Quiet Monsoon",
    tickerTitle: "QUIET MONSOON",
    tickerSubtitle: "Fifth night free",
    validDates: "1 May to 30 September",
    perkLabel: "One night free",
    minStay: "5 nights or more",
    summary:
      "Warm afternoon showers on the clay tiles, empty southern reefs, lush emerald gardens and the fifth night on us.",
    description:
      "Between May and September the coast turns luminous green and slows to a whisper. Rain usually arrives for twenty dramatic minutes around four o'clock while you read on the veranda — stay five nights directly with us and pay for four.",
    inclusions: [
      "One complimentary night on stays of five nights or more",
      "Daily veranda breakfast until eleven",
      "Cream coastal bicycles and woven reef kit included",
      "A sunset arrack-and-ginger aperitif at The Salt Pergola on your first evening",
    ],
    image: "/images/room-pool-villa.jpg",
  },
  {
    slug: "early-season",
    title: "Early Season",
    tickerTitle: "EARLY SEASON",
    tickerSubtitle: "15 percent off",
    validDates: "15 October to 30 November",
    perkLabel: "15 percent off",
    minStay: "2 nights or more",
    summary:
      "The south coast turns silver-calm, the frangipani trees come into full flower and the Fort lanes are still unhurried.",
    description:
      "Every October we finish our annual limewash, clear the roof terrace and welcome back the calm dry-season swell. Guests booking directly during our opening six weeks receive 15 percent off every room and villa.",
    inclusions: [
      "Fifteen percent off every room, suite and private villa",
      "Daily veranda breakfast for every guest",
      "A guided Saturday morning dawn walk along Galle Fort ramparts",
      "Complimentary late check-out until 2pm whenever possible",
    ],
    image: "/images/manor-today.jpg",
  },
  {
    slug: "long-stay",
    title: "Long Stay",
    tickerTitle: "LONG STAY",
    tickerSubtitle: "20 percent off",
    validDates: "All year",
    perkLabel: "20 percent off",
    minStay: "7 nights or more",
    summary:
      "For guests who want to unpack properly. A shaded teak desk, fast fibre wifi and a private pantry in the suites.",
    description:
      "The best stays here begin on day four, once you stop checking tide tables and know every baker in Galle Fort. Stay seven nights or longer and receive 20 percent off every night, plus candlelit dinner for two at Veranda.",
    inclusions: [
      "Twenty percent off stays of seven nights or longer",
      "Daily breakfast on the veranda or in your room",
      "Complimentary pressing and laundry twice a week",
      "A candlelit three-course dinner for two at Veranda on your third night",
    ],
    image: "/images/room-terrace-ext.jpg",
  },
  {
    slug: "ayurveda-reset",
    title: "Ayurveda Weekend",
    tickerTitle: "AYURVEDA WEEKEND",
    tickerSubtitle: "Two treatments included",
    validDates: "May to November",
    perkLabel: "Two treatments included",
    minStay: "2 nights or more",
    summary:
      "A gentle pause by the sea. The limestone bathhouse to yourselves, two bespoke herbal rituals each and unhurried mornings.",
    description:
      "Built for travellers seeking forty-eight hushed hours beside warm stone and salt water. Includes two sixty-minute warm-oil Ayurvedic massages per guest, private cistern steam access and daily sunrise rooftop yoga.",
    inclusions: [
      "Two nights in any room, suite or villa",
      "Two sixty-minute warm-oil Ayurvedic massages per guest",
      "One private sunset hour in the limestone cistern bathhouse",
      "Sunrise roof yoga and veranda breakfast every morning",
    ],
    image: "/images/panel-wellness.jpg",
  },
];

export function getOfferBySlug(slug: string): OfferItem | undefined {
  return OFFERS.find((o) => o.slug === slug);
}
