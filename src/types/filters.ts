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
