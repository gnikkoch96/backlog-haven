import { useState } from "react";
import Stats from "../../components/Stats";
import type { StatItem } from "../../types/stats";
import { gameData } from "../../mocks/gameData";
import { GAME_STATUS } from "../../constants/gameStatus";

const toggleButtonBase = "px-3 py-1.5 text-sm rounded-lg font-medium";

export default function GameStats() {
  const [period, setPeriod] = useState<"all" | "year">("year");
  const games = gameData;

  const currentYear = new Date().getUTCFullYear();

  // completed
  const completedGames = games.filter(
    (game) =>
      game.status === GAME_STATUS.COMPLETED &&
      (period === "all" ||
        (game.dateFinished &&
          new Date(game.dateFinished).getUTCFullYear() === currentYear)),
  ).length;

  // abandoned
  const abandonedGames = games.filter(
    (game) =>
      game.status === GAME_STATUS.ABANDONED &&
      (period === "all" ||
        (game.dateStarted &&
          new Date(game.dateStarted).getUTCFullYear() === currentYear)),
  ).length;

  // currently playin
  // const currentlyPlaying = games.filter(
  //   (game) =>
  //     game.status == GAME_STATUS.CURRENTLY_PLAYING &&
  //     (period === "year" ||
  //       (game.dateStarted &&
  //         new Date(game.dateStarted).getUTCFullYear() === currentYear)),
  // ).length;

  // completion rate (completed/total)
  const totalGames = completedGames + abandonedGames;

  const completionRate = (completedGames / totalGames) * 100;

  const stats: StatItem[] = [
    { label: "Completed", value: completedGames },
    { label: "Abandoned", value: abandonedGames },
    {
      label: "Completion Rate",
      value: Number(completionRate.toFixed(2)),
    },
  ];

  return (
    <section aria-labelledby="gaming-stats-heading" className="section-card">
      {/* header + toggle */}
      <div className="flex justify-between items-center text-text-primary">
        <h2 id="gaming-stats-heading" className="text-md font-semibold">
          Your Gaming Stats
        </h2>
        <div className="relative isolate grid grid-cols-2 border bg-card border-text-muted/30 rounded-lg">
          {/* blue background translation */}
          <div
            aria-hidden={true}
            className={`absolute bg-accent w-1/2 h-full -z-10 rounded-lg ${period === "year" ? "translate-x-0" : "translate-x-full"} transition-transform duration-200 ease-in-out motion-reduce:transition-none`}
          />
          <button
            aria-pressed={period === "year"}
            type="button"
            onClick={() => setPeriod("year")}
            className={`${toggleButtonBase} ${period === "year" ? "text-text-primary" : "text-text-muted"}`}
          >
            {new Date().getFullYear()}
          </button>
          <button
            aria-pressed={period === "all"}
            type="button"
            onClick={() => setPeriod("all")}
            className={`${toggleButtonBase} ${period === "all" ? " text-text-primary" : " text-text-muted"}`}
          >
            All Time
          </button>
        </div>
      </div>

      <Stats stats={stats} />
    </section>
  );
}
