import { logger } from "../../../shared/logger";
import { BoardListType } from "../../board/types";
import {
  BoardsRepository,
  BoardTaskType,
  CreateBoardPayload,
  CreateBoardTaskPayload,
  IBoardsDataSource,
  UpdateBoardPayload,
} from "../types";

export const createBoardsRepository = (
  dataSource: IBoardsDataSource
): BoardsRepository => {
  const getBoards = async () => {
    return dataSource.getBoards();
  };

  const updateBoard = async (payload: UpdateBoardPayload) => {
    return dataSource.updateBoard(payload);
  };

  const createBoard = async (payload: CreateBoardPayload) => {
    return dataSource.createBoard(payload);
  };

  const deleteBoard = async (id: string) => {
    return dataSource.deleteBoard(id);
  };

  const getBoardById = async (id: string) => {
    return dataSource.getBoardById(id);
  };

  const getBoardTasksByListType = async (
    boardId: string,
    listType: BoardListType
  ) => {
    return dataSource.getBoardTasksByListType(boardId, listType);
  };

  const createBoardTask = async (task: CreateBoardTaskPayload) => {
    return dataSource.createBoardTask(task);
  };

  const deleteBoardTask = async (id: string) => {
    return dataSource.deleteBoardTask(id);
  };

  const updateBoardTask = async (task: BoardTaskType) => {
    logger.info("Updating board task", task, "BoardsRepository");
    return dataSource.updateBoardTask(task);
  };

  const getBoardTasks = async (boardId: string) => {
    return dataSource.getBoardTasks(boardId);
  };

  return {
    getBoards,
    updateBoard,
    createBoard,
    deleteBoard,
    getBoardById,
    getBoardTasksByListType,
    createBoardTask,
    deleteBoardTask,
    updateBoardTask,
    getBoardTasks,
  };
};
