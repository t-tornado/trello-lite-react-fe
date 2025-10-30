import { useState } from "react";
import { boardsService } from "../service";
import { BoardSummary, CreateBoardPayload } from "../types";
import { useAppStateActions } from "../../../app/hooks/useAppStateActions";
import { useAppBoards } from "../../../app/hooks/useAppBoards";
import { logger } from "../../../shared/logger";
import {
  showErrorToast,
  showSuccessToast,
} from "../../../shared/ui-utils/showToast";
import { useNavigate } from "react-router-dom";

export const useBoards = () => {
  const { setBoardsState } = useAppStateActions();
  const boards = useAppBoards();
  const navigate = useNavigate();

  const [openNewBoardModal, setOpenNewBoardModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const onOpenNewBoardModal = () => {
    setOpenNewBoardModal(true);
  };

  const onCloseNewBoardModal = () => {
    setOpenNewBoardModal(false);
  };

  const onCreateNewBoard = async (payload: CreateBoardPayload) => {
    setIsLoading(true);
    try {
      const newBoard = await boardsService.createBoard(payload);
      setBoardsState([...boards, { ...newBoard, tasks: [] }]);
      setIsLoading(false);
      showSuccessToast("Board created successfully");
      onCloseNewBoardModal();
    } catch (error) {
      logger.error("onCreateNewBoard", { error }, "Create Board");
      showErrorToast("Failed to create board");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClickBoard = (board: BoardSummary) => {
    navigate(`/boards/${board.id}`);
  };

  return {
    openNewBoardModal,
    onOpenNewBoardModal,
    onCloseNewBoardModal,
    onCreateNewBoard,
    isCreatingNewBoard: isLoading,
    handleClickBoard,
  };
};
