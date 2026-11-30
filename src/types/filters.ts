export type GameStatusFilter = {
  "Currently Playing": boolean;
  Backlog: boolean;
  Completed: boolean;
  Abandoned: boolean;
};

export type DateRangeSelection = {
  dateField: string | undefined;
  preset: string;
  month: string | undefined;
  year: string | undefined;
  startDate: string | undefined;
  endDate: string | undefined;
};
