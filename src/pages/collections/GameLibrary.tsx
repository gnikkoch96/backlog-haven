import { ChevronLeft, ChevronRight, LibraryBig, Search, X } from "lucide-react";
import { gameData } from "../../mocks/gameData";
import GameLibraryFilters from "./GameLibraryFilters";
import { useEffect, useRef, useState } from "react";
import {
  sortOptions,
  platformFilterOptions,
  deviceFilterOptions,
  ratingFilterOptions,
  monthFilterOptions,
} from "./gameLibraryOptions";

import type { DateRangeSelection } from "../../types/filters";
import ActiveFilterPill from "./ActiveFilterPill";
import GameLibraryResults from "./GameLibraryResults";
import { formatDate } from "./formatDate";
import { useSearchParams } from "react-router";

type GameLibraryProps = {
  games: typeof gameData;
};

const initialFilterOptions = {
  "Currently Playing": false,
  Completed: false,
  Backlog: false,
  Abandoned: false,
};

const dateRangeFilter = (
  game: (typeof gameData)[0],
  selectedDateRangeFilters: DateRangeSelection | null,
) => {
  if (
    selectedDateRangeFilters === null ||
    selectedDateRangeFilters?.preset === "All Time"
  )
    return true;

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
    return String(gameDate.getUTCFullYear()) === selectedDateRangeFilters.year;
  } else {
    // custom range
    const startDate = new Date(selectedDateRangeFilters.startDate!);
    const endDate = new Date(selectedDateRangeFilters.endDate!);

    return startDate <= gameDate && gameDate <= endDate;
  }
};

const NUM_GAMES_TO_DISPLAY = 8;
const GAME_LIBRARY_CONFIG_LOCALSTORAGE_PATH = "game-library-configs";
const SEARCH_PARAM_PAGE = "page";
const SEARCH_PARAM_GAME_STATUS = "status";

