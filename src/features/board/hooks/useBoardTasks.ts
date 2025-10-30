import { useEffect, useState } from "react";
import { boardsService } from "../../boards/service";
import { BoardListType } from "../types";
import { BoardTaskType } from "../../boards/types";

interface UseBoardListTasksProps {
  boardId: string;
  listType: BoardListType;
}

export const useBoardListTasks = ({
  boardId,
  listType,
}: UseBoardListTasksProps) => {
  const [boardTasks, setBoardTasks] = useState<BoardTaskType[]>([]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addBoardTask = async (task: BoardTaskType) => {
    try {
      setBoardTasks([...boardTasks, task]);
    } catch (error) {
      setError(error as string);
    }
  };

  const deleteBoardTask = (id: string) => {
    try {
      setBoardTasks(boardTasks.filter((task) => task.id !== id));
    } catch (error) {
      setError(error as string);
    }
  };

  const updateBoardTask = async (task: BoardTaskType) => {
    try {
      setBoardTasks(boardTasks.map((t) => (t.id === task.id ? task : t)));
    } catch (error) {
      setError(error as string);
    }
  };

  useEffect(() => {
    const fetchBoardTasks = async () => {
      try {
        setIsLoading(true);
        const boardTasks = await boardsService.getBoardTasksByListType(
          boardId,
          listType
        );
        setBoardTasks(boardTasks);
      } catch (error) {
        setError(error as string);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBoardTasks();
  }, [listType, boardId, isLoading]);

  return {
    boardTasks,
    isLoading,
    addBoardTask,
    deleteBoardTask,
    error,
    updateBoardTask,
  };
};
