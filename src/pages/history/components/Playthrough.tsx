import { Link, useLocation } from "react-router";
import { getStatusBgColor } from "../../collections/utils/gameStatusStyles";
import { Star } from "lucide-react";
import { formatDate } from "../../collections/utils/formatDate";
import type { PlaythroughEntry } from "../../../mocks/playthroughData";
import { type GameEntry } from "../../../mocks/gameData";

type PlaythroughProps = {
  playthrough: PlaythroughEntry;
  game: GameEntry;
};
export default function Playthrough({ playthrough, game }: PlaythroughProps) {
  const location = useLocation();

  return (
    <li className="border-b border-text-muted/30 last:border-b-0">
      <Link
        to={`/collection/${playthrough.gameId}`}
        state={{ returnTo: `${location.pathname}${location.search}` }}
        className="flex gap-3 border-b border-text-muted/30 last:border-b-0 p-3"
      >
        {/* image */}
        <img
          src={game.coverPath}
          alt={`${game.title} box art`}
          className="object-cover h-25 rounded border border-text-muted/30"
          loading="lazy"
        />

        {/* metadata */}
        <div className="inline-flex flex-col gap-2 flex-1">
          <div className="flex justify-between">
            {/* title */}
            <span className="text-sm font-bold">{game.title}</span>

            {/* rating */}
            <span className="text-text-primary inline-flex items-center text-sm font-bold gap-2">
              {playthrough.rating && (
                <Star className="size-4 fill-rating text-transparent" />
              )}
              {playthrough.rating || "-"}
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
                {(playthrough.dateStarted &&
                  formatDate(playthrough.dateStarted)) ||
                  "-"}
              </span>
            </span>
            <span className="text-text-muted text-[10px]">
              Finished:{" "}
              <span className="text-text-muted font-bold">
                {(playthrough.dateEnded && formatDate(playthrough.dateEnded)) ||
                  "-"}
              </span>
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
}