export default function GameLibrary({ games }: GameLibraryProps) {
  const [savedFilters] = useState(() => {
    try {
      const stored = localStorage.getItem(
        GAME_LIBRARY_CONFIG_LOCALSTORAGE_PATH,
      );
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  });

  const [searchQuery, setSearchQuery] = useState(
    savedFilters?.searchQuery ?? "",
  );

  const [selectedSortOption, setSelectedSortOption] = useState(
    savedFilters?.selectedSortOption ?? sortOptions.at(0),
  );
  const [selectedPlatformFilter, setSelectedPlatformFilter] = useState(
    savedFilters?.selectedPlatformFilter ?? platformFilterOptions.at(0),
  );
  const [selectedDeviceFilter, setSelectedDeviceFilter] = useState(
    savedFilters?.selectedDeviceFilter ?? deviceFilterOptions.at(0),
  );
  const [selectedRatingFilter, setSelectedRatingFilter] = useState(
    savedFilters?.selectedRatingFilter ?? ratingFilterOptions.at(0),
  );
  const [selectedDateRangeFilters, setSelectedDateRangeFilters] =
    useState<DateRangeSelection | null>(
      savedFilters?.selectedDateRangeFilters ?? null,
    );

  const [searchParams, setSearchParams] = useSearchParams();

  const resultsStartRef = useRef<HTMLDivElement>(null);

  const resetPage = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete(SEARCH_PARAM_PAGE);
    setSearchParams(nextParams, { replace: true });
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    resetPage();
  };

  const gameStatusParams = searchParams.getAll("status");
  const gameStatusFilters = {
    "Currently Playing": gameStatusParams?.includes("Currently Playing"),
    Completed: gameStatusParams?.includes("Completed"),
    Backlog: gameStatusParams?.includes("Backlog"),
    Abandoned: gameStatusParams?.includes("Abandoned"),
  };

  const handleGameStatusFilterChanges = (
    filters: typeof initialFilterOptions,
  ) => {
    const nextParams = new URLSearchParams(searchParams);

    nextParams.delete(SEARCH_PARAM_GAME_STATUS);

    // add filters
    Object.entries(filters).forEach(([status, isActive]) => {
      if (isActive) {
        nextParams.append(SEARCH_PARAM_GAME_STATUS, status);
      }
    });

    nextParams.delete(SEARCH_PARAM_PAGE);
    setSearchParams(nextParams, { replace: true });
  };

  const handleSortChange = (option: typeof selectedSortOption) => {
    setSelectedSortOption(option);
    resetPage();
  };

  const handlePlatformFilterChange = (
    option: typeof selectedPlatformFilter,
  ) => {
    setSelectedPlatformFilter(option);
    resetPage();
  };

  const handleDeviceFilterChange = (option: typeof selectedDeviceFilter) => {
    setSelectedDeviceFilter(option);
    resetPage();
  };

  const handleRatingFilterChange = (option: typeof selectedRatingFilter) => {
    setSelectedRatingFilter(option);
    resetPage();
  };

  const handleDateRangeApply = (filters: DateRangeSelection | null) => {
    setSelectedDateRangeFilters(filters);
    resetPage();
  };

  const handlePageChange = (page: number) => {
    const nextParams = new URLSearchParams(searchParams);

    if (page === 0) nextParams.delete(SEARCH_PARAM_PAGE);
    else nextParams.set(SEARCH_PARAM_PAGE, String(page));

    setSearchParams(nextParams, { replace: true });
  };

  // Save filter settings in local storage.
  useEffect(() => {
    localStorage.setItem(
      GAME_LIBRARY_CONFIG_LOCALSTORAGE_PATH,
      JSON.stringify({
        searchQuery,
        selectedPlatformFilter,
        selectedDeviceFilter,
        selectedRatingFilter,
        selectedDateRangeFilters,
        selectedSortOption,
      }),
    );
  }, [
    searchQuery,
    selectedPlatformFilter,
    selectedDeviceFilter,
    selectedRatingFilter,
    selectedDateRangeFilters,
    selectedSortOption,
  ]);

  // status[0] = game status, status[1] = is checked
  const checkedStatuses = Object.entries(gameStatusFilters)
    .filter((status) => status[1] === true)
    .map((status) => status[0]);

  const hasActiveFilters =
    checkedStatuses.length > 0 ||
    selectedPlatformFilter?.value ||
    selectedDeviceFilter?.value ||
    selectedRatingFilter?.value ||
    searchQuery ||
    (selectedDateRangeFilters &&
      ((selectedDateRangeFilters.preset !== "All Time" &&
        selectedDateRangeFilters.preset) ||
        selectedDateRangeFilters.year ||
        selectedDateRangeFilters.startDate));

  const dateFilterLabel =
    selectedDateRangeFilters &&
    (selectedDateRangeFilters.preset &&
    selectedDateRangeFilters.preset !== "All Time"
      ? `${selectedDateRangeFilters.dateField} · ${selectedDateRangeFilters.preset}`
      : selectedDateRangeFilters.year
        ? selectedDateRangeFilters.month
          ? // month year pill
            `${selectedDateRangeFilters.dateField} · ${selectedDateRangeFilters.month} ${selectedDateRangeFilters.year}`
          : // year pill
            `${selectedDateRangeFilters.dateField} · ${selectedDateRangeFilters.year}`
        : selectedDateRangeFilters?.startDate &&
          selectedDateRangeFilters.endDate &&
          // date range pill
          `${selectedDateRangeFilters.dateField} · ${formatDate(selectedDateRangeFilters.startDate)} - ${formatDate(selectedDateRangeFilters.endDate)} `);

  const handleClearFilters = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete(SEARCH_PARAM_GAME_STATUS);
    nextParams.delete(SEARCH_PARAM_PAGE);
    setSearchParams(nextParams, { replace: true });
    setSearchQuery("");
    setSelectedPlatformFilter(platformFilterOptions.at(0));
    setSelectedDeviceFilter(deviceFilterOptions.at(0));
    setSelectedRatingFilter(ratingFilterOptions.at(0));
    setSelectedDateRangeFilters(null);
  };

  const handleSort = (
    gameA: (typeof gameData)[0],
    gameB: (typeof gameData)[0],
  ): number => {
    switch (selectedSortOption?.value) {
      case "date-add-desc":
        return (
          new Date(gameB.dateAdded).getTime() -
          new Date(gameA.dateAdded).getTime()
        );
      case "date-add-asc":
        return (
          new Date(gameA.dateAdded).getTime() -
          new Date(gameB.dateAdded).getTime()
        );
      case "date-start-desc":
        if (gameA.dateStarted && gameB.dateStarted) {
          return (
            new Date(gameB.dateStarted).getTime() -
            new Date(gameA.dateStarted).getTime()
          );
        } else if (gameA.dateStarted && !gameB.dateStarted) {
          return -1;
        } else if (gameB.dateStarted && !gameA.dateStarted) {
          return 1;
        } else {
          // both games have no date started so sort by title
          return gameA.title.localeCompare(gameB.title);
        }
      case "date-start-asc":
        if (gameA.dateStarted && gameB.dateStarted) {
          return (
            new Date(gameA.dateStarted).getTime() -
            new Date(gameB.dateStarted).getTime()
          );
        } else if (gameA.dateStarted && !gameB.dateStarted) {
          return -1;
        } else if (gameB.dateStarted && !gameA.dateStarted) {
          return 1;
        } else {
          // both games have no date started so sort by title
          return gameA.title.localeCompare(gameB.title);
        }
      case "date-finish-desc":
        if (gameA.dateFinished && gameB.dateFinished) {
          return (
            new Date(gameB.dateFinished).getTime() -
            new Date(gameA.dateFinished).getTime()
          );
        } else if (gameA.dateFinished && !gameB.dateFinished) {
          return -1;
        } else if (gameB.dateFinished && !gameA.dateFinished) {
          return 1;
        } else {
          // both games have no date started so sort by title
          return gameA.title.localeCompare(gameB.title);
        }
      case "date-finish-asc":
        if (gameA.dateFinished && gameB.dateFinished) {
          return (
            new Date(gameA.dateFinished).getTime() -
            new Date(gameB.dateFinished).getTime()
          );
        } else if (gameA.dateFinished && !gameB.dateFinished) {
          return -1;
        } else if (gameB.dateFinished && !gameA.dateFinished) {
          return 1;
        } else {
          // both games have no date started so sort by title
          return gameA.title.localeCompare(gameB.title);
        }
      case "rating-desc":
        if (gameA.rating && gameB.rating) {
          return gameB.rating - gameA.rating;
        } else if (gameA.rating && !gameB.rating) {
          return -1;
        } else if (gameB.rating && !gameA.rating) {
          return 1;
        } else {
          // both games have no date started so sort by title
          return gameA.title.localeCompare(gameB.title);
        }
      case "rating-asc":
        if (gameA.rating && gameB.rating) {
          return gameA.rating - gameB.rating;
        } else if (gameA.rating && !gameB.rating) {
          return -1;
        } else if (gameB.rating && !gameA.rating) {
          return 1;
        } else {
          // both games have no date started so sort by title
          return gameA.title.localeCompare(gameB.title);
        }
      case "title-asc":
        return gameA.title.localeCompare(gameB.title);
      case "title-desc":
        return gameB.title.localeCompare(gameA.title);
    }
    return 0;
  };

  const handleClearSearch = () => {
    handleSearchChange("");
  };

  const filteredGames = games
    .filter((game) => {
      // note for each matches the first check is a bypass check if the filter is not used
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

      const matchesSearch = !searchQuery || game.title.includes(searchQuery);

      return (
        matchesStatus &&
        dateRangeFilter(game, selectedDateRangeFilters) &&
        matchesDevice &&
        matchesPlatform &&
        matchesRating &&
        matchesSearch
      );
    })
    .sort((a, b) => handleSort(a, b));

  const maxPages = Math.ceil(filteredGames.length / NUM_GAMES_TO_DISPLAY);

  const pageParam = searchParams.get(SEARCH_PARAM_PAGE);
  const parsedPage = Number(pageParam);
  const currentPage =
    pageParam != null && Number.isInteger(parsedPage) && parsedPage >= 0
      ? maxPages === 0
        ? 0
        : Math.min(parsedPage, maxPages - 1)
      : 0;

  // sync page search param with current page if needed
  useEffect(() => {
    const normalizedPageParam = currentPage === 0 ? null : String(currentPage);

    // no need to update if pages are in sync
    if (pageParam === normalizedPageParam) return;

    const nextParams = new URLSearchParams(searchParams);

    if (normalizedPageParam === null) {
      nextParams.delete(SEARCH_PARAM_PAGE);
    } else {
      nextParams.set(SEARCH_PARAM_PAGE, normalizedPageParam);
    }

    setSearchParams(nextParams, { replace: true });
  }, [currentPage, pageParam, searchParams, setSearchParams]);

  const currentGamesInPage = filteredGames.slice(
    currentPage * NUM_GAMES_TO_DISPLAY,
    currentPage * NUM_GAMES_TO_DISPLAY + NUM_GAMES_TO_DISPLAY,
  );

  return (
    <section className="flex flex-col gap-2">
      <div className="flex justify-between">
        {/* title */}
        <span className="flex gap-1 items-center text-text-primary">
          <LibraryBig className="text-accent" />
          <h2 className="text-xl font-semibold">Game Library</h2>
          <span className="border border-text-muted/30 rounded-lg px-2 bg-card text-sm">
            {filteredGames.length}
          </span>
        </span>

        {/* search bar (filters in real time) */}
        <div className="relative">
          <Search className="absolute top-1/2 -translate-y-1/2 left-1.5 text-text-muted size-3.5" />
          <input
            type="text"
            name="game-search"
            id="game-search"
            placeholder="Search Game..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.currentTarget.value)}
            className={`w-32 rounded-md bg-card/50 border border-text-muted/30 text-text-primary text-xs py-2 pl-6 ${searchQuery ? "pr-5" : "pr-2"}`}
          />
          {searchQuery && (
            <button
              type="button"
              className="absolute right-2 text-text-primary top-1/2 -translate-y-1/2"
              onClick={handleClearSearch}
            >
              <X className="size-3 stroke-5" />
            </button>
          )}
        </div>
      </div>

      {/* filters */}
      <GameLibraryFilters
        gameStatusFilters={gameStatusFilters}
        selectedSortOption={selectedSortOption}
        selectedDeviceFilter={selectedDeviceFilter}
        selectedPlatformFilter={selectedPlatformFilter}
        selectedRatingFilter={selectedRatingFilter}
        selectedDateRangeFilters={selectedDateRangeFilters}
        handleDeviceFilterChange={handleDeviceFilterChange}
        handlePlatformFilterChange={handlePlatformFilterChange}
        handleRatingFilterChange={handleRatingFilterChange}
        handleSortChange={handleSortChange}
        handleDateRangeApply={handleDateRangeApply}
        handleGameStatusFilterChanges={handleGameStatusFilterChanges}
      />

      {/* active filter pills */}
      <div ref={resultsStartRef} className="flex flex-wrap gap-2">
        {/* search */}
        {searchQuery && (
          <ActiveFilterPill
            label={`Search "${searchQuery}"`}
            handleClose={handleClearSearch}
          />
        )}
        {/* game statuses */}
        {checkedStatuses.length > 0 && (
          <ActiveFilterPill
            label={`Status · ${checkedStatuses.join(", ")}`}
            handleClose={() => {
              handleGameStatusFilterChanges(initialFilterOptions);
            }}
          />
        )}
        {/* platform */}
        {selectedPlatformFilter?.value && (
          <ActiveFilterPill
            label={`Platform · ${selectedPlatformFilter?.label}`}
            handleClose={() => {
              handlePlatformFilterChange(platformFilterOptions.at(0));
            }}
          />
        )}
        {/* device  */}
        {selectedDeviceFilter?.value && (
          <ActiveFilterPill
            label={`Device · ${selectedDeviceFilter?.label}`}
            handleClose={() => {
              handleDeviceFilterChange(deviceFilterOptions.at(0));
            }}
          />
        )}
        {/* rating  */}
        {selectedRatingFilter?.value && (
          <ActiveFilterPill
            label={`Rating ≥ ${selectedRatingFilter.label}`}
            handleClose={() => {
              handleRatingFilterChange(ratingFilterOptions.at(0));
            }}
          />
        )}
        {/* date range  */}
        {dateFilterLabel && (
          <ActiveFilterPill
            label={dateFilterLabel}
            handleClose={() => {
              handleDateRangeApply(null);
            }}
          />
        )}
        {/* clear all filter button */}
        {hasActiveFilters && (
          <button
            type="button"
            className="inline-flex items-center w-fit gap-1 text-xs font-semibold px-2 py-1 rounded text-backlog border border-text-muted/30"
            onClick={handleClearFilters}
          >
            Clear All <X className="size-3" />
          </button>
        )}
      </div>

      {/* results */}
      <GameLibraryResults
        currentGamesInPage={currentGamesInPage}
        handleClearFilters={handleClearFilters}
      />

      {/* pagination */}
      {currentGamesInPage.length > 0 && (
        <div className="flex justify-between items-center text-text-muted text-xs">
          {/* page count */}
          <span>
            Showing {currentPage * NUM_GAMES_TO_DISPLAY + 1}-
            {Math.min(
              currentPage * NUM_GAMES_TO_DISPLAY + NUM_GAMES_TO_DISPLAY,
              filteredGames.length,
            )}{" "}
            of {""}
            {filteredGames.length} games
          </span>

          {/* pagination buttons */}
          <div className="flex items-center gap-2">
            {/* left button */}
            <button
              type="button"
              onClick={() => {
                handlePageChange(currentPage - 1);
                resultsStartRef.current?.scrollIntoView();
              }}
              disabled={currentPage - 1 < 0}
              className={`flex justify-center items-center border border-text-muted/30 p-1 rounded bg-card ${currentPage - 1 < 0 ? "opacity-50" : "opacity-100"}`}
            >
              <ChevronLeft className="size-4" />
            </button>
            {/* number buttons (show 3 at a time) */}
            {Array.from({ length: Math.min(3, maxPages) }, (_, index) => {
              const firstVisiblePage = Math.min(
                Math.max(currentPage - 1, 0),
                maxPages - Math.min(3, maxPages),
              );

              const pageIndex = firstVisiblePage + index;
              return (
                <button
                  key={pageIndex}
                  type="button"
                  className={`border border-text-muted/30 size-7 rounded font-bold ${currentPage === pageIndex ? "bg-accent/30" : "bg-card"}`}
                  onClick={() => {
                    handlePageChange(pageIndex);
                    resultsStartRef.current?.scrollIntoView();
                  }}
                >
                  {pageIndex + 1}
                </button>
              );
            })}

            {/* right button */}
            <button
              type="button"
              onClick={() => {
                handlePageChange(currentPage + 1);
                resultsStartRef.current?.scrollIntoView();
              }}
              disabled={currentPage + 1 >= maxPages}
              className={`flex justify-center items-center border border-text-muted/30 p-1 rounded bg-card ${currentPage + 1 >= maxPages ? "opacity-50" : "opacity-100"}`}
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
