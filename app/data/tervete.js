// Content for the Odiseja case study.
// Sources: the team's journey maps (vault: 03 Define/Journey Maps.md, Smaply future-state map),
// the prototype test deck (2 Dec 2026), the client pitch to LVM (11 Dec 2026) and the zine.

export const APP_URL = "https://tervete-park.vercel.app";
export const ZINE_URL = "/projects/tervete/odiseja-zine.pdf";

export const C = {
  bg: "#FEFFDA",
  ink: "#21473A",
  lime: "#C5E17A",
  orange: "#E2672F",
  purple: "#6A51A2",
  teal: "#1C7F89",
  green: "#3C8C55",
};

// Feeling scale used by both maps: −2 (very frustrated) to +2 (delighted).

// The journey today: one map per persona, seven stages each.
export const STAGES_TODAY = [
  "Discover",
  "Plan",
  "Get there",
  "Arrive",
  "Find the way",
  "Explore the stories",
  "Leave",
];

export const TODAY = [
  {
    key: "olaf",
    name: "Olaf",
    who: "45, a dad from abroad with three kids (9, 6 and 2) and about two hours.",
    color: C.purple,
    steps: [
      {
        doing: "Looks for a park for kids",
        thinking: "Perfect for the kids!",
        feel: 1.5,
        word: "Excited",
        pain: null,
      },
      {
        doing: "Checks distances and facilities",
        thinking: "How far will we walk?",
        feel: -0.5,
        word: "Unsure",
        pain: "No distances, no changing rooms listed",
      },
      {
        doing: "Hires a car",
        thinking: "Wish the driver spoke English.",
        feel: 0,
        word: "Neutral",
        pain: "Language with drivers",
      },
      {
        doing: "Arrives with three kids",
        thinking: "Two hours. Let's go.",
        feel: 1,
        word: "Positive",
        pain: "Kids run off",
      },
      {
        doing: "Looks for the characters",
        thinking: "How do we get there?",
        feel: -1.5,
        word: "Stressed",
        pain: "No time or distance on signs",
      },
      {
        doing: "Makes up stories to keep the kids going",
        thinking: "They're exhausted.",
        feel: -2,
        word: "Very frustrated",
        pain: "Storyboards only in Latvian",
      },
      {
        doing: "Leaves early",
        thinking: "We missed the best bits.",
        feel: -1,
        word: "Frustrated",
        pain: "Overwhelmed, writes a bad review",
      },
    ],
  },
  {
    key: "mariah",
    name: "Mariah",
    who: "29, from Germany, planning a day out for a group of friends.",
    color: C.orange,
    steps: [
      {
        doing: "Scrolls Instagram for ideas",
        thinking: "Is it worth a day?",
        feel: 0,
        word: "Neutral",
        pain: "The park is invisible online",
      },
      {
        doing: "Plans the group trip",
        thinking: "Every page, a different price.",
        feel: -2,
        word: "Very frustrated",
        pain: "No single source, no package",
      },
      {
        doing: "Rents a car for the group",
        thinking: "Getting expensive.",
        feel: -1.5,
        word: "Stressed",
        pain: "No affordable transport",
      },
      {
        doing: "Looks for adult activities",
        thinking: "Anything for adults?",
        feel: 0,
        word: "Neutral",
        pain: "Doesn't know what to expect",
      },
      {
        doing: "Plans the group's route",
        thinking: "Where do we start?",
        feel: -0.5,
        word: "Unsure",
        pain: "A disorganised visit",
      },
      {
        doing: "Walks the trails, takes photos",
        thinking: "What do these mean?",
        feel: 0.5,
        word: "Hopeful",
        pain: "Little for adults",
      },
      {
        doing: "Adds up the costs",
        thinking: "Was it worth it?",
        feel: -1,
        word: "Frustrated",
        pain: "A disjointed trip",
      },
    ],
  },
  {
    key: "emma",
    name: "Emma",
    who: "18, an exchange student from the US, on a budget, with her cohort.",
    color: C.green,
    steps: [
      {
        doing: "Hears about it from friends",
        thinking: "Barely see it online.",
        feel: 0.5,
        word: "Hopeful",
        pain: "Little online presence",
      },
      {
        doing: "Checks her budget",
        thinking: "Hope the ticket covers it.",
        feel: 0,
        word: "Neutral",
        pain: "Tight budget",
      },
      {
        doing: "Travels with her cohort",
        thinking: "Finally outside Riga.",
        feel: 1,
        word: "Positive",
        pain: null,
      },
      {
        doing: "Pays, gets a paper map",
        thinking: "This costs extra too?",
        feel: -0.5,
        word: "Unsure",
        pain: "Extra fees inside",
      },
      {
        doing: "Uses the LVM geo map",
        thinking: "Where are we?",
        feel: -1.5,
        word: "Stressed",
        pain: "Can't find herself on the map",
      },
      {
        doing: "Walks past storyboards",
        thinking: "Is this only for kids?",
        feel: -1.5,
        word: "Stressed",
        pain: "Can't read the story",
      },
      {
        doing: "Goes home",
        thinking: "A free park next time.",
        feel: -1,
        word: "Frustrated",
        pain: "Lost her cohort on the way",
      },
    ],
  },
];

