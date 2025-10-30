import { genToken } from "../../../shared/helper-fns/genToken";
import { StorageType } from "../../../shared/helper-fns/LocalStorage";
import { BOARDS_KEY, BOARDS_TASKS_KEY } from "../const";
import {
  Board,
  BoardSummary,
  CreateBoardPayload,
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

  return {
    getBoards,
    createBoard,
    updateBoard,
    deleteBoard,
  };
};
