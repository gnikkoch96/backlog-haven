type GameNote = {
  id: string;
  text: string;
  createdAt: string;
  rating?: number;
};

export type GameEntry = {
  id: string;
  title: string;
  platform: string;
  device: string;
  status: string;
  rating: number | null;
  notes: GameNote[];
  dateAdded: string;
  dateStarted: string | null;
  dateFinished: string | null;
  coverPath: string;
};

export const gameData: GameEntry[] = [
  {
    id: "elden-ring",
    title: "Elden Ring",
    platform: "PS5",
    device: "PS5",
    status: "Currently Playing",
    rating: null,
    notes: [
      {
        id: "elden-ring-note-1",
        text: "The road through Limgrave keeps pulling me away from the main path. Next time, explore the castle courtyard.",
        createdAt: "2026-11-09T21:00:00Z",
      },
      {
        id: "elden-ring-note-2",
        text: "Spent the first session clearing the Gatefront ruins and getting comfortable with guard counters.",
        createdAt: "2026-11-07T20:30:00Z",
        rating: 8.5,
      },
      {
        id: "elden-ring-note-3",
        text: "Found a shortcut through Stormveil that saves a long walk back from the last checkpoint.",
        createdAt: "2026-11-12T02:15:00Z",
      },
      {
        id: "elden-ring-note-4",
        text: "Finally beat Margit after switching to a lighter load. Dodging felt much more reliable.",
        createdAt: "2026-11-23T23:00:00Z",
        rating: 9.3,
      },
    ],
    dateAdded: "2026-11-06",
    dateStarted: "2026-11-07",
    dateFinished: null,
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg",
  },
  {
    id: "persona-5-royal",
    title: "Persona 5 Royal",
    platform: "NS",
    device: "NS",
    status: "Completed",
    rating: 9.5,
    notes: [
      {
        id: "persona-5-royal-note-1",
        text: "Finished my second run. The soundtrack and the quiet evenings at Leblanc are what I’ll remember.",
        createdAt: "2026-11-08T21:00:00Z",
      },
      {
        id: "persona-5-royal-note-2",
        text: "Tried to spend more evenings with confidants this time around.",
        createdAt: "2026-11-02T20:30:00Z",
      },
      {
        id: "persona-5-royal-note-3",
        text: "The palace music has been stuck in my head since yesterday.",
        createdAt: "2026-11-04T02:15:00Z",
        rating: 9.2,
      },
      {
        id: "persona-5-royal-note-4",
        text: "Managed to finish a palace early and had a few spare days for side stories.",
        createdAt: "2026-11-06T23:00:00Z",
      },
      {
        id: "persona-5-royal-note-5",
        text: "The last stretch was long, but the quieter scenes gave the ending room to land.",
        createdAt: "2026-11-08T19:45:00Z",
        rating: 9.6,
      },
    ],
    dateAdded: "2026-11-02",
    dateStarted: "2026-11-02",
    dateFinished: "2026-11-08",
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/coclf1.jpg",
  },
  {
    id: "hollow-knight",
    title: "Hollow Knight",
    platform: "PC",
    device: "SD",
    status: "Completed",
    rating: 9.2,
    notes: [
      {
        id: "hollow-knight-note-1",
        text: "Finding a bench after a long stretch of unexplored tunnels was such a relief.",
        createdAt: "2026-10-30T21:00:00Z",
      },
      {
        id: "hollow-knight-note-2",
        text: "Bought the compass and finally stopped walking in circles around Greenpath.",
        createdAt: "2026-10-27T20:30:00Z",
        rating: 8.8,
      },
      {
        id: "hollow-knight-note-3",
        text: "Went back to the City of Tears just to listen to the rain for a while.",
        createdAt: "2026-11-03T02:15:00Z",
        rating: 9.4,
      },
    ],
    dateAdded: "2026-10-25",
    dateStarted: "2026-10-26",
    dateFinished: "2026-11-05",
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/cobfzp.jpg",
  },
  {
    id: "hades",
    title: "Hades",
    platform: "PC",
    device: "RA",
    status: "Currently Playing",
    rating: 8.8,
    notes: [
      {
        id: "hades-note-1",
        text: "The shield is finally clicking. Try another run with the Zeus boon.",
        createdAt: "2026-11-07T21:00:00Z",
      },
      {
        id: "hades-note-2",
        text: "The spear made the early rooms feel much easier to read.",
        createdAt: "2026-10-23T20:30:00Z",
        rating: 8.1,
      },
      {
        id: "hades-note-3",
        text: "Started taking a different keepsake each run to see what changes.",
        createdAt: "2026-10-27T02:15:00Z",
      },
      {
        id: "hades-note-4",
        text: "Lost a promising run in Elysium after spending all my gold too early.",
        createdAt: "2026-11-03T23:00:00Z",
      },
      {
        id: "hades-note-5",
        text: "Reached the final fight with the bow. The build felt much better once I stopped chasing every upgrade.",
        createdAt: "2026-11-16T19:45:00Z",
        rating: 9.1,
      },
    ],
    dateAdded: "2026-10-21",
    dateStarted: "2026-10-23",
    dateFinished: null,
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/cob9kr.jpg",
  },
  {
    id: "celeste",
    title: "Celeste",
    platform: "NS",
    device: "NS",
    status: "Backlog",
    rating: null,
    notes: [
      {
        id: "celeste-note-1",
        text: "Saving this for a weekend with a good pair of headphones.",
        createdAt: "2026-10-18T21:00:00Z",
      },
    ],
    dateAdded: "2026-10-18",
    dateStarted: null,
    dateFinished: null,
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/cob9dh.jpg",
  },
  {
    id: "shadow-of-the-colossus",
    title: "Shadow of the Colossus",
    platform: "PS2",
    device: "PS2",
    status: "Completed",
    rating: 9.4,
    notes: [
      {
        id: "shadow-of-the-colossus-note-1",
        text: "Riding across the plains between battles was my favorite part.",
        createdAt: "2025-10-28T21:00:00Z",
      },
      {
        id: "shadow-of-the-colossus-note-2",
        text: "The third colossus fight finally made sense once I stopped trying to rush the climb.",
        createdAt: "2025-10-14T20:30:00Z",
        rating: 9.2,
      },
    ],
    dateAdded: "2025-09-22",
    dateStarted: "2025-10-02",
    dateFinished: "2025-10-28",
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/co1ozz.jpg",
  },
  {
    id: "kingdom-hearts-ii",
    title: "Kingdom Hearts II",
    platform: "PS2",
    device: "PS2",
    status: "Completed",
    rating: 9.7,
    notes: [
      {
        id: "kingdom-hearts-ii-note-1",
        text: "Coming back to Twilight Town felt like visiting an old friend.",
        createdAt: "2025-10-22T21:00:00Z",
      },
      {
        id: "kingdom-hearts-ii-note-2",
        text: "The opening took its time, and I ended up enjoying the slower pace.",
        createdAt: "2025-10-20T20:30:00Z",
        rating: 8.8,
      },
      {
        id: "kingdom-hearts-ii-note-3",
        text: "Started swapping Drive Forms more often. Combat feels much less repetitive now.",
        createdAt: "2025-11-16T02:15:00Z",
      },
      {
        id: "kingdom-hearts-ii-note-4",
        text: "Saved right before the final fights so I can revisit them later.",
        createdAt: "2026-01-08T23:00:00Z",
        rating: 9.8,
      },
    ],
    dateAdded: "2025-09-20",
    dateStarted: "2025-10-19",
    dateFinished: "2026-01-08",
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/co30t1.jpg",
  },
  {
    id: "stardew-valley",
    title: "Stardew Valley",
    platform: "PC",
    device: "SD",
    status: "Currently Playing",
    rating: 9,
    notes: [
      {
        id: "stardew-valley-note-1",
        text: "The greenhouse is up. Plant the ancient fruit next session.",
        createdAt: "2026-11-25T21:00:00Z",
      },
      {
        id: "stardew-valley-note-2",
        text: "Redesigned the first crop patch around sprinklers and got my mornings back.",
        createdAt: "2026-09-20T20:30:00Z",
      },
      {
        id: "stardew-valley-note-3",
        text: "Spent most of the session fishing in the rain and finally filled a missing bundle slot.",
        createdAt: "2026-10-04T02:15:00Z",
        rating: 8.7,
      },
      {
        id: "stardew-valley-note-4",
        text: "Set up a small shed for preserves jars. The farm is starting to feel like mine.",
        createdAt: "2026-11-22T23:00:00Z",
        rating: 9.2,
      },
    ],
    dateAdded: "2026-09-12",
    dateStarted: "2026-09-14",
    dateFinished: null,
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/coa93h.jpg",
  },
  {
    id: "disco-elysium",
    title: "Disco Elysium",
    platform: "PC",
    device: "PC",
    status: "Backlog",
    rating: null,
    notes: [
      {
        id: "disco-elysium-note-1",
        text: "Set aside a quiet evening for this one.",
        createdAt: "2026-09-02T21:00:00Z",
      },
    ],
    dateAdded: "2026-09-02",
    dateStarted: null,
    dateFinished: null,
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/co1sfj.jpg",
  },
  {
    id: "dead-cells",
    title: "Dead Cells",
    platform: "PC",
    device: "RA",
    status: "Abandoned",
    rating: 7.3,
    notes: [
      {
        id: "dead-cells-note-1",
        text: "Enjoyed the movement, but put it down after a few runs.",
        createdAt: "2026-08-20T21:00:00Z",
      },
      {
        id: "dead-cells-note-2",
        text: "Found a fast weapon that made the first few rooms feel great.",
        createdAt: "2026-08-09T20:30:00Z",
        rating: 8,
      },
      {
        id: "dead-cells-note-3",
        text: "Tried a different route, but I still prefer shorter sessions with this one.",
        createdAt: "2026-08-16T02:15:00Z",
        rating: 7.2,
      },
    ],
    dateAdded: "2026-08-03",
    dateStarted: "2026-08-09",
    dateFinished: null,
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/co7jfv.jpg",
  },
  {
    id: "outer-wilds",
    title: "Outer Wilds",
    platform: "Xbox One",
    device: "XBX",
    status: "Completed",
    rating: 9.8,
    notes: [
      {
        id: "outer-wilds-note-1",
        text: "Left the last entry in the ship log for a rainy afternoon.",
        createdAt: "2026-06-17T21:00:00Z",
      },
      {
        id: "outer-wilds-note-2",
        text: "My first landing was a mess. I want to get comfortable with the ship before venturing farther.",
        createdAt: "2026-06-02T20:30:00Z",
      },
      {
        id: "outer-wilds-note-3",
        text: "Set aside a whole loop to follow one signal and came away with three new questions.",
        createdAt: "2026-06-05T02:15:00Z",
        rating: 9.1,
      },
      {
        id: "outer-wilds-note-4",
        text: "Started using the rumor map before each trip. It helps me pick a direction.",
        createdAt: "2026-06-12T23:00:00Z",
      },
      {
        id: "outer-wilds-note-5",
        text: "The last sequence stayed with me long after the credits.",
        createdAt: "2026-06-20T19:45:00Z",
        rating: 9.9,
      },
    ],
    dateAdded: "2026-05-14",
    dateStarted: "2026-06-02",
    dateFinished: "2026-06-20",
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/co65ac.jpg",
  },
  {
    id: "sekiro",
    title: "Sekiro: Shadows Die Twice",
    platform: "PS4",
    device: "PS5",
    status: "Backlog",
    rating: null,
    notes: [
      {
        id: "sekiro-note-1",
        text: "Looking forward to learning the deflect timing.",
        createdAt: "2026-04-02T21:00:00Z",
      },
      {
        id: "sekiro-note-2",
        text: "Put this near the top of the backlog for when I finish my current action game.",
        createdAt: "2026-04-05T20:30:00Z",
      },
    ],
    dateAdded: "2026-04-02",
    dateStarted: null,
    dateFinished: null,
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/co2a23.jpg",
  },
  {
    id: "cyberpunk-2077",
    title: "Cyberpunk 2077",
    platform: "PC",
    device: "PC",
    status: "Backlog",
    rating: null,
    notes: [
      {
        id: "cyberpunk-2077-note-1",
        text: "Try a stealth build in Night City.",
        createdAt: "2026-03-12T21:00:00Z",
      },
      {
        id: "cyberpunk-2077-note-2",
        text: "Leaving the expansion for later so I can spend time exploring the base game first.",
        createdAt: "2026-03-15T20:30:00Z",
      },
    ],
    dateAdded: "2026-03-12",
    dateStarted: null,
    dateFinished: null,
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/coaih8.jpg",
  },
  {
    id: "ori",
    title: "Ori and the Will of the Wisps",
    platform: "Xbox One",
    device: "XBX",
    status: "Completed",
    rating: 8.9,
    notes: [
      {
        id: "ori-note-1",
        text: "The escape sequences were worth replaying.",
        createdAt: "2026-02-15T21:00:00Z",
      },
      {
        id: "ori-note-2",
        text: "The first movement upgrade made revisiting earlier areas much more fun.",
        createdAt: "2026-01-31T20:30:00Z",
        rating: 8.4,
      },
      {
        id: "ori-note-3",
        text: "Went back for a few hidden pickups and found a route I missed the first time.",
        createdAt: "2026-02-12T02:15:00Z",
        rating: 9,
      },
    ],
    dateAdded: "2026-01-15",
    dateStarted: "2026-01-28",
    dateFinished: "2026-02-15",
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/cocjl7.jpg",
  },
  {
    id: "balatro",
    title: "Balatro",
    platform: "PC",
    device: "SD",
    status: "Currently Playing",
    rating: 8.6,
    notes: [
      {
        id: "balatro-note-1",
        text: "Still chasing a winning run with the green deck.",
        createdAt: "2026-12-02T21:00:00Z",
      },
      {
        id: "balatro-note-2",
        text: "Kept building around pairs while I learned how the shops work.",
        createdAt: "2025-12-26T20:30:00Z",
        rating: 8.1,
      },
      {
        id: "balatro-note-3",
        text: "Won a run by committing to one hand type and saving cash for the later shops.",
        createdAt: "2026-01-08T02:15:00Z",
        rating: 9,
      },
      {
        id: "balatro-note-4",
        text: "Tried a deck with fewer face cards and had to rethink my usual joker picks.",
        createdAt: "2026-02-14T23:00:00Z",
      },
      {
        id: "balatro-note-5",
        text: "Lost on the last blind again. Next time, leave room for a replacement joker.",
        createdAt: "2026-11-29T19:45:00Z",
        rating: 8.5,
      },
    ],
    dateAdded: "2025-12-25",
    dateStarted: "2025-12-26",
    dateFinished: null,
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/co9f4g.jpg",
  },
  {
    id: "portal-2",
    title: "Portal 2",
    platform: "PC",
    device: "PC",
    status: "Completed",
    rating: 9.3,
    notes: [
      {
        id: "portal-2-note-1",
        text: "Play the co-op campaign with a friend next time.",
        createdAt: "2025-10-17T21:00:00Z",
      },
      {
        id: "portal-2-note-2",
        text: "The early puzzles do a good job of getting me back into portal thinking.",
        createdAt: "2025-10-11T20:30:00Z",
        rating: 8.8,
      },
      {
        id: "portal-2-note-3",
        text: "The gel chambers were the part I most wanted to replay after finishing.",
        createdAt: "2025-10-17T02:15:00Z",
        rating: 9.5,
      },
    ],
    dateAdded: "2025-10-02",
    dateStarted: "2025-10-10",
    dateFinished: "2025-10-17",
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rs4.jpg",
  },
  {
    id: "undertale",
    title: "Undertale",
    platform: "PC",
    device: "PC",
    status: "Completed",
    rating: 8.7,
    notes: [
      {
        id: "undertale-note-1",
        text: "Kept the save file after the ending.",
        createdAt: "2025-09-12T21:00:00Z",
      },
      {
        id: "undertale-note-2",
        text: "Started reading every bit of dialogue after the Snowdin jokes won me over.",
        createdAt: "2025-09-08T20:30:00Z",
        rating: 8.8,
      },
    ],
    dateAdded: "2025-08-08",
    dateStarted: "2025-09-04",
    dateFinished: "2025-09-12",
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/cob1t2.jpg",
  },
  {
    id: "spiritfarer",
    title: "Spiritfarer",
    platform: "NS",
    device: "NS",
    status: "Backlog",
    rating: null,
    notes: [
      {
        id: "spiritfarer-note-1",
        text: "A good candidate for a slower-paced game.",
        createdAt: "2025-07-17T21:00:00Z",
      },
    ],
    dateAdded: "2025-07-17",
    dateStarted: null,
    dateFinished: null,
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/co2fe7.jpg",
  },
  {
    id: "control",
    title: "Control",
    platform: "PS4",
    device: "PS5",
    status: "Abandoned",
    rating: 7.5,
    notes: [
      {
        id: "control-note-1",
        text: "Loved the setting. Stopped halfway through the Research Sector.",
        createdAt: "2025-06-22T21:00:00Z",
      },
      {
        id: "control-note-2",
        text: "Spent a whole session reading documents around the Oldest House.",
        createdAt: "2025-06-12T20:30:00Z",
        rating: 8.3,
      },
      {
        id: "control-note-3",
        text: "The setting is still pulling me in, but the backtracking is wearing on me.",
        createdAt: "2025-06-19T02:15:00Z",
        rating: 7.1,
      },
    ],
    dateAdded: "2025-06-02",
    dateStarted: "2025-06-10",
    dateFinished: null,
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/co2evj.jpg",
  },
  {
    id: "god-of-war",
    title: "God of War",
    platform: "PS4",
    device: "PS4",
    status: "Completed",
    rating: 9.1,
    notes: [
      {
        id: "god-of-war-note-1",
        text: "The optional boat conversations made exploring the lake worthwhile.",
        createdAt: "2025-05-21T21:00:00Z",
      },
      {
        id: "god-of-war-note-2",
        text: "Spent some time practicing axe throws instead of rushing straight through combat.",
        createdAt: "2025-04-23T20:30:00Z",
        rating: 8.6,
      },
      {
        id: "god-of-war-note-3",
        text: "Explored more of the lake once the water level changed and picked up a few favors.",
        createdAt: "2025-05-09T02:15:00Z",
      },
      {
        id: "god-of-war-note-4",
        text: "Glad I left the final stretch for a single evening.",
        createdAt: "2025-05-26T23:00:00Z",
        rating: 9.3,
      },
    ],
    dateAdded: "2025-04-04",
    dateStarted: "2025-04-20",
    dateFinished: "2025-05-26",
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/cobkt6.jpg",
  },
  {
    id: "death-stranding",
    title: "Death Stranding",
    platform: "PS4",
    device: "PS4",
    status: "Backlog",
    rating: null,
    notes: [
      {
        id: "death-stranding-note-1",
        text: "Start when I have time for a longer first session.",
        createdAt: "2025-02-04T21:00:00Z",
      },
    ],
    dateAdded: "2025-02-04",
    dateStarted: null,
    dateFinished: null,
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/cocsvh.jpg",
  },
  {
    id: "red-dead-redemption-2",
    title: "Red Dead Redemption 2",
    platform: "Xbox One",
    device: "XBX",
    status: "Completed",
    rating: 9.6,
    notes: [
      {
        id: "red-dead-redemption-2-note-1",
        text: "Kept a separate save just for exploring the mountains.",
        createdAt: "2025-03-07T21:00:00Z",
      },
      {
        id: "red-dead-redemption-2-note-2",
        text: "Rode into Valentine at dawn and spent most of the session wandering around.",
        createdAt: "2025-01-10T20:30:00Z",
        rating: 9.1,
      },
      {
        id: "red-dead-redemption-2-note-3",
        text: "Sat by the campfire longer than I planned. Some of my favorite moments are in camp.",
        createdAt: "2025-02-02T02:15:00Z",
      },
      {
        id: "red-dead-redemption-2-note-4",
        text: "Finished the story and put a quiet ride through the mountains on my list for next time.",
        createdAt: "2025-03-11T23:00:00Z",
        rating: 9.7,
      },
    ],
    dateAdded: "2024-12-25",
    dateStarted: "2025-01-02",
    dateFinished: "2025-03-11",
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/co1q1f.jpg",
  },
  {
    id: "persona-4",
    title: "Shin Megami Tensei: Persona 4",
    platform: "PS2",
    device: "PS2",
    status: "Backlog",
    rating: null,
    notes: [
      {
        id: "persona-4-note-1",
        text: "Original PS2 copy. Looking forward to the small-town setting.",
        createdAt: "2024-10-18T21:00:00Z",
      },
      {
        id: "persona-4-note-2",
        text: "Set aside a memory card slot for when I start.",
        createdAt: "2024-10-23T20:30:00Z",
      },
    ],
    dateAdded: "2024-10-18",
    dateStarted: null,
    dateFinished: null,
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/co1u07.jpg",
  },
  {
    id: "jak-and-daxter",
    title: "Jak and Daxter: The Precursor Legacy",
    platform: "PS2",
    device: "PS2",
    status: "Completed",
    rating: 7.9,
    notes: [
      {
        id: "jak-and-daxter-note-1",
        text: "The seamless trip from the village to the beach still feels special.",
        createdAt: "2024-12-01T21:00:00Z",
      },
      {
        id: "jak-and-daxter-note-2",
        text: "Went back to the beach for the last few orbs. The controls felt better than I remembered.",
        createdAt: "2024-11-17T20:30:00Z",
        rating: 8.2,
      },
    ],
    dateAdded: "2024-11-10",
    dateStarted: "2024-11-12",
    dateFinished: "2024-12-01",
    coverPath:
      "https://images.igdb.com/igdb/image/upload/t_cover_big/co1w7q.jpg",
  },
];
