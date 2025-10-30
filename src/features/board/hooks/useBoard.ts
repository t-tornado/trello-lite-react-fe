import { useNavigate, useParams } from "react-router-dom";
import { BoardSummary, BoardTaskType } from "../../boards/types";
import { useEffect, useState } from "react";
import { boardsService } from "../../boards/service";
import { logger } from "../../../shared/logger";
import { showErrorToast } from "../../../shared/ui-utils/showToast";

export const useBoard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [board, setBoard] = useState<BoardSummary | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tasks, setTasks] = useState<BoardTaskType[]>([]);

  const onViewBoards = () => {
    navigate("/boards");
  };

  const addBoardTask = async (task: BoardTaskType) => {
    try {
      setTasks([...tasks, task]);
    } catch (error) {
      setError(error as string);
    }
  };

  const deleteBoardTask = (id: string) => {
    try {
      setTasks(tasks.filter((task) => task.id !== id));
    } catch (error) {
      setError(error as string);
    }
  };

  const updateBoard = async (payload: BoardSummary) => {
    setBoard({ ...board, ...payload });
  };

  const updateBoardTask = async (task: BoardTaskType) => {
    try {
      logger.info("Updating board task", task, "UseBoard");
      await boardsService.updateBoardTask(task);
      setTasks(tasks.map((t) => (t.id === task.id ? task : t)));
    } catch (error) {
      setError(error as string);
    }
  };

  useEffect(() => {
    const fetchBoard = async (id: string) => {
      try {
        setIsLoading(true);
        const [board, tasks] = await Promise.all([
          boardsService.getBoardById(id),
          boardsService.getBoardTasks(id),
        ]);
        setTasks(tasks);
        setBoard(board as BoardSummary);
      } catch (error) {
        logger.error("fetchBoard", { error }, "Fetch Board");
        setError(error as string);
        showErrorToast("Failed to fetch board");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchBoard(id);
    }
  }, [id]);

  return {
    board,
    isLoading,
    error,
    tasks,
    addBoardTask,
    deleteBoardTask,
    updateBoardTask,
    onViewBoards,
    updateBoard,
  };
};