// The journey with ODISEJA: Olaf again, from the team's future-state map.
export const FUTURE = [
  {
    key: "olaf-future",
    name: "Olaf, with ODISEJA",
    who: "Three kids, two hours, the Fairytale Forest route.",
    color: C.ink,
    stages: [
      "Plan the route",
      "Get the book",
      "Choose a route",
      "Find the next chapter",
      "Scan and collect",
      "Take a break",
      "Finish the route",
      "Share the photos",
      "Plan the next visit",
    ],
    steps: [
      {
        doing: "Compares routes at home: distances, changing rooms",
        thinking: "Can we do this in two hours with a toddler?",
        feel: 1,
        word: "Happy",
        channels: ["App"],
      },
      {
        doing: "Sees an English banner, buys the Sticker Book with the tickets",
        thinking: "The English signs make this easier.",
        feel: 1,
        word: "Happy",
        channels: ["Welcome desk", "Sticker book", "Paper map"],
      },
      {
        doing: "Picks the 2-hour Fairytale Forest route, stroller-friendly",
        thinking: "It shows where the stickers are and how long it takes.",
        feel: 1,
        word: "Happy",
        channels: ["App", "Paper map"],
      },
      {
        doing: "Follows 'you are here' and the numbers on the map",
        thinking: "No guessing games this time.",
        feel: 1,
        word: "Happy",
        channels: ["App", "Paper map"],
      },
      {
        doing: "The kids scan the book, a sticker comes out",
        thinking: "They're completely absorbed.",
        feel: 2,
        word: "Delighted",
        channels: ["Sticker book", "Sticker post"],
      },
      {
        doing: "Finds the nearest changing room, stops at a photobooth",
        thinking: "Quick, before the toddler gets fussy.",
        feel: 1,
        word: "Happy",
        channels: ["App", "Photobooth"],
      },
      {
        doing: "Last stop: \u201cSprīdītis made it home, and so did you.\u201d",
        thinking: "The kids aren't exhausted or crying.",
        feel: 2,
        word: "Delighted",
        channels: ["App", "Sticker book"],
      },
      {
        doing: "Downloads the photobooth pictures in the car",
        thinking: "A keepsake of our day.",
        feel: 2,
        word: "Delighted",
        channels: ["App", "Social media"],
      },
      {
        doing: "The kids flip through the book at home",
        thinking: "We missed the giant's trail. Next summer.",
        feel: 2,
        word: "Delighted",
        channels: ["Sticker book", "App"],
      },
    ],
  },
];

// The story, mapped onto real places in the park (from the zine).
export const CHAPTERS = [
  ["Off into the wide world!", "Main entrance", 1],
  ["Catch the wind!", "Mother Wind's Hill", 25],
  ["Why is it so quiet?", "Old Pine Park", 26],
  ["The forest's gift", "Mother Forest's Kingdom", 9],
  ["Friends in tall hats", "Dwarfs' Village", 4],
  ["A grumpy host", "Stingy's Hut", 12],
  ["Knock, knock!", "Stingy's Hut", 12],
  ["Wanted: a brave hero", "King of the Forest", 11],
  ["A dance in the dark", "King of the Forest", 11],
  ["A witch in the bushes!", "Witch's Grove", 10],
  ["Little swan, move your feet!", "Swans' Bridge", 27],
  ["Home sweet home", "Iršu Garden", 16],
];

