import { RotateCcwClock } from "lucide-react";
import Playthrough from "./components/Playthrough";
import { playthroughData } from "../../mocks/playthroughData";
import { gameData } from "../../mocks/gameData";

export default function History() {
  const playthroughs = playthroughData;
  return (
    <main className="main-content">
      <h1 className="flex gap-2 text-text-primary text-xl font-semibold">
        <RotateCcwClock aria-hidden="true" className="text-accent" />
        History
      </h1>
      <div className="section-card p-1">
        <ul className="flex flex-col text-text-primary">
          {playthroughs.map((playthrough) => {
            const game = gameData.find(
              (game) => game.id === playthrough.gameId,
            );

            return game ? (
              <Playthrough key={playthrough.id} game={game} playthrough={playthrough} />
            ) : (
              <li key={playthrough.id} className="p-3 border-b border-text-muted/30 text-text-muted last:border-b-0">
                Error: Couldn&rsquo;t load this game&rsquo;s details.
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
