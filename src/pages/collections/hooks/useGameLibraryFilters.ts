import { useEffect, useState } from "react";
import {
  deviceFilterOptions,
  platformFilterOptions,
  ratingFilterOptions,
  sortOptions,
} from "../utils/gameLibraryOptions";
import type { DateRangeSelection } from "../../../types/filters";
import { formatDate } from "../utils/formatDate";
import {
  compareGamesBySortOptions,
  dateRangeFilter,
} from "../utils/gameLibraryUtil";
import type { gameData } from "../../../mocks/gameData";

const GAME_LIBRARY_CONFIG_LOCALSTORAGE_PATH = "game-library-configs";

const initialFilterOptions = {
  "Currently Playing": false,
  Completed: false,
  Backlog: false,
  Abandoned: false,
};

export default function useGameLibraryFilters(
  games: typeof gameData,
  resetPage: () => void,
) {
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

  const [gameStatusFilters, setGameStatusFilters] = useState(
    savedFilters?.gameStatusFilters ?? initialFilterOptions,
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

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    resetPage();
  };

  const handleGameStatusFilterChanges = (
    filters: typeof gameStatusFilters | null,
  ) => {
    setGameStatusFilters(filters ?? initialFilterOptions);
    resetPage();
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

  const handleClearFilters = () => {
    handleGameStatusFilterChanges(initialFilterOptions);
    setSelectedPlatformFilter(platformFilterOptions.at(0));
    setSelectedDeviceFilter(deviceFilterOptions.at(0));
    setSelectedRatingFilter(ratingFilterOptions.at(0));
    handleDateRangeApply(null);
    handleSearchChange("");
  };

  const handleClearSearch = () => {
    handleSearchChange("");
  };

  // Save filter settings in local storage.
  useEffect(() => {
    localStorage.setItem(
      GAME_LIBRARY_CONFIG_LOCALSTORAGE_PATH,
      JSON.stringify({
        searchQuery,
        gameStatusFilters,
        selectedPlatformFilter,
        selectedDeviceFilter,
        selectedRatingFilter,
        selectedDateRangeFilters,
        selectedSortOption,
      }),
    );
  }, [
    searchQuery,
    gameStatusFilters,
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
    .sort((a, b) => compareGamesBySortOptions(selectedSortOption, a, b));

  return {
    selectedDateRangeFilters,
    selectedDeviceFilter,
    selectedPlatformFilter,
    selectedRatingFilter,
    selectedSortOption,
    searchQuery,
    gameStatusFilters,
    hasActiveFilters,
    dateFilterLabel,
    filteredGames,
    checkedStatuses,
    handleDateRangeApply,
    handleDeviceFilterChange,
    handleGameStatusFilterChanges,
    handlePlatformFilterChange,
    handleRatingFilterChange,
    handleSearchChange,
    handleSortChange,
    handleClearFilters,
    handleClearSearch,
  };
}
