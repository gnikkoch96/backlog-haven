export const sortOptions = [
  { label: "Date Added - Newest", value: "date-add-desc" },
  { label: "Date Added - Oldest", value: "date-add-asc" },
  { label: "Title - A-Z", value: "title-asc" },
  { label: "Title - Z-A", value: "title-desc" },
  { label: "Date Started - Newest", value: "date-start-desc" },
  { label: "Date Started - Oldest", value: "date-start-asc" },
  { label: "Date Finished - Newest", value: "date-finish-desc" },
  { label: "Date Finished - Oldest", value: "date-finish-asc" },
  { label: "Rating - Highest", value: "rating-desc" },
  { label: "Rating - Lowest", value: "rating-asc" },
];

// TODO make it based on platforms the user has
export const platformFilterOptions = [
  { label: "All Platforms", value: "" },
  { label: "NS", value: "Nintendo Switch" },
  { label: "PC", value: "PC" },
  { label: "PS2", value: "PS2" },
  { label: "PS3", value: "PS3" },
  { label: "PS4", value: "PS4" },
  { label: "PS5", value: "PS5" },
];

// TODO make it based on the devices the user PS
export const deviceFilterOptions = [
  { label: "All Systems / Devices", value: "" },
  { label: "PC", value: "PC" },
  { label: "Nintendo Switch", value: "NS" },
  { label: "PS2", value: "PS2" },
  { label: "PS3", value: "PS3" },
  { label: "PS4", value: "PS4" },
  { label: "PS5", value: "PS5" },
  { label: "Rog Ally", value: "RA" },
  { label: "Steam Deck", value: "SD" },
  { label: "XBXX", value: "XBXX" },
];

export const ratingFilterOptions = [
  { label: "All Ratings", value: "" },
  { label: "10", value: "10" },
  { label: ">= 9", value: "9" },
  { label: ">= 8", value: "8" },
  { label: ">= 7", value: "7" },
  { label: ">= 6", value: "6" },
  { label: ">= 5", value: "5" },
  { label: ">= 4", value: "4" },
  { label: ">= 3", value: "3" },
  { label: ">= 2", value: "2" },
  { label: ">= 1", value: "1" },
];

export const dateFieldOptions = [
  { label: "Date Added", value: "Date Added" },
  { label: "Date Started", value: "Date Started" },
  { label: "Date Finished", value: "Date Finished" },
];

export const quickPresetsOptions = [
  { label: "All Time", value: "All Time" },
  { label: "This Month", value: "This Month" },
  { label: "Last Month", value: "Last Month" },
  { label: "This Year", value: "This Year" },
  { label: "Last Year", value: "Last Year" },
] as const;

// placeholder
export const yearFilterOptions = [
  { label: "Select Year", value: "" },
  { label: "2026", value: "2026" },
  { label: "2025", value: "2025" },
  { label: "2024", value: "2024" },
];

export const monthFilterOptions = [
  { label: "All Months", value: "" },
  { label: "Jan", value: "January" },
  { label: "Feb", value: "February" },
  { label: "Mar", value: "March" },
  { label: "Apr", value: "April" },
  { label: "May", value: "May" },
  { label: "Jun", value: "June" },
  { label: "Jul", value: "July" },
  { label: "Aug", value: "August" },
  { label: "Sept", value: "September" },
  { label: "Oct", value: "October" },
  { label: "Nov", value: "November" },
  { label: "Dec", value: "December" },
];
