export const getStatusBgColor = (gameStatus: string) => {
  switch (gameStatus) {
    case "Currently Playing":
      return {
        dot: "bg-playing",
        label: "bg-playing/20",
        border: "border-playing/30",
        text: "text-playing"
      };
      break;
    case "Completed":
      return {
        dot: "bg-completed",
        label: "bg-completed/20",
        border: "border-completed/30",
        text: "text-completed"
      };
      break;
    case "Abandoned":
      return {
        dot: "bg-abandoned",
        label: "bg-abandoned/20",
        border: "border-abandoned/30",
        text: "text-abandoned"
      };
      break;
    default:
      return {
        dot: "bg-backlog",
        label: "bg-backlog/20",
        border: "border-backlog/30",
        text: "text-backlog"
      };
      break;
  }
};
