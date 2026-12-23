import { useEffect, useReducer, useState } from "react";
import {
  deviceFilterOptions,
  platformFilterOptions,
  ratingFilterOptions,
  sortOptions,
} from "../utils/gameLibraryOptions";
import type {
  DateRangeSelection,
  FilterState,
  GameStatusFilter,
  SelectOption,
} from "../../../types/filters";
import { formatDate } from "../utils/formatDate";
import {
  compareGamesBySortOptions,
  dateRangeFilter,
} from "../utils/gameLibraryUtil";
import type { gameData } from "../../../mocks/gameData";
import {
  COLLECTION_PRESETS,
  type CollectionPreset,
} from "../../../constants/collectionPresets";

const GAME_LIBRARY_CONFIG_LOCALSTORAGE_PATH = "game-library-configs";

type GameLibraryFiltersProps = {
  games: typeof gameData;
  resetPage: () => void;
  collectionPreset?: CollectionPreset;
};

type FilterAction =
  | { type: "searchChanged"; query: string }
  | { type: "gameStatusChanged"; gameStatusFilters: GameStatusFilter }
  | { type: "sortChanged"; option: SelectOption }
  | { type: "platformChanged"; option: SelectOption | undefined }
  | { type: "deviceChanged"; option: SelectOption | undefined }
  | { type: "ratingChanged"; option: SelectOption | undefined }
  | { type: "dateRangeChanged"; filters: DateRangeSelection | null }
  | { type: "reset" };

const defaultFilterState: FilterState = {
  searchQuery: "",
  gameStatusFilters: {
    "Currently Playing": false,
    Backlog: false,
    Completed: false,
    Abandoned: false,
  },
  selectedSortOption: sortOptions[0],
  selectedPlatformFilter: platformFilterOptions.at(0),
  selectedDeviceFilter: deviceFilterOptions.at(0),
  selectedRatingFilter: ratingFilterOptions.at(0),
  selectedDateRangeFilters: null,
};

function filterReducer(state: FilterState, action: FilterAction): FilterState {
  switch (action.type) {
    case "searchChanged":
      return { ...state, searchQuery: action.query };
    case "gameStatusChanged":
      return { ...state, gameStatusFilters: action.gameStatusFilters };
    case "sortChanged":
      return { ...state, selectedSortOption: action.option };
    case "platformChanged":
      return { ...state, selectedPlatformFilter: action.option };
    case "deviceChanged":
      return { ...state, selectedDeviceFilter: action.option };
    case "ratingChanged":
      return { ...state, selectedRatingFilter: action.option };
    case "dateRangeChanged":
      return { ...state, selectedDateRangeFilters: action.filters };
    case "reset":
      return defaultFilterState;
    default: {
      const unhandledAction: never = action;
      throw new Error(`Unhandled filter action: ${unhandledAction}`);
    }
  }
}

function readSavedFilters(): Partial<FilterState> | null {
  try {
    const stored = localStorage.getItem(GAME_LIBRARY_CONFIG_LOCALSTORAGE_PATH);
    return stored ? JSON.parse(stored) : null;
  } catch (e) {
    return null;
  }
}

function initializeFilters({
  savedFilters,
  collectionPreset,
}: {
  savedFilters: Partial<FilterState> | null;
  collectionPreset?: CollectionPreset;
}): FilterState {
  switch (collectionPreset) {
    case COLLECTION_PRESETS.CURRENT_PLAYING_ONLY:
      return {
        ...defaultFilterState,
        gameStatusFilters: {
          ...defaultFilterState.gameStatusFilters,
          "Currently Playing": true,
        },
      };
    default:
      const saved = savedFilters ?? {};
      return {
        ...defaultFilterState,
        ...saved,
        gameStatusFilters: {
          ...defaultFilterState.gameStatusFilters,
          ...saved.gameStatusFilters,
        },
      };
  }
}

