import { ChevronLeft, ChevronRight, LibraryBig, Search, X } from "lucide-react";
import { gameData } from "../../mocks/gameData";
import GameLibraryFilters from "./components/GameLibraryFilters";
import { useEffect, useRef } from "react";
import {
  platformFilterOptions,
  deviceFilterOptions,
  ratingFilterOptions,
} from "./utils/gameLibraryOptions";
import ActiveFilterPill from "./components/ActiveFilterPill";
import GameLibraryResults from "./components/GameLibraryResults";
import { useSearchParams } from "react-router";
import useGameLibraryFilters from "./hooks/useGameLibraryFilters";

const NUM_GAMES_TO_DISPLAY = 8;
const SEARCH_PARAM_PAGE = "page";

type GameLibraryProps = {
  games: typeof gameData;
};

export default function GameLibrary({ games }: GameLibraryProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  // used to take user back to the top of the game library results
  const resultsStartRef = useRef<HTMLDivElement>(null);

  const resetPage = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("page");
    setSearchParams(nextParams, { replace: true });
  };

  const handlePageChange = (page: number) => {
    const nextParams = new URLSearchParams(searchParams);

    if (page === 0) nextParams.delete(SEARCH_PARAM_PAGE);
    else nextParams.set(SEARCH_PARAM_PAGE, String(page));

    setSearchParams(nextParams, { replace: true });
  };

  const {
    searchQuery,
    gameStatusFilters,
    selectedSortOption,
    selectedPlatformFilter,
    selectedDeviceFilter,
    selectedRatingFilter,
    selectedDateRangeFilters,
    hasActiveFilters,
    dateFilterLabel,
    filteredGames,
    checkedStatuses,
    handleSearchChange,
    handleGameStatusFilterChanges,
    handleSortChange,
    handlePlatformFilterChange,
    handleDeviceFilterChange,
    handleRatingFilterChange,
    handleDateRangeApply,
    handleClearFilters,
    handleClearSearch,
  } = useGameLibraryFilters(games, resetPage);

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
              handleGameStatusFilterChanges(null);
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