// Design decisions in the web app. "from" says where the reason came from.
export const APP_DECISIONS = [
  {
    title: "A web app that opens in the browser",
    what: "It opens from a link. There is nothing to install and no account to create.",
    why: "Visitors don't want to download an app for one day out or use up phone storage at the gate. A tourism professional in our test raised this first.",
    from: "Prototype test",
  },
  {
    title: "A language choice on the first screen",
    what: "The first screen asks one thing: English, Latviešu or Lietuvių. The whole story follows that choice.",
    why: "46% of trail visitors come from abroad, and the park's signs and storyboards are mostly in Latvian.",
    from: "Field trip",
  },
  {
    title: "The map as the first screen",
    what: "The app opens on the park map. Making a route is optional.",
    why: "In the first version, planning came first. Testers got stuck choosing things they hadn't seen yet, like the sticker book, so we changed the order.",
    from: "Prototype test",
    flow: {
      before: [
        "Open",
        "Plan my visit",
        "Pick a route",
        "Land on the map",
        "Start walking",
      ],
      after: ["Open", "Explore the park", "Make a route, if you want"],
    },
  },
  {
    title: "Walking times on every stop",
    what: "Each story stop shows how many minutes away it is and its number on the paper map.",
    why: "The park's signposts give place names only. \u201cHow far will we walk?\u201d was Olaf's question, and two of us got lost on the field trip.",
    from: "Journey map",
  },
  {
    title: "Transparent prices",
    what: "You enter your time, who's coming and whether you're driving, and the app adds up tickets, books and parking. Each route card shows its time, price, number of stickers and how much of the park it covers.",
    why: "\u201cEvery page, a different price.\u201d In the test, parents also said the park feels like paying for everything separately.",
    from: "Journey map + test",
  },
  {
    title: "Facilities on the same map",
    what: "Filters for toilets, food, the little train, picnic spots and parking, shown on the same map as the story.",
    why: "With a two-year-old, finding a changing room matters. Today the park gives no information about them.",
    from: "Persona",
  },
  {
    title: "Separate roles for the phone and the book",
    what: "The app plans and guides. Collecting happens on paper, at the sticker post. The app has no game in it.",
    why: "Parents bring kids to the forest to get away from screens. In the test, parents navigated and kids ran to the next sticker without being told to.",
    from: "Prototype test",
  },
  {
    title: "A record of the visit",
    what: "\u201cMy visit\u201d shows where you went, the chapters you missed and how much of the park you've seen.",
    why: "Kids in the test wanted to come back for the stickers they were missing.",
    from: "Prototype test",
  },
  {
    title: "One visual style for the app, the book and the map",
    what: "The same forest greens, characters and stop numbers on every touchpoint, with plain, large type.",
    why: "The three parts should read as one service. Testers described the style as \u201ccartoon, but not childish\u201d.",
    from: "Prototype test",
  },
];

// The three personas (vault: 03 Define/Personas).
export const PERSONAS = [
  {
    name: "Olaf",
    age: 45,
    who: "An entrepreneur travelling with three kids, aged 9, 6 and 2.",
    wants: [
      "The kids to meet the characters in the park",
      "A good visit in 2–3 hours",
    ],
    pains: [
      "No time or distance on trails",
      "No information on changing rooms",
      "Kids running off, getting tired",
    ],
    color: "#6A51A2",
  },
  {
    name: "Mariah",
    age: 29,
    who: "A consultant from Germany, planning a trip for a group of friends.",
    wants: ["A good nature park", "Photos to share"],
    pains: [
      "No single source of information",
      "No packages, no transport",
      "The park is hard to find online",
    ],
    color: "#E2672F",
  },
  {
    name: "Emma",
    age: 18,
    who: "An exchange student from the US, visiting with her cohort on a budget.",
    wants: ["To learn the park's story", "Time with her friends"],
    pains: [
      "Can't find herself on the map",
      "Storyboards she can't read",
      "Extra fees inside",
    ],
    color: "#3C8C55",
  },
];

export const NEXT_FIXES = [
  "GPS check-in, so nobody has to tap \u201cI'm here\u201d",
  "A buzz at each stop, so the phone stays in a pocket",
  "Maps that work offline",
  "Big, bold station names that match the signs",
  "One numbering system across book, map, signs and app",
  "Fix the crash when zooming out",
];

export const ROADMAP = [
  ["Today", "Decide", "Approve the 2027 pilot", "Then: share visitor data"],
  [
    "’27",
    "Pilot",
    "Book + app story route · 12 stations",
    "Proof: families finish it",
  ],
  [
    "’29",
    "Seasons",
    "Seasonal books and app routes · Lithuanian",
    "Proof: visitors return",
  ],
  [
    "’31",
    "Audiences",
    "Books by age · digital badges",
    "Proof: every age joins in",
  ],
  [
    "’36",
    "Platform",
    "Artist editions · other LVM sites",
    "Vision: the home of Sprīdītis",
  ],
];

