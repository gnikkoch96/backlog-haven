import { gameData } from "../../mocks/gameData";
import CollectionStats from "./components/CollectionStats";
import GameLibrary from "./GameLibrary";
import { PlayingCardsFan } from "lucide-react";

export default function Collections() {
  const games = gameData;

  return (
    <main className="main-content">
      <h1 className="flex gap-2 text-text-primary text-xl font-semibold">
        <PlayingCardsFan aria-hidden="true" className="text-accent" />
        My Collection
      </h1>

      {/* collection stats */}
      <CollectionStats games={games} />

      {/* game library */}
      <GameLibrary games={games} />
    </main>
  );
}
