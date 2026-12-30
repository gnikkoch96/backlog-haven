import type { GameEntry } from "../../../mocks/gameData";
import Game from "./Game";

type GameLibraryResultsProps = {
  currentGamesInPage: GameEntry[];
  handleClearFilters: () => void;
};

export default function GameLibraryResults({
  currentGamesInPage,
  handleClearFilters,
}: GameLibraryResultsProps) {
  return (
    <div className="section-card p-0">
      {currentGamesInPage.length > 0 ? (
        <ul className="flex flex-col text-text-primary">
          {currentGamesInPage.map((game) => (
            <Game key={game.id} game={game} />
          ))}
        </ul>
      ) : (
        <div className="flex flex-col py-10 justify-center gap-3 items-center text-text-muted">
          <h3 className="text-xl font-semibold text-text-primary">
            No matching games
          </h3>
          <p className="text-sm">
            Try a different title or clear the active filters
          </p>
          <button
            type="button"
            className="inline-flex items-center w-fit gap-1 text-xs font-semibold p-2 rounded bg-surface"
            onClick={handleClearFilters}
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
