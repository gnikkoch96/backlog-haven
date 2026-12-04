import { Star} from "lucide-react";
import type { gameData } from "../../mocks/gameData";
import { formatDate } from "./formatDate";
import { getStatusBgColor } from "./gameStatusStyles";

type GameLibraryResultsProps = {
  currentGamesInPage: (typeof gameData)[0][];
  handleClearFilters: () => void;
};

export default function GameLibraryResults({
  currentGamesInPage,
  handleClearFilters
}: GameLibraryResultsProps) {
  return (
    <section className="section-card bg-background">
      {currentGamesInPage.length > 0 ? (
        <ul className="flex flex-col gap-2 text-text-primary">
          {currentGamesInPage.map((game) => (
            <li
              key={game.id}
              className="flex gap-5 border-b border-text-muted/30 last:border-b-0 py-2.5"
            >
              {/* image */}
              <img
                src={game.coverPath}
                alt={`${game.title}box art`}
                className="object-cover h-25 rounded border border-text-muted/30"
              />

              <div className="inline-flex flex-col gap-1.5 flex-1">
                <div className="flex justify-between">
                  {/* title */}
                  <span className="font-bold">{game.title}</span>

                  {/* rating */}
                  <span className="inline-flex items-center text-sm font-bold gap-2">
                    {game.rating && (
                      <Star className="size-4 fill-rating text-transparent" />
                    )}
                    {game.rating || "-"}
                  </span>
                </div>

                {/* platform + device */}
                <div className="flex items-center gap-2 text-xs">
                  <span className="border border-text-muted/30 rounded px-1 bg-text-muted/20">
                    {game.platform}
                  </span>
                  <span className="relative pl-2">
                    <span
                      className={`absolute size-0.75 left-0 top-1/2 -translate-y-1/2 shrink-0 rounded-full bg-text-muted`}
                    />
                    {game.device}
                  </span>
                </div>

                {/* status */}
                {/* todo create a bg detector based on game status for the dot color and bg*/}
                <span
                  className={`relative w-fit text-xs border ${getStatusBgColor(game.status).border} rounded pl-5 pr-2 ${getStatusBgColor(game.status).label}`}
                >
                  <span
                    className={`absolute size-1.5 left-2 top-1/2 -translate-y-1/2 shrink-0 rounded-full ${getStatusBgColor(game.status).dot} `}
                  />
                  {game.status}
                </span>

                {/* start + end dates */}
                <div className="inline-flex gap-2">
                  <span className="text-text-muted text-[10px]">
                    Started: {""}
                    <span className="text-text-primary font-bold">
                      {(game.dateStarted && formatDate(game.dateStarted)) ||
                        "-"}
                    </span>
                  </span>
                  <span className="text-text-muted text-[10px]">
                    Finished:{" "}
                    <span className="text-text-primary font-bold">
                      {(game.dateFinished && formatDate(game.dateFinished)) ||
                        "-"}
                    </span>
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col py-10 justify-center gap-3 items-center text-text-muted">
          <h3 className="text-xl font-semibold text-text-primary">No matching games</h3>
          <p className="text-sm">Try a different title or clear the active filters</p>
          <button
            type="button"
            className="inline-flex items-center w-fit gap-1 text-xs font-semibold p-2 rounded bg-surface"
            onClick={handleClearFilters}
          >
            Clear Filters
          </button>
        </div>
      )}
    </section>
  );
}
