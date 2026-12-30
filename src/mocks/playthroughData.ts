import { GAME_STATUS } from "../constants/gameStatus";

export type PlaythroughStatus =
  | typeof GAME_STATUS.COMPLETED
  | typeof GAME_STATUS.ABANDONED;

export type PlaythroughNote = {
  id: string;
  text: string;
  createdAt: string;
  rating?: number;
};

export type PlaythroughEntry = {
  id: string;
  gameId: string;
  status: PlaythroughStatus;
  dateStarted: string;
  dateEnded: string;
  rating: number | null;
  notes: PlaythroughNote[];
};

// Sorted by dateEnded, newest first, to match the History feed.
export const playthroughData: PlaythroughEntry[] = [
  {
    id: "red-dead-redemption-2-playthrough-1",
    gameId: "red-dead-redemption-2",
    status: GAME_STATUS.COMPLETED,
    dateStarted: "2026-09-18",
    dateEnded: "2026-12-12",
    rating: 9.4,
    notes: [
      {
        id: "rdr2-playthrough-1-note-1",
        text: "The quiet camp moments made the ending hit even harder.",
        createdAt: "2026-12-12T20:15:00Z",
        rating: 9.4,
      },
    ],
  },
  {
    id: "dead-cells-playthrough-1",
    gameId: "dead-cells",
    status: GAME_STATUS.ABANDONED,
    dateStarted: "2026-11-16",
    dateEnded: "2026-11-25",
    rating: null,
    notes: [
      {
        id: "dead-cells-playthrough-1-note-1",
        text: "Fun combat, but I need a break from repeating the early runs.",
        createdAt: "2026-11-25T19:40:00Z",
      },
    ],
  },
  {
    id: "persona-5-royal-playthrough-2",
    gameId: "persona-5-royal",
    status: GAME_STATUS.COMPLETED,
    dateStarted: "2026-08-02",
    dateEnded: "2026-11-08",
    rating: 9.5,
    notes: [
      {
        id: "persona-5-royal-playthrough-2-note-1",
        text: "Finished my second run and spent more evenings with the Confidants.",
        createdAt: "2026-11-08T21:00:00Z",
        rating: 9.5,
      },
    ],
  },
  {
    id: "control-playthrough-1",
    gameId: "control",
    status: GAME_STATUS.ABANDONED,
    dateStarted: "2026-10-01",
    dateEnded: "2026-10-23",
    rating: 7.5,
    notes: [
      {
        id: "control-playthrough-1-note-1",
        text: "The Oldest House is fascinating, but I lost momentum around the middle.",
        createdAt: "2026-10-23T18:30:00Z",
        rating: 7.5,
      },
    ],
  },
  {
    id: "outer-wilds-playthrough-1",
    gameId: "outer-wilds",
    status: GAME_STATUS.COMPLETED,
    dateStarted: "2026-08-20",
    dateEnded: "2026-09-09",
    rating: 9.8,
    notes: [
      {
        id: "outer-wilds-playthrough-1-note-1",
        text: "I want to forget the discoveries and experience them again.",
        createdAt: "2026-09-09T22:10:00Z",
        rating: 9.8,
      },
    ],
  },
  {
    id: "god-of-war-playthrough-1",
    gameId: "god-of-war",
    status: GAME_STATUS.COMPLETED,
    dateStarted: "2026-07-29",
    dateEnded: "2026-08-21",
    rating: 9.1,
    notes: [
      {
        id: "god-of-war-playthrough-1-note-1",
        text: "The relationship between Kratos and Atreus carried the whole journey.",
        createdAt: "2026-08-21T20:00:00Z",
        rating: 9.1,
      },
    ],
  },
  {
    id: "hollow-knight-playthrough-1",
    gameId: "hollow-knight",
    status: GAME_STATUS.COMPLETED,
    dateStarted: "2026-06-20",
    dateEnded: "2026-07-17",
    rating: 9.2,
    notes: [
      {
        id: "hollow-knight-playthrough-1-note-1",
        text: "Exploring without knowing what was around the next corner was the best part.",
        createdAt: "2026-07-17T21:45:00Z",
        rating: 9.2,
      },
    ],
  },
  {
    id: "portal-2-playthrough-1",
    gameId: "portal-2",
    status: GAME_STATUS.COMPLETED,
    dateStarted: "2026-06-07",
    dateEnded: "2026-06-13",
    rating: 9.6,
    notes: [
      {
        id: "portal-2-playthrough-1-note-1",
        text: "The puzzles were clever, and the dialogue made every room memorable.",
        createdAt: "2026-06-13T19:20:00Z",
        rating: 9.6,
      },
    ],
  },
  {
    id: "shadow-of-the-colossus-playthrough-1",
    gameId: "shadow-of-the-colossus",
    status: GAME_STATUS.COMPLETED,
    dateStarted: "2026-05-14",
    dateEnded: "2026-05-25",
    rating: 9.0,
    notes: [
      {
        id: "shadow-of-the-colossus-playthrough-1-note-1",
        text: "The empty landscapes made each encounter feel weighty.",
        createdAt: "2026-05-25T20:05:00Z",
        rating: 9.0,
      },
    ],
  },
  {
    id: "undertale-playthrough-1",
    gameId: "undertale",
    status: GAME_STATUS.COMPLETED,
    dateStarted: "2026-04-03",
    dateEnded: "2026-04-10",
    rating: 8.8,
    notes: [
      {
        id: "undertale-playthrough-1-note-1",
        text: "The characters and small choices stayed with me after the credits.",
        createdAt: "2026-04-10T18:50:00Z",
        rating: 8.8,
      },
    ],
  },
  {
    id: "kingdom-hearts-ii-playthrough-1",
    gameId: "kingdom-hearts-ii",
    status: GAME_STATUS.COMPLETED,
    dateStarted: "2026-02-10",
    dateEnded: "2026-03-22",
    rating: 9.0,
    notes: [
      {
        id: "kingdom-hearts-ii-playthrough-1-note-1",
        text: "The boss fights and party members made the final stretch especially fun.",
        createdAt: "2026-03-22T21:30:00Z",
        rating: 9.0,
      },
    ],
  },
  {
    id: "persona-5-royal-playthrough-1",
    gameId: "persona-5-royal",
    status: GAME_STATUS.COMPLETED,
    dateStarted: "2025-08-12",
    dateEnded: "2025-12-18",
    rating: 9.2,
    notes: [
      {
        id: "persona-5-royal-playthrough-1-note-1",
        text: "My first run through the story; I missed plenty of Confidant scenes.",
        createdAt: "2025-12-18T20:30:00Z",
        rating: 9.2,
      },
    ],
  },
  {
    id: "ori-playthrough-1",
    gameId: "ori",
    status: GAME_STATUS.COMPLETED,
    dateStarted: "2025-10-02",
    dateEnded: "2025-10-15",
    rating: 8.9,
    notes: [
      {
        id: "ori-playthrough-1-note-1",
        text: "Beautiful art and music; the escape sequences took a few retries.",
        createdAt: "2025-10-15T19:10:00Z",
        rating: 8.9,
      },
    ],
  },
  {
    id: "jak-and-daxter-playthrough-1",
    gameId: "jak-and-daxter",
    status: GAME_STATUS.COMPLETED,
    dateStarted: "2025-04-12",
    dateEnded: "2025-04-20",
    rating: 8.3,
    notes: [
      {
        id: "jak-and-daxter-playthrough-1-note-1",
        text: "A fun, straightforward adventure with a lot of nostalgia.",
        createdAt: "2025-04-20T17:00:00Z",
        rating: 8.3,
      },
    ],
  },
];
