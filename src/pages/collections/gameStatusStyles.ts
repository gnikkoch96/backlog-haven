export const getStatusBgColor = (gameStatus: string) => {
  switch (gameStatus) {
    case "Currently Playing":
      return {
        dot: "bg-playing",
        label: "bg-playing/30",
        border: "border-playing/30",
      };
      break;
    case "Completed":
      return {
        dot: "bg-completed",
        label: "bg-completed/30",
        border: "border-completed/30",
      };
      break;
    case "Abandoned":
      return {
        dot: "bg-abandoned",
        label: "bg-abandoned/30",
        border: "border-abandoned/30",
      };
      break;
    default:
      return {
        dot: "bg-backlog",
        label: "bg-backlog/30",
        border: "border-backlog/30",
      };
      break;
  }
};
