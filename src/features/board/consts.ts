import { BoardList } from "./types";
import { BOARDS_COLOR_PALLET } from "../boards/const";

export const TASK_STATUSES: BoardList[] = [
  {
    type: "todo",
    label: "To Do",
    color: BOARDS_COLOR_PALLET.slate,
  },
  {
    type: "inProgress",
    label: "In Progress",
    color: BOARDS_COLOR_PALLET.orange,
  },
  {
    type: "done",
    label: "Done",
    color: BOARDS_COLOR_PALLET.green,
  },
];
