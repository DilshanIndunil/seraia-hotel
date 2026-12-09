export const DINING_DATA = {
  venues: [
    {
      name: "Veranda",
      image: "/images/dining-lunu.jpg",
      story:
        "Veranda is our restaurant in the old vaulted spice house, with tall arched doors folded wide to the frangipani garden. Chef Dilani cooks what the south coast gives her each morning: yellowfin and reef fish from Galle harbour, heirloom vegetables from our beds and neighbouring smallholders, and coastal spices roasted fresh over embers.",
      hours: [
        { label: "Breakfast", value: "7.30 to 11, daily" },
        { label: "Dinner", value: "7.00 to 10.30, Wednesday to Monday" },
        { label: "Sunday long lunch", value: "12.30 to 4, November to April" },
      ],
    },
    {
      name: "The Salt Pergola",
      image: "/images/dining-roof.jpg",
      story:
        "By day the bar sits beneath the woven reed pergola beside the twenty-metre salt pool; an hour before sunset it moves up to the coral-lime roof. Small-batch Ceylon arrack with crushed ginger and lime, coastal botanical tonics, natural wines and crisp small plates until late.",
      hours: [
        { label: "Drinks & light plates", value: "12 to midnight, daily" },
        { label: "Sunset hour", value: "One hour before dusk, on the roof" },
      ],
    },
    {
      name: "Breakfast",
      image: "/images/courtyard-table.jpg",
      story:
        "Included in every direct stay. Crisp coconut hoppers, sourdough straight from the courtyard brick oven, orchard papaya and mango, buffalo curd with kithul treacle, eggs cooked as you wish and Ceylon single-estate tea until eleven. Nobody has ever been rushed.",
      hours: [
        { label: "Courtyard veranda", value: "7.30 to 11, daily" },
        { label: "On your terrace", value: "Tell reception the evening before" },
      ],
    },
  ],
  sampleMenu: {
    starters: [
      {
        name: "Garden heirloom tomatoes, cold-pressed coconut oil, Hambantota sea salt",
        price: "$14",
      },
      {
        name: "Chargrilled Galle harbour prawns, curry-leaf butter & burnt lime",
        price: "$22",
      },
      {
        name: "Young jackfruit & toasted coconut croquettes, tamarind glaze",
        price: "$15",
      },
      {
        name: "Warm wood-oven sourdough, smoked reef fish pâté, pickled bilimbi",
        price: "$17",
      },
    ],
    mains: [
      {
        name: "Lagoon mud crab curry for two, roast paan & hand-ground pol sambol",
        price: "$86",
      },
      {
        name: "Whole line-caught red snapper, banana-leaf roasted with lemongrass",
        price: "$36",
      },
      {
        name: "Slow-braised spiced mutton, charred eggplant moju, red heirloom rice",
        price: "$34",
      },
      {
        name: "Black-pepper & cashew garden vegetable curry, crisp hoppers",
        price: "$25",
      },
    ],
    desserts: [
      {
        name: "Buffalo curd, aged Kithul palm treacle & toasted sesame",
        price: "$11",
      },
      {
        name: "Cinnamon-leaf & roasted cashew tart, vanilla bean cream",
        price: "$13",
      },
      {
        name: "Passionfruit & green cardamom sorbet",
        price: "$10",
      },
      {
        name: "Single-estate dark Ceylon chocolate mousse, sea salt",
        price: "$12",
      },
    ],
  },
} as const;

