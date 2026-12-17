import { gameData } from "../../../mocks/gameData";
import { monthFilterOptions } from "./gameLibraryOptions";
import type { DateRangeSelection, SelectOption } from "../../../types/filters";

export const dateRangeFilter = (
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

export const compareGamesBySortOptions = (
  selectedSortOption: SelectOption,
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
