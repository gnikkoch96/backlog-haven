import { useLocation, useNavigate, useParams } from "react-router";
import { gameData } from "../../../mocks/gameData";
import { ChevronLeft, Star } from "lucide-react";
import { getStatusBgColor } from "../utils/gameStatusStyles";
import { formatDate } from "../utils/formatDate";
import { useEffect } from "react";

export default function GameDetails() {
  const { gameId } = useParams();
  const game = gameData.find((game) => game.id == gameId);
  const navigate = useNavigate();

  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  const returnTo = location.state?.returnTo;

  return (
    <main className="flex flex-col gap-5 pb-20">
      <button
        type="button"
        className="flex items-center text-sm text-accent cursor-pointer"
        onClick={() => {
          if (returnTo) {
            // note: keep track of gameId for CurrentPlays (going back to the page)
            navigate(returnTo, {
              replace: true,
              state: { activeGameId: location.state?.gameId },
            });
          } else {
            navigate("/home", { replace: true });
          }
        }}
      >
        <ChevronLeft className="size-5" /> Back
      </button>

      {game ? (
        <div className="flex flex-col gap-5">
          {/* header */}
          <header className="section-card flex-row p-5">
            {/* game image */}
            <img
              src={game.coverPath}
              alt={`${game.title} cover art`}
              className="object-cover h-40 rounded border border-text-muted/30"
            />

            {/* metadata */}
            <div className="inline-flex flex-col gap-2 flex-1">
              <div className="flex gap-2">
                {/* status */}
                <span
                  className={`relative flex items-center w-fit text-xs font-semibold border ${getStatusBgColor(game.status).border} rounded pl-5 pr-2 ${getStatusBgColor(game.status).label} ${getStatusBgColor(game.status).text}`}
                >
                  <span
                    className={`absolute size-1.5 left-2 top-1/2 -translate-y-1/2 shrink-0 rounded-full ${getStatusBgColor(game.status).dot} `}
                  />
                  {game.status}
                </span>

                {/* rating */}
                <span className="text-text-primary inline-flex items-center text-md font-bold gap-1">
                  {game.rating && (
                    <Star className="size-4 fill-rating text-transparent" />
                  )}
                  {game.rating || "-"}
                </span>
              </div>

              {/* title */}
              <h1 className="text-2xl font-bold text-text-primary">
                {game.title}
              </h1>

              {/* platform + device */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-text-muted font-semibold border border-text-muted/30 rounded px-1 bg-text-muted/20">
                  {game.platform}
                </span>
                <span className="relative pl-2 text-text-muted text-xs">
                  <span
                    className={`absolute size-1 left-0 top-1/2 -translate-y-1/2 shrink-0 rounded-full bg-text-muted`}
                  />
                  {game.device}
                </span>
              </div>
            </div>
          </header>

          {/* play history section */}
          <section className="section-card p-5">
            {/* h2 - play history */}
            <h2 className="text-xl font-bold text-text-primary">
              Play History
            </h2>

            {/* dates */}
            <div className="flex flex-col gap-5 text-text-muted">
              {/* date added */}
              <div className="flex justify-between items-center">
                <span>Date Added</span>
                <span>{formatDate(game.dateAdded)}</span>
              </div>

              {/* date started */}
              <div className="flex justify-between items-center">
                <span>Date Started</span>
                <span>
                  {game.dateStarted ? formatDate(game.dateStarted) : "-"}
                </span>
              </div>

              {/* date finished */}
              <div className="flex justify-between items-center">
                <span>Date Finished</span>
                <span>
                  {game.dateFinished ? formatDate(game.dateFinished) : "-"}
                </span>
              </div>
            </div>
          </section>

          {/* personal notes section */}
          <section className="section-card p-5">
            <h2 className="text-xl font-bold text-text-primary">
              Personal Notes
            </h2>

            <ul className="flex flex-col gap-4">
              {/* sort by created at desc */}
              {game.notes
                .sort(
                  (a, b) =>
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime(),
                )
                .map((note) => (
                  <li
                    key={note.id}
                    className="py-3 border-b last:border-0 border-text-muted"
                  >
                    {/* date + rating (optional) */}
                    <div className="flex justify-between text-text-primary">
                      {/* todo also show time */}
                      <span>{formatDate(note.createdAt)}</span>
                      <span className="flex gap-1 items-center">
                        <Star className="size-4 fill-rating text-transparent" />
                        {note.rating || "-"}
                      </span>
                    </div>

                    {/* text */}
                    <span className="text-text-muted">{note.text}</span>
                  </li>
                ))}
            </ul>
          </section>
        </div>
      ) : (
        <div></div>
      )}
    </main>
  );
}
