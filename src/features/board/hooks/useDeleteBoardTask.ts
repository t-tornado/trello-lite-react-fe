import { useState } from "react";
import { BoardTaskType } from "../../boards/types";
import { boardsService } from "../../boards/service";
import {
  showErrorToast,
  showSuccessToast,
} from "../../../shared/ui-utils/showToast";
import { logger } from "../../../shared/logger";

interface UseDeleteBoardTaskProps {
  onSuccess: (id: string) => void;
}

export const useDeleteBoardTask = ({ onSuccess }: UseDeleteBoardTaskProps) => {
  const [taskToDelete, setTaskToDelete] = useState<BoardTaskType | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  const onOpenDeleteTaskModal = (task: BoardTaskType) => {
    setTaskToDelete(task);
  };

  const onCloseDeleteTaskModal = () => {
    setTaskToDelete(null);
  };

  const handelOnSubmit = async () => {
    try {
      setIsLoading(true);
      if (!taskToDelete) return;

      await boardsService.deleteBoardTask(taskToDelete.id);
      onSuccess(taskToDelete.id);
      onCloseDeleteTaskModal();
      showSuccessToast("Board task deleted successfully");
    } catch (error) {
      logger.error("handelOnSubmit", { error }, "Delete Board Task");
      showErrorToast("Failed to delete board task");
    }
  };

  return {
    isOpen: !!taskToDelete,
    handelOnSubmit,
    onCloseDeleteTaskModal,
    onOpenDeleteTaskModal,
    taskToDelete,
    isLoading,
  };
};
