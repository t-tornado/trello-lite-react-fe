import { genToken } from "../../../shared/helper-fns/genToken";
import { StorageType } from "../../../shared/helper-fns/LocalStorage";
import { logger } from "../../../shared/logger";
import { BoardListType } from "../../board/types";
import { BOARDS_KEY, BOARDS_TASKS_KEY, BOARDS_TASKS_LIST_KEY } from "../const";
import {
  Board,
  BoardSummary,
  BoardTaskType,
  CreateBoardPayload,
  CreateBoardTaskPayload,
  IBoardsDataSource,
  UpdateBoardPayload,
} from "../types";

export const createLocalDataSource = (
  storage: StorageType
): IBoardsDataSource => {
  const getBoards = async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const boards = storage.getItem(BOARDS_KEY);
      const boardSummaries: BoardSummary[] = boards ? JSON.parse(boards) : [];
      const tasks = storage.getItem(BOARDS_TASKS_KEY) as unknown as any[];

      const tasksMap = new Map<string, any[]>(
        tasks.map((task) => [task.id, task])
      );

      const boardsWithUsersAndTasks = boardSummaries.map((board) => {
        return {
          ...board,
          tasks: tasksMap.get(board.id) || [],
        };
      });

      return boardsWithUsersAndTasks as Board[];
    } catch (error) {
      throw new Error("Failed to get boards");
    }
  };

  const createBoard = async (payload: CreateBoardPayload) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const newBoard: BoardSummary = {
        id: genToken(),
        name: payload.name,
        description: payload.description,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        color: payload.color,
        isStarred: false,
      };

      const boards =
        (storage.getItem(BOARDS_KEY) as unknown as BoardSummary[]) ?? [];
      const updatedBoards = [...boards, newBoard];
      storage.setItem(BOARDS_KEY, updatedBoards);
      const newBoardWithTasks: Board = {
        ...newBoard,
        tasks: [],
      };
      return newBoardWithTasks;
    } catch (error) {
      throw new Error("Failed to create board");
    }
  };

  const updateBoard = async (payload: UpdateBoardPayload) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const boards = storage.getItem(BOARDS_KEY) as unknown as BoardSummary[];
      const boardRef = boards.find((board) => board.id === payload.id);
      logger.info("Board ref", { boardRef, payload }, "LocalDataSource");

      if (!boardRef) {
        throw new Error("Board not found");
      }

      const updatedBoard = {
        ...boardRef,
        ...payload,
      };
      const updatedBoards = boards.map((board) =>
        board.id === payload.id ? updatedBoard : board
      );
      storage.setItem(BOARDS_KEY, updatedBoards);
      return updatedBoard;
    } catch (error) {
      throw new Error("Failed to update board");
    }
  };

  const deleteBoard = async (id: string) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const boards = storage.getItem(BOARDS_KEY) as unknown as BoardSummary[];
      const updatedBoards = boards.filter((board) => board.id !== id);
      storage.setItem(BOARDS_KEY, updatedBoards);
      return;
    } catch (error) {
      throw new Error("Failed to delete board");
    }
  };

  const getBoardById = async (id: string) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const boards = storage.getItem(BOARDS_KEY) as unknown as BoardSummary[];
      const board = boards.find((board) => board.id === id);
      if (!board) {
        throw new Error("Board not found");
      }
      return board as BoardSummary;
    } catch (error) {
      throw new Error("Failed to get board by id");
    }
  };

  const getBoardTasksByListType = async (
    boardId: string,
    listType: BoardListType
  ) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const tasks = (storage.getItem(BOARDS_TASKS_LIST_KEY) ??
        []) as unknown as BoardTaskType[];
      if (!tasks.length) {
        return [];
      }
      return tasks.filter(
        (task) => task.status === listType && task.boardId === boardId
      );
    } catch (error) {
      throw new Error("Failed to get board tasks by list type");
    }
  };

  const createBoardTask = async (task: CreateBoardTaskPayload) => {
    try {
      logger.info("Creating board task", task);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const tasks =
        storage.getItem(BOARDS_TASKS_LIST_KEY) ??
        ([] as unknown as BoardTaskType[]);
      const newTask = {
        ...task,
        id: genToken(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      const updatedTasks = [...tasks, newTask];
      storage.setItem(BOARDS_TASKS_LIST_KEY, updatedTasks);
      logger.info("Board task created", newTask);
      return newTask;
    } catch (error) {
      throw new Error("Failed to create board task");
    }
  };

  const deleteBoardTask = async (id: string) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const tasks = storage.getItem(
        BOARDS_TASKS_LIST_KEY
      ) as unknown as BoardTaskType[];
      const updatedTasks = tasks.filter((task) => task.id !== id);
      storage.setItem(BOARDS_TASKS_LIST_KEY, updatedTasks);
      return;
    } catch (error) {
      throw new Error("Failed to delete board task");
    }
  };

  const updateBoardTask = async (task: BoardTaskType) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const tasks = (storage.getItem(BOARDS_TASKS_LIST_KEY) ??
        []) as unknown as BoardTaskType[];
      const updatedTasks = tasks.map((t) => (t.id === task.id ? task : t));
      logger.info("Updating board task", task);
      storage.setItem(BOARDS_TASKS_LIST_KEY, updatedTasks);
      return task;
    } catch (error) {
      throw new Error("Failed to update board task");
    }
  };

  const getBoardTasks = async (boardId: string) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      const tasks = (storage.getItem(BOARDS_TASKS_LIST_KEY) ??
        []) as unknown as BoardTaskType[];
      return tasks.filter((task) => task.boardId === boardId);
    } catch (error) {
      throw new Error("Failed to get board tasks");
    }
  };

  return {
    getBoards,
    createBoard,
    updateBoard,
    deleteBoard,
    getBoardById,
    getBoardTasksByListType,
    createBoardTask,
    deleteBoardTask,
    updateBoardTask,
    getBoardTasks,
  };
};
