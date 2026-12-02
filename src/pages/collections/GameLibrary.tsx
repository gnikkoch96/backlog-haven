import { LibraryBig, Search, X } from "lucide-react";
import { gameData } from "../../mocks/gameData";
import GameLibraryFilters from "./GameLibraryFilters";
import { useState } from "react";
import {
  sortOptions,
  platformFilterOptions,
  deviceFilterOptions,
  ratingFilterOptions,
  monthFilterOptions,
} from "./gameLibraryOptions";

import type { DateRangeSelection } from "../../types/filters";
import ActiveFilterPill from "./ActiveFilterPill";

type GameLibraryProps = {
  games: typeof gameData;
};

const initialFilterOptions = {
  "Currently Playing": false,
  Completed: false,
  Backlog: false,
  Abandoned: false,
};

const formatDate = (date: string) => {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
};

export default function GameLibrary({ games }: GameLibraryProps) {
  const [gameStatusFilters, setGameStatusFilters] =
    useState(initialFilterOptions);

  const [selectedSortOption, setSelectedSortOption] = useState(
    sortOptions.at(0),
  );
  const [selectedPlatformFilter, setSelectedPlatformFilter] = useState(
    platformFilterOptions.at(0),
  );
  const [selectedDeviceFilter, setSelectedDeviceFilter] = useState(
    deviceFilterOptions.at(0),
  );
  const [selectedRatingFilter, setSelectedRatingFilter] = useState(
    ratingFilterOptions.at(0),
  );
  const [selectedDateRangeFilters, setSelectedDateRangeFilters] =
    useState<DateRangeSelection | null>(null);

  const handleDateRangeApply = (data: DateRangeSelection) => {
    setSelectedDateRangeFilters(data);
  };

  const dateRangeFilter = (game: (typeof gameData)[0]): boolean => {
    if (selectedDateRangeFilters === null) return true;

    const currentDate = new Date();
    let gameDate;

    if (selectedDateRangeFilters?.dateField === "Date Added") {
      gameDate = new Date(game.dateAdded);
    } else if (selectedDateRangeFilters?.dateField === "Date Started") {
      if (game.dateStarted === null) return false;
      gameDate = new Date(game.dateStarted);
    } else {
      if (game.dateFinished === null) return false;
      gameDate = new Date(game.dateFinished);
    }

    // check for quick preset
    if (selectedDateRangeFilters.preset) {
      switch (selectedDateRangeFilters.preset) {
        case "All Time":
          return true;
        case "This Month":
          return (
            currentDate.getUTCFullYear() === gameDate.getUTCFullYear() &&
            currentDate.getUTCMonth() === gameDate.getUTCMonth()
          );
        case "Last Month":
          // handles edge case where we are in january and the year count changes for last month
          const lastMonth = new Date(
            Date.UTC(
              currentDate.getUTCFullYear(),
              currentDate.getUTCMonth() - 1,
              1,
            ),
          );
          return (
            lastMonth.getUTCFullYear() === gameDate.getUTCFullYear() &&
            lastMonth.getUTCMonth() === gameDate.getUTCMonth()
          );
        case "This Year":
          return currentDate.getUTCFullYear() === gameDate.getUTCFullYear();
        case "Last Year":
          return currentDate.getUTCFullYear() - 1 === gameDate.getUTCFullYear();
      }
    } else if (
      // check for year and/or month
      selectedDateRangeFilters.year &&
      selectedDateRangeFilters.year !== ""
    ) {
      if (
        selectedDateRangeFilters.month &&
        selectedDateRangeFilters.month !== ""
      ) {
        // year and month
        return (
          String(gameDate.getUTCFullYear()) === selectedDateRangeFilters.year &&
          monthFilterOptions.at(gameDate.getUTCMonth() + 1)?.value ===
            selectedDateRangeFilters.month
        );
      }

      // year only
      return (
        String(gameDate.getUTCFullYear()) === selectedDateRangeFilters.year
      );
    } else {
      // custom range
      const startDate = new Date(selectedDateRangeFilters.startDate!);
      const endDate = new Date(selectedDateRangeFilters.endDate!);

      return startDate <= gameDate && gameDate <= endDate;
    }
  };

  // status[0] - game status, status[1] - isChecked value
  const checkedStatuses = Object.entries(gameStatusFilters)
    .filter((status) => status[1] === true)
    .map((status) => status[0]);

  const filteredGames = games.filter((game) => {
    const matchesStatus =
      checkedStatuses.length === 0 || checkedStatuses.includes(game.status);

    const matchesPlatform =
      !selectedPlatformFilter?.value ||
      game.platform === selectedPlatformFilter?.value;

    const matchesDevice =
      !selectedDeviceFilter?.value ||
      game.device === selectedDeviceFilter.value;

    const matchesRating =
      !selectedRatingFilter?.value ||
      (game.rating && game.rating >= Number(selectedRatingFilter.value));

    return (
      matchesStatus &&
      dateRangeFilter(game) &&
      matchesDevice &&
      matchesPlatform &&
      matchesRating
    );
  });

  const hasActiveFilters =
    checkedStatuses.length > 0 ||
    selectedPlatformFilter?.value ||
    selectedDeviceFilter?.value ||
    selectedRatingFilter?.value ||
    (selectedDateRangeFilters &&
      ((selectedDateRangeFilters.preset !== "All Time" &&
        selectedDateRangeFilters.preset) ||
        selectedDateRangeFilters.year ||
        selectedDateRangeFilters.startDate));

  return (
    <section className="section-card">
      <div className="flex justify-between">
        {/* title */}
        <span className="flex gap-1 items-center text-text-primary">
          <LibraryBig className="text-accent" />
          <h2 className="text-xl font-semibold">Game Library</h2>
          <span className="border border-text-muted/30 rounded-xl px-2 bg-background text-sm">
            {checkedStatuses.length > 0 ||
            (selectedPlatformFilter &&
              selectedPlatformFilter.value.length > 0) ||
            (selectedDeviceFilter && selectedDeviceFilter.value.length > 0) ||
            (selectedRatingFilter && selectedRatingFilter.value.length > 0) ||
            selectedDateRangeFilters
              ? filteredGames.length
              : games.length}
          </span>
        </span>

        {/* search bar (filters in real time) */}
        <div className="relative">
          <Search className="absolute top-1/4 left-1 text-text-muted size-4" />
          <input
            type="text"
            name="game-search"
            id="game-search"
            placeholder="Search Games..."
            className="w-32 rounded-md bg-background border border-text-muted/30 text-text-primary text-xs py-2 pl-6 pr-2"
          />
        </div>
      </div>

      {/* filters */}
      <GameLibraryFilters
        gameStatusFilters={gameStatusFilters}
        handleGameStatusFilterChanges={setGameStatusFilters}
        selectedSortOption={selectedSortOption}
        selectedDeviceFilter={selectedDeviceFilter}
        selectedPlatformFilter={selectedPlatformFilter}
        selectedRatingFilter={selectedRatingFilter}
        selectedDateRangeFilters={selectedDateRangeFilters}
        handleDeviceFilterChange={setSelectedDeviceFilter}
        handlePlatformFilterChange={setSelectedPlatformFilter}
        handleRatingFilterChange={setSelectedRatingFilter}
        handleSortChange={setSelectedSortOption}
        handleDateRangeApply={handleDateRangeApply}
      />

      {/* active filter pill */}
      <div className="flex flex-wrap gap-2">
        {checkedStatuses.length > 0 && (
          <ActiveFilterPill
            label={`Status · ${checkedStatuses.join(", ")}`}
            handleClose={() => {
              setGameStatusFilters(initialFilterOptions);
            }}
          />
        )}

        {selectedPlatformFilter?.value && (
          <ActiveFilterPill
            label={`Platform · ${selectedPlatformFilter?.label}`}
            handleClose={() =>
              setSelectedPlatformFilter(platformFilterOptions.at(0))
            }
          />
        )}

        {selectedDeviceFilter?.value && (
          <ActiveFilterPill
            label={`Device · ${selectedDeviceFilter?.label}`}
            handleClose={() =>
              setSelectedDeviceFilter(deviceFilterOptions.at(0))
            }
          />
        )}

        {selectedRatingFilter?.value && (
          <ActiveFilterPill
            label={`Rating ≥ ${selectedRatingFilter.label}`}
            handleClose={() =>
              setSelectedRatingFilter(ratingFilterOptions.at(0))
            }
          />
        )}

        {selectedDateRangeFilters &&
          (selectedDateRangeFilters.preset &&
          selectedDateRangeFilters.preset !== "All Time" ? (
            // preset pill
            <ActiveFilterPill
              label={`${selectedDateRangeFilters.dateField} · ${selectedDateRangeFilters.preset}`}
              handleClose={() => setSelectedDateRangeFilters(null)}
            />
          ) : selectedDateRangeFilters.year ? (
            selectedDateRangeFilters.month ? (
              // month year pill
              <ActiveFilterPill
                label={`${selectedDateRangeFilters.dateField} · ${selectedDateRangeFilters.month} ${selectedDateRangeFilters.year}`}
                handleClose={() => setSelectedDateRangeFilters(null)}
              />
            ) : (
              // year pill
              <ActiveFilterPill
                label={`${selectedDateRangeFilters.dateField} · ${selectedDateRangeFilters.year}`}
                handleClose={() => setSelectedDateRangeFilters(null)}
              />
            )
          ) : (
            selectedDateRangeFilters?.startDate &&
            selectedDateRangeFilters.endDate && (
              // date range pill
              <ActiveFilterPill
                label={`${selectedDateRangeFilters.dateField} · ${formatDate(selectedDateRangeFilters.startDate)} - ${formatDate(selectedDateRangeFilters.endDate)} `}
                handleClose={() => setSelectedDateRangeFilters(null)}
              />
            )
          ))}

        {/* clear all filter button */}
        {hasActiveFilters && (
          <button
            type="button"
            className="inline-flex items-center w-fit gap-1 text-xs font-semibold px-2 py-1 rounded text-backlog border border-text-muted/30"
            onClick={() => {
              setGameStatusFilters(initialFilterOptions);
              setSelectedPlatformFilter(platformFilterOptions.at(0));
              setSelectedDeviceFilter(deviceFilterOptions.at(0));
              setSelectedRatingFilter(ratingFilterOptions.at(0));
              setSelectedDateRangeFilters(null);
            }}
          >
            Clear All <X className="size-3" />
          </button>
        )}
      </div>

      {/* results */}
    </section>
  );
}
