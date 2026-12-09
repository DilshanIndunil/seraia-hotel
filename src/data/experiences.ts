export interface ExperienceItem {
  slug: string;
  title: string;
  duration: string;
  price: string;
  season: string;
  tagline: string;
  story: [string, string, string];
  included: string[];
  image: string;
  hoverImage: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    slug: "sailing-to-the-reefs",
    title: "Sailing to the southern reefs",
    duration: "Full day",
    price: "$195 per person",
    season: "November to April",
    tagline:
      "Leave Galle harbour at nine, swim over coral gardens in three sheltered coves and eat grilled fish on deck.",
    story: [
      "Nimal has sailed the southern coast for twenty-eight years. His craft is a restored forty-foot teak sailing yacht with wide shade awnings and room for eight guests.",
      "You leave Galle Yacht Pier at nine and drift east past Rumassala headland. The morning is shaped by the swell: usually Jungle Beach, Unawatuna outer reef and the quiet shallows off Thalpe, with long swims and grilled line-caught reef fish, lime and warm bread served on deck.",
      "Bring a hat and reef-safe sunscreen. Snorkels, linen towels, chilled king coconuts and lunch from Veranda are waiting on board. Back at the harbour around five.",
    ],
    included: [
      "Private return transfers between Seraia and Galle harbour",
      "Six hours aboard with local captain and crew",
      "Snorkelling masks, fins and thick linen reef towels",
      "Fresh grilled reef fish lunch, fruit and chilled drinks from Veranda",
    ],
    image: "/images/exp-sailing.jpg",
    hoverImage: "/images/location-cove.jpg",
  },
  {
    slug: "bicycle-to-galle-fort",
    title: "Bicycle to Galle Fort at dawn",
    duration: "Half day",
    price: "$65 per person",
    season: "All year",
    tagline:
      "A slow morning ride along quiet coastal back-lanes and onto the coral ramparts before the heat arrives.",
    story: [
      "The inland lanes behind Thalpe wind past emerald rice paddies, coral-stone wells and whitewashed Dutch-period cottages before curving onto the lighthouse ramparts of Galle Fort.",
      "We ride out after an early coffee with a local historian — sixteen flat kilometres on cream coastal e-bikes — pausing at the morning fish market and a tucked-away Fort bakery before returning for a swim.",
      "The e-bikes smooth out every bridge and breeze, so anyone comfortable on a bicycle can join. Helmets, cold water and Fort pastries are included.",
    ],
    included: [
      "Cream step-through coastal e-bike, helmet and woven basket",
      "Hand-drawn coastal route map or private Fort historian guide",
      "King coconut and heritage coffee stop inside Galle Fort",
      "Optional house car pickup for you and the bicycles",
    ],
    image: "/images/exp-ebike.jpg",
    hoverImage: "/images/manor-today.jpg",
  },
  {
    slug: "cooking-with-veranda",
    title: "Cooking with Chef Dilani",
    duration: "4 hours",
    price: "$125 per person",
    season: "All year",
    tagline:
      "Roast spices in clay pots with Dilani in the garden kitchen, then sit down to eat under the vine pergola.",
    story: [
      "Chef Dilani leads the kitchen at Veranda. On Tuesdays and Thursdays she gives the late afternoon to six guests around the terracotta hearths in our outdoor courtyard.",
      "You start by picking curry leaves, pandan and bilimbi from the estate beds, then cook four coastal dishes together over coconut-husk embers: yellow crab or pumpkin curry, pol sambol ground on granite, smoky eggplant moju and treacle curd.",
      "Linen aprons, hand-printed recipe cards and wine or chilled botanical mocktails are included. Children over ten are welcome.",
    ],
    included: [
      "Guided spice-garden walk and morning ingredient prep with Chef Dilani",
      "Hands-on cooking in seasoned clay pots over coconut-wood embers",
      "Four-course courtyard feast with wine or fresh island juices",
      "Hand-printed linen-bound recipe cards to bring home",
    ],
    image: "/images/exp-cooking.jpg",
    hoverImage: "/images/dining-lunu.jpg",
  },
  {
    slug: "sunrise-yoga-on-the-roof",
    title: "Sunrise yoga on the roof",
    duration: "1 hour",
    price: "Included in stay",
    season: "All year, daily at 6.30am",
    tagline:
      "Every morning at six-thirty on the coral-lime roof terrace. Mats are laid out, nobody rushes, the sea wakes below.",
    story: [
      "Kavindi teaches a slow, breath-led hour suited both to beginners and to guests with a daily practice. The pale limestone roof terrace looks straight east toward Koggala and catches the first amber light over the palms.",
      "Woven cotton mats, cork blocks and cool lime-leaf towels wait upstairs. Hot ginger-lemongrass infusion and orchard fruit are poured downstairs afterwards.",
      "Private one-to-one sessions at sunrise or dusk can also be arranged through reception.",
    ],
    included: [
      "Complimentary for all staying guests — simply walk up",
      "Organic woven cotton yoga mats, cork blocks and bolsters",
      "Warm island ginger, lemongrass and lime infusion afterwards",
      "Private rooftop sessions available on request",
    ],
    image: "/images/exp-yoga.jpg",
    hoverImage: "/images/panel-wellness.jpg",
  },
  {
    slug: "white-tea-estate-tasting",
    title: "Lowland white tea at Handunugoda",
    duration: "3 hours",
    price: "$85 per person",
    season: "All year",
    tagline:
      "Walk through mist-draped lowland tea bushes twenty minutes inland, taste virgin white tea and sit beneath the shade trees.",
    story: [
      "Handunugoda is a heritage coastal tea estate twenty minutes inland from Thalpe — one of the rare places on earth where tea grows near sea level alongside cinnamon and rubber.",
      "Our driver takes you in the morning for a private walk through the 19th-century wooden rolling factory and a slow tasting of seven single-estate infusions paired with warm palm-jaggery cake on the planter's veranda.",
      "Private chauffeur return transfer, guided walk and tasting are included. Sealed tins can be packed cleanly for your flight home.",
    ],
    included: [
      "Private return car and house driver from Seraia",
      "Guided estate walk and historic timber factory tour",
      "Seated tasting of seven single-estate teas including virgin white tea",
      "A tin of your preferred loose-leaf harvest to bring home",
    ],
    image: "/images/exp-tea.jpg",
    hoverImage: "/images/journal-bread.jpg",
  },
  {
    slug: "paddle-koggala-lagoon",
    title: "Paddle Koggala lagoon at dawn",
    duration: "Half day",
    price: "$75 per person",
    season: "All year",
    tagline:
      "Glide across mirror-still lagoon water past mangrove arches, bird sanctuaries and family cinnamon islands.",
    story: [
      "Fifteen minutes east of the house, Koggala Lake opens into quiet backwaters studded with tiny wooded islets where families still peel cinnamon bark by hand.",
      "We launch steady wooden kayaks at dawn when the wind drops to glass, pausing on a cinnamon island for freshly peeled spiced tea while purple herons and white egrets move through the mangroves.",
      "Transfers, kayaks, dry bags, binoculars and island refreshments are all arranged by our desk.",
    ],
    included: [
      "Return transfers to the quiet lagoon jetty",
      "Touring kayaks, dry bags, binoculars and local naturalist",
      "Cinnamon island landing with spiced tea and sweet coconut roti",
      "Cold towels and orchard fruit waiting on return",
    ],
    image: "/images/exp-kayak.jpg",
    hoverImage: "/images/location-cove.jpg",
  },
];

export function getExperienceBySlug(slug: string): ExperienceItem | undefined {
  return EXPERIENCES.find((e) => e.slug === slug);
}
