import { useState } from "react";
import { boardsService } from "../../boards/service";
import { BoardTaskType, CreateBoardTaskPayload } from "../../boards/types";

interface UseNewBoardTaskProps {
  addBoardTask: (task: BoardTaskType) => void;
}

export const useNewBoardTask = ({ addBoardTask }: UseNewBoardTaskProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onOpenNewTaskModal = () => {
    setIsOpen(true);
  };

  const onCloseNewTaskModal = () => {
    setIsOpen(false);
  };
  const onCreateNewTask = async (task: CreateBoardTaskPayload) => {
    setIsLoading(true);
    try {
      const newTask = await boardsService.createBoardTask(task);
      addBoardTask(newTask);
    } catch (error) {
      setError(error as string);
    }
  };
  return {
    isOpen,
    setIsOpen,
    isLoading,
    setIsLoading,
    error,
    setError,
    onCreateNewTask,
    onCloseNewTaskModal,
    onOpenNewTaskModal,
  };
};