export const WELLNESS_DATA = {
  treatments: [
    { name: "Seraia Abhyanga warm-oil massage", detail: "60 / 90 min", price: "$115 / $160" },
    { name: "Deep coastal restoration massage", detail: "60 / 90 min", price: "$125 / $170" },
    { name: "After-sun aloe & sandalwood cool wrap", detail: "45 min", price: "$90" },
    { name: "Botanical facial with white tea & gotu kola", detail: "60 min", price: "$120" },
    { name: "Limestone bathhouse herbal steam ritual for two", detail: "90 min", price: "$245" },
    { name: "Private sunrise or sunset roof yoga", detail: "60 min", price: "$85" },
  ],
  places: [
    {
      name: "The cistern bathhouse",
      image: "/images/panel-wellness.jpg",
      description:
        "A vaulted pale limestone thermal plunge and herbal steam room in the 1824 rainwater cistern, booked privately by the hour so it is always yours.",
    },
    {
      name: "Garden treatment suites",
      image: "/images/wellness-treatment.jpg",
      description:
        "Two whitewashed coral-stone suites shaded by palms, with wide timber doors open to birdsong and warm coastal breeze.",
    },
    {
      name: "The salt-water pool",
      image: "/images/wellness-pool.jpg",
      description:
        "Twenty metres long, gently salted, shaded by frangipani at one end and open to the sky from seven in the morning.",
    },
    {
      name: "Sunrise roof yoga",
      image: "/images/exp-yoga.jpg",
      description:
        "Every morning at six-thirty on the east-facing coral-lime roof terrace, included in every direct stay.",
    },
  ],
} as const;

export const GATHERINGS_DATA = {
  formats: [
    {
      title: "Weddings",
      description:
        "A ceremony under the rain trees, dinner beneath a hundred tapers in the walled courtyard and music under the stars until late. We host one wedding a month from November to April.",
      specs: [
        { label: "Guests", value: "Up to 80" },
        { label: "Season", value: "November to April" },
        { label: "Stay", value: "All 22 rooms, 3 nights" },
      ],
    },
    {
      title: "The whole house",
      description:
        "All twenty-two rooms, the twenty-metre pool, Chef Dilani's kitchen and our entire team for a milestone family week or a quiet leadership retreat. No other guests on the grounds.",
      specs: [
        { label: "Sleeps", value: "Up to 46 guests" },
        { label: "Minimum", value: "3 nights" },
        { label: "From", value: "$10,400 a night" },
      ],
    },
    {
      title: "Long-table dinners",
      description:
        "One single Burma teak table for forty beneath the courtyard arches, a menu written with Dilani that week, coastal seafood and curated wines. For birthdays, launches and no reason at all.",
      specs: [
        { label: "Guests", value: "12 to 40" },
        { label: "When", value: "Any evening" },
        { label: "From", value: "$135 a head" },
      ],
    },
  ],
  goodToKnow: [
    { label: "Reply", value: "Within 48 hours" },
    { label: "Deposit", value: "25 percent holds the dates" },
    { label: "Host & planner", value: "Anushka coordinates every gathering" },
    { label: "Music", value: "Acoustic or vinyl until 1am in the courtyard" },
  ],
} as const;

export const GALLERY_PHOTOS = [
  { image: "/images/hero-home.jpg", caption: "Morning light in the main manor salon", orientation: "landscape" as const },
  { image: "/images/exp-sailing.jpg", caption: "Calm swell off Thalpe reef at nine", orientation: "portrait" as const },
  { image: "/images/courtyard-table.jpg", caption: "Breakfast laid under the frangipani pergola", orientation: "landscape" as const },
  { image: "/images/exp-cooking.jpg", caption: "Curry leaves and clay pots in the outdoor kitchen", orientation: "portrait" as const },
  { image: "/images/room-terrace-int.jpg", caption: "Terrace Room — Belgian linen and Burma teak louvres", orientation: "portrait" as const },
  { image: "/images/panel-wellness.jpg", caption: "The limestone cistern bathhouse at dawn", orientation: "landscape" as const },
  { image: "/images/exp-yoga.jpg", caption: "Six-thirty on the coral-lime roof terrace", orientation: "portrait" as const },
  { image: "/images/room-pool-villa.jpg", caption: "Private plunge pool shaded by frangipani walls", orientation: "landscape" as const },
  { image: "/images/manor-today.jpg", caption: "The 1824 facade after three years of lime restoration", orientation: "portrait" as const },
  { image: "/images/exp-ebike.jpg", caption: "Cream coastal bicycle by the coral ramparts", orientation: "portrait" as const },
  { image: "/images/dining-lunu.jpg", caption: "Veranda, set inside the old vaulted spice house", orientation: "portrait" as const },
  { image: "/images/exp-tea.jpg", caption: "Lowland white tea tasting twenty minutes inland", orientation: "portrait" as const },
  { image: "/images/gatherings-courtyard.jpg", caption: "The colonnade table lit for eighty at dusk", orientation: "landscape" as const },
  { image: "/images/exp-kayak.jpg", caption: "Mirror water on Koggala lagoon at dawn", orientation: "portrait" as const },
  { image: "/images/location-cove.jpg", caption: "Natural coral reef pools five minutes from our gate", orientation: "landscape" as const },
];

