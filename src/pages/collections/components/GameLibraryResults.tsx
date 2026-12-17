import { Star } from "lucide-react";
import type { gameData } from "../../../mocks/gameData";
import { formatDate } from "../utils/formatDate";
import { getStatusBgColor } from "../utils/gameStatusStyles";
import { Link, useLocation } from "react-router";

type GameLibraryResultsProps = {
  currentGamesInPage: (typeof gameData)[0][];
  handleClearFilters: () => void;
};

export default function GameLibraryResults({
  currentGamesInPage,
  handleClearFilters,
}: GameLibraryResultsProps) {
  const location = useLocation();

  return (
    <div className="section-card p-0">
      {currentGamesInPage.length > 0 ? (
        <ul className="flex flex-col text-text-primary">
          {currentGamesInPage.map((game) => (
            <li key={game.id}>
              <Link
                to={`/collection/${game.id}`}
                state={{ returnTo: `${location.pathname}${location.search}` }}
                className="flex gap-3 border-b border-text-muted/30 last:border-b-0 p-3"
              >
                {/* image */}
                <img
                  src={game.coverPath}
                  alt={`${game.title}box art`}
                  className="object-cover h-25 rounded border border-text-muted/30"
                />

                {/* metadata */}
                <div className="inline-flex flex-col justify-between flex-1">
                  <div className="flex justify-between">
                    {/* title */}
                    <span className="text-sm font-bold">{game.title}</span>

                    {/* rating */}
                    <span className="text-text-primary inline-flex items-center text-sm font-bold gap-2">
                      {game.rating && (
                        <Star className="size-4 fill-rating text-transparent" />
                      )}
                      {game.rating || "-"}
                    </span>
                  </div>

                  {/* platform + device */}
                  <div className="flex items-center gap-2 text-[10px]">
                    <span className="text-text-muted font-semibold border border-text-muted/30 rounded px-1 bg-text-muted/20">
                      {game.platform}
                    </span>
                    <span className="relative pl-2 text-text-muted text-xs">
                      <span
                        className={`absolute size-0.75 left-0 top-1/2 -translate-y-1/2 shrink-0 rounded-full bg-text-muted`}
                      />
                      {game.device}
                    </span>
                  </div>

                  {/* status */}
                  <span
                    className={`relative w-fit text-[10px] font-semibold border ${getStatusBgColor(game.status).border} rounded pl-5 pr-2 ${getStatusBgColor(game.status).label} ${getStatusBgColor(game.status).text}`}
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
                      <span className="text-text-muted font-bold">
                        {(game.dateStarted && formatDate(game.dateStarted)) ||
                          "-"}
                      </span>
                    </span>
                    <span className="text-text-muted text-[10px]">
                      Finished:{" "}
                      <span className="text-text-muted font-bold">
                        {(game.dateFinished && formatDate(game.dateFinished)) ||
                          "-"}
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            </li>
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
