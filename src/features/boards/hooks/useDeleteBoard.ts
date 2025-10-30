import { useState } from "react";
import { boardsService } from "../service";
import { logger } from "../../../shared/logger";
import {
  showErrorToast,
  showSuccessToast,
} from "../../../shared/ui-utils/showToast";
import { BoardSummary } from "../types";
import { useAppStateActions } from "../../../app/hooks/useAppStateActions";
import { useAppBoards } from "../../../app/hooks/useAppBoards";

export const useDeleteBoard = () => {
  const { setBoardsState } = useAppStateActions();
  const boards = useAppBoards();

  const [boardToDelete, setBoardToDelete] = useState<BoardSummary | null>(null);
  const [isDeletingBoard, setIsDeletingBoard] = useState(false);

  const onOpenDeleteBoardModal = (board: BoardSummary | null) => {
    setBoardToDelete(board);
  };

  const onCloseDeleteBoardModal = () => {
    setBoardToDelete(null);
  };

  const onDeleteBoard = async () => {
    setIsDeletingBoard(true);
    try {
      if (!boardToDelete?.id) {
        throw new Error("Board not found");
      }
      await boardsService.deleteBoard(boardToDelete?.id);
      setBoardsState(boards.filter((board) => board.id !== boardToDelete?.id));
      showSuccessToast("Board deleted successfully");
    } catch (error) {
      logger.error("onDeleteBoard", { error }, "Delete Board");
      showErrorToast("Failed to delete board");
    } finally {
      setIsDeletingBoard(false);
    }
  };
  return {
    openDeleteBoardModal: !!boardToDelete,
    onOpenDeleteBoardModal,
    onCloseDeleteBoardModal,
    isDeletingBoard,
    onSubmit: onDeleteBoard,
    boardToDelete,
  };
};
