import { useState } from "react";
import { BoardSummary, UpdateBoardPayload } from "../types";
import { boardsService } from "../service";
import { useAppStateActions } from "../../../app/hooks/useAppStateActions";
import { useAppBoards } from "../../../app/hooks/useAppBoards";
import {
  showErrorToast,
  showSuccessToast,
} from "../../../shared/ui-utils/showToast";
import { logger } from "../../../shared/logger";

export const useEditBoard = ({
  onSuccess,
}: {
  onSuccess: (payload: BoardSummary) => void;
}) => {
  const { setBoardsState } = useAppStateActions();
  const boards = useAppBoards();
  const [boardToEdit, setBoardToEdit] = useState<BoardSummary | null>(null);

  const onOpenEditBoardModal = (board: BoardSummary | null) => {
    setBoardToEdit(board);
  };

  const onCloseEditBoardModal = () => {
    setBoardToEdit(null);
  };
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onEditBoard = async (payload: UpdateBoardPayload) => {
    setIsLoading(true);
    try {
      logger.info("Updating board", { payload }, "UseEditBoard");
      if (!boardToEdit?.id) {
        throw new Error("Board not found");
      }
      const updatedBoard = await boardsService.updateBoard({
        ...payload,
        id: boardToEdit?.id,
      });
      setIsLoading(false);
      onSuccess(updatedBoard as BoardSummary);
      setBoardsState(
        boards.map((board) =>
          board.id === payload.id ? { ...board, ...updatedBoard } : board
        )
      );
      showSuccessToast("Board updated successfully");
      onCloseEditBoardModal();
    } catch (error) {
      setError(error as string);
      showErrorToast("Failed to update board");
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    onEditBoard,
    isLoading,
    error,
    boardToEdit,
    openEditBoardModal: !!boardToEdit,
    onOpenEditBoardModal,
    onCloseEditBoardModal,
  };
};
