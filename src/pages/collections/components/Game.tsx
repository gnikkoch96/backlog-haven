import { Link, useLocation } from "react-router";
import type { GameEntry } from "../../../mocks/gameData";
import { getStatusBgColor } from "../utils/gameStatusStyles";
import { Star } from "lucide-react";

type GameProps = {
  game: GameEntry;
};

export default function Game({ game }: GameProps) {
  const location = useLocation();

  return (
    <li className="border-b border-text-muted/30 last:border-b-0 p-3">
      <Link
        to={`/collection/${game.id}`}
        state={{ returnTo: `${location.pathname}${location.search}` }}
        className="flex gap-3"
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
        </div>
      </Link>
    </li>
  );
}