// The character sticker for each chapter, in chapter order (from the pitch).
export const CHARACTERS = [
  ["01-spriditis", "Sprīdītis"],
  ["02-mother-wind", "Mother Wind"],
  ["03-lutausis", "Lutausis the giant"],
  ["04-mother-forest", "Mother Forest"],
  ["05-dwarfs", "The dwarfs"],
  ["06-stingy", "Stingy"],
  ["07-old-man", "The old man in grey"],
  ["08-king-goldie", "The king and Princess Goldie"],
  ["09-devil", "The devil"],
  ["10-witch", "The witch"],
  ["11-swan", "The magic swan"],
  ["12-annele", "Annele"],
];

// Quotes from the prototype test.
export const EVIDENCE = [
  [
    "The book is for stickers and the application is for navigation.",
    "Katrina, parent of two",
    "lime",
  ],
  [
    "\u201cWould you want to come back to get all the stickers?\u201d \u201cYeah. I would.\u201d",
    "A child, when we asked",
    "cream",
  ],
  [
    "I used the colors mainly. I didn't really pay attention to the numbers.",
    "Amber, adult visitor",
    "lilac",
  ],
  [
    "We have a goal, we have to go there. There's going to be a sticker.",
    "Group session with parents",
    "lime",
  ],
  [
    "I'm not leaving here without all the stickers… to bring me back, it would have to be a different book.",
    "Amber, adult visitor",
    "cream",
  ],
  [
    "It's easier for the park… it doesn't take too much resources, too much staff.",
    "Rosanna, visitor from Italy",
    "lilac",
  ],
];

// Co-creation workshop data (vault: 02 Discover/Workshop Results.md and Workshop Activities/).
// Votes and notes are counted from the photos of the boards.
export const INVESTORS = [
  ["Marketing", 795],
  ["Navigation", 775],
  ["Storytelling", 740],
];

// Priority voting: [moment, journey stage, board, votes]. Only the three most-voted notes
// of the worst-experience board were recorded.
export const VOTES = [
  ["An easy map to navigate", "Arrival", "best", 3],
  ["Locals don't recommend it", "Discovery", "worst", 3],
  ["Clean restrooms", "Arrival", "best", 2],
  ["Activities for adults", "Exploration", "best", 2],
  ["Everything is closed", "Arrival", "worst", 2],
  ["The map is too hard to read", "Exploration", "worst", 2],
  ["Nice, polite staff", "Arrival", "best", 1],
  ["Secluded, but close to the city", "Discovery", "best", 1],
  ["Looks good on social media", "Discovery", "best", 1],
  ["Audio guide", "Exploration", "best", 1],
  ["Friendly prices", "Exploration", "best", 1],
  ["Not too crowded", "Exploration", "best", 1],
];

// The 30 notes on the best-experience board, grouped by theme: [theme, notes, votes].
export const THEMES = [
  ["Facilities and service", 10, 3],
  ["Story and interpretation", 4, 1],
  ["Activities and audiences", 4, 2],
  ["Setting and company", 4, 2],
  ["Wayfinding and information", 3, 3],
  ["Price", 3, 1],
  ["Online presence", 2, 1],
];

// Notes on the best-experience board, by journey stage.
export const STAGE_NOTES = [
  ["Discovery", 6],
  ["Arrival", 9],
  ["Exploration", 15],
];

// Financial feasibility, from the pitch. Based on 166,700 visitors a year and €1.46 net per book.
export const SPLIT = [
  ["VAT", 0.52],
  ["Print", 1.01],
  ["Net", 1.46],
];
export const SCENARIOS = [
  ["2% adoption", "3,334 books a year", 5972, 3248],
  ["5% target", "8,335 books a year", 27892, 25168],
  ["8% high", "13,336 books a year", 49813, 47089],
];

// "The road to leadership": three destinations, each built on one thing LVM can borrow.
export const LEADERS = [
  ["Santa Claus Village", "Story", "600K", "visitors a year"],
  ["Liseberg", "Season", "≈15%", "more visitors at Christmas"],
  ["Tivoli", "Reach", "1.4M", "international visitors"],
];