export const ABOUT_DATA = {
  heroImage: "/images/manor-today.jpg",
  heroCaption:
    "The 1824 facade in Thalpe after three years of hand-slaked coral-lime restoration.",
  chapters: [
    {
      heading: "The house",
      paragraphs: [
        "Built in 1824 as a spice-merchant's coastal residence, inhabited for a century and a half and quiet for thirty years before us. We bought the derelict walauwa in 2017 with half its terracotta roof slipped and an old frangipani tree leaning straight across the inner courtyard.",
        "We restored it with hand-slaked coral lime, reclaimed Burma teak and southern sandstone — adding nothing the house did not already recognise, and building the colonnade around the frangipani tree.",
      ],
    },
    {
      heading: "The way we run it",
      paragraphs: [
        "Small on purpose. Breakfast runs until eleven, nobody reserves sun-loungers at dawn and the people welcoming you on the veranda are the family who restored the walls.",
        "We know the reef tides, the Fort bakers and the back-lane tea planters, and we share them freely.",
      ],
    },
    {
      heading: "The coast",
      paragraphs: [
        "The southern coral shelf and Koggala wetlands are fragile. Monsoon rain from our roofs fills the underground 1824 cistern, the estate beds supply our kitchen and our botanical oils are pressed ten minutes inland. We prefer fewer guests who stay longer.",
      ],
    },
  ],
  team: [
    {
      name: "Anushka Fernando",
      role: "Owner, host & gatherings",
      bio: "Grew up inside Galle Fort; oversees every stay, wedding and detail in the rooms.",
      image: "/images/team-founders.jpg",
    },
    {
      name: "Devinda Fernando",
      role: "Owner, restoration & gardens",
      bio: "Architect-trained steward of the 1824 walls, the cistern and the frangipani orchard.",
      image: "/images/manor-today.jpg",
    },
    {
      name: "Dilani Perera",
      role: "Head Chef at Veranda",
      bio: "Cooks exclusively from the Galle morning harbour catch and southern smallholders.",
      image: "/images/team-chef.jpg",
    },
  ],
  sustainability: [
    {
      title: "Rainwater",
      body: "Monsoon rain from our clay-tiled roofs fills the restored 1824 underground cistern, watering the gardens and cooling the bathhouse.",
    },
    {
      title: "Food",
      body: "Our spice beds, neighbouring organic smallholders and the Galle day-boats. Almost nothing on the menu has ever flown.",
    },
    {
      title: "Energy",
      body: "Discreet solar arrays on the carriage wing, silent heat-recovery units and deep timber eaves that do most of the cooling naturally.",
    },
    {
      title: "People",
      body: "Sixteen of us, every single person from Galle and the southern coast, employed year-round on salaried contracts through both seasons.",
    },
  ],
} as const;

export const NEARBY_PLACES = [
  {
    name: "Mihiripenna Reef Pool",
    category: "Reef swim",
    time: "5 min walk",
    note: "Hand-carved coral rock pools calm enough for morning swims at low tide.",
  },
  {
    name: "Dalawella Turtle Cove",
    category: "Beach",
    time: "8 min walk",
    note: "Protected outer reef where green sea turtles graze close to shore.",
  },
  {
    name: "Galle Fort Ramparts",
    category: "UNESCO town",
    time: "12 min drive",
    note: "17th-century coral bastions, lighthouse walk, bookshops and bakeries.",
  },
  {
    name: "Yatagala Rock Monastery",
    category: "Heritage",
    time: "15 min bike",
    note: "2,300-year-old boulder temple hidden among paddy fields just inland.",
  },
  {
    name: "Handunugoda Tea Estate",
    category: "White tea",
    time: "20 min drive",
    note: "Historic lowland tea estate famous for untouched virgin white tea.",
  },
  {
    name: "Koggala Lake Islands",
    category: "Lagoon",
    time: "15 min tuk-tuk",
    note: "Glassy mangrove backwaters, bird islets and family cinnamon peelers.",
  },
] as const;
