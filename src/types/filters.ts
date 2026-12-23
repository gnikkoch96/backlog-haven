export type GameStatusFilter = {
  "Currently Playing": boolean;
  Backlog: boolean;
  Completed: boolean;
  Abandoned: boolean;
};

export type DateRangeSelection = {
  dateField: string | undefined;
  preset:
    | "All Time"
    | "This Month"
    | "Last Month"
    | "This Year"
    | "Last Year"
    | ""
    | undefined;
  month: string | undefined;
  year: string | undefined;
  startDate: string | undefined;
  endDate: string | undefined;
};

export type SelectOption = {
  label: string;
  value: string;
};

export type FilterState = {
  searchQuery: string;
  gameStatusFilters: GameStatusFilter;
  selectedSortOption: SelectOption;
  selectedPlatformFilter: SelectOption | undefined;
  selectedDeviceFilter: SelectOption | undefined;
  selectedRatingFilter: SelectOption | undefined;
  selectedDateRangeFilters: DateRangeSelection | null;
};
