export type BoardListType = "todo" | "inProgress" | "done";

export interface BoardList {
  type: BoardListType;
  label: string;
  color: string;
}
