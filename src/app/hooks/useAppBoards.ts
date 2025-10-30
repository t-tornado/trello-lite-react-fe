import { useContext } from "react";
import { BoardsContext } from "../state/contexts";

export const useAppBoards = () => {
  const boards = useContext(BoardsContext);
  return boards;
};