export default function useGameLibraryFilters({
  games,
  resetPage,
  collectionPreset,
}: GameLibraryFiltersProps) {
  const [savedFilters] = useState(readSavedFilters);
  const [filters, dispatch] = useReducer(
    filterReducer,
    { savedFilters, collectionPreset },
    initializeFilters,
  );

  const handleSearchChange = (query: string) => {
    dispatch({ type: "searchChanged", query });
    resetPage();
  };

  const handleGameStatusFilterChanges = (
    gameStatusFilters: typeof filters.gameStatusFilters | null,
  ) => {
    dispatch({
      type: "gameStatusChanged",
      gameStatusFilters:
        gameStatusFilters ?? defaultFilterState.gameStatusFilters,
    });
    resetPage();
  };

  const handleSortChange = (option: typeof filters.selectedSortOption) => {
    dispatch({ type: "sortChanged", option });
    resetPage();
  };

  const handlePlatformFilterChange = (
    option: typeof filters.selectedPlatformFilter,
  ) => {
    dispatch({ type: "platformChanged", option });
    resetPage();
  };

  const handleDeviceFilterChange = (
    option: typeof filters.selectedDeviceFilter,
  ) => {
    dispatch({ type: "deviceChanged", option });
    resetPage();
  };

  const handleRatingFilterChange = (
    option: typeof filters.selectedRatingFilter,
  ) => {
    dispatch({ type: "ratingChanged", option });
    resetPage();
  };

  const handleDateRangeApply = (filters: DateRangeSelection | null) => {
    dispatch({ type: "dateRangeChanged", filters });
    resetPage();
  };

  const handleClearFilters = () => {
    dispatch({ type: "reset" });
    resetPage();
  };

  const handleClearSearch = () => {
    handleSearchChange("");
  };

  // Save filter settings in local storage.
  useEffect(() => {
    localStorage.setItem(
      GAME_LIBRARY_CONFIG_LOCALSTORAGE_PATH,
      JSON.stringify(filters),
    );
  }, [filters]);

  // status[0] = game status, status[1] = is checked
  const checkedStatuses = Object.entries(filters.gameStatusFilters)
    .filter((status) => status[1] === true)
    .map((status) => status[0]);

  const hasActiveFilters =
    checkedStatuses.length > 0 ||
    filters.selectedPlatformFilter?.value ||
    filters.selectedDeviceFilter?.value ||
    filters.selectedRatingFilter?.value ||
    filters.searchQuery ||
    (filters.selectedDateRangeFilters &&
      ((filters.selectedDateRangeFilters.preset !== "All Time" &&
        filters.selectedDateRangeFilters.preset) ||
        filters.selectedDateRangeFilters.year ||
        filters.selectedDateRangeFilters.startDate));

  const dateFilterLabel =
    filters.selectedDateRangeFilters &&
    (filters.selectedDateRangeFilters.preset &&
    filters.selectedDateRangeFilters.preset !== "All Time"
      ? `${filters.selectedDateRangeFilters.dateField} · ${filters.selectedDateRangeFilters.preset}`
      : filters.selectedDateRangeFilters.year
        ? filters.selectedDateRangeFilters.month
          ? // month year pill
            `${filters.selectedDateRangeFilters.dateField} · ${filters.selectedDateRangeFilters.month} ${filters.selectedDateRangeFilters.year}`
          : // year pill
            `${filters.selectedDateRangeFilters.dateField} · ${filters.selectedDateRangeFilters.year}`
        : filters.selectedDateRangeFilters?.startDate &&
          filters.selectedDateRangeFilters.endDate &&
          // date range pill
          `${filters.selectedDateRangeFilters.dateField} · ${formatDate(filters.selectedDateRangeFilters.startDate)} - ${formatDate(filters.selectedDateRangeFilters.endDate)} `);

  const filteredGames = games
    .filter((game) => {
      // note for each matches the first check is a bypass check if the filter is not used
      const matchesStatus =
        checkedStatuses.length === 0 || checkedStatuses.includes(game.status);

      const matchesPlatform =
        !filters.selectedPlatformFilter?.value ||
        game.platform === filters.selectedPlatformFilter?.value;

      const matchesDevice =
        !filters.selectedDeviceFilter?.value ||
        game.device === filters.selectedDeviceFilter.value;

      const matchesRating =
        !filters.selectedRatingFilter?.value ||
        (game.rating &&
          game.rating >= Number(filters.selectedRatingFilter.value));

      const matchesSearch =
        !filters.searchQuery || game.title.includes(filters.searchQuery);

      return (
        matchesStatus &&
        dateRangeFilter(game, filters.selectedDateRangeFilters) &&
        matchesDevice &&
        matchesPlatform &&
        matchesRating &&
        matchesSearch
      );
    })
    .sort((a, b) =>
      compareGamesBySortOptions(filters.selectedSortOption, a, b),
    );

  return {
    filters,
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
