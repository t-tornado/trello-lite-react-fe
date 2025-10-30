import { BoardList } from "./types";

export const TASK_STATUSES: BoardList[] = [
  {
    type: "todo",
    label: "To Do",
    color: "#6495ED",
  },
  {
    type: "inProgress",
    label: "In Progress",
    color: "#FF775C",
  },
  {
    type: "done",
    label: "Done",
    color: "green",
  },
];
