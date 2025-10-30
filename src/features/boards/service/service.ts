import { logger } from "../../../shared/logger";
import { BoardListType } from "../../board/types";
import {
  BoardsRepository,
  BoardsService,
  BoardTaskType,
  CreateBoardPayload,
  CreateBoardTaskPayload,
  UpdateBoardPayload,
} from "../types";

export const createBoardsService = (
  repository: BoardsRepository
): BoardsService => {
  const updateBoard = async (payload: UpdateBoardPayload) => {
    const updatedBoard = await repository.updateBoard(payload);
    return updatedBoard;
  };

  const getBoards = async () => {
    return await repository.getBoards();
  };

  const createBoard = async (payload: CreateBoardPayload) => {
    return await repository.createBoard(payload);
  };

  const deleteBoard = async (id: string) => {
    return repository.deleteBoard(id);
  };
  const getBoardById = async (id: string) => {
    return repository.getBoardById(id);
  };

  const getBoardTasksByListType = async (
    boardId: string,
    listType: BoardListType
  ) => {
    return repository.getBoardTasksByListType(boardId, listType);
  };

  const createBoardTask = async (task: CreateBoardTaskPayload) => {
    return repository.createBoardTask(task);
  };

  const deleteBoardTask = async (id: string) => {
    return repository.deleteBoardTask(id);
  };

  const updateBoardTask = async (task: BoardTaskType) => {
    logger.info("Updating board task", task, "BoardsService");
    return repository.updateBoardTask(task);
  };
  const getBoardTasks = async (boardId: string) => {
    return repository.getBoardTasks(boardId);
  };

  return {
    updateBoard,
    getBoards,
    createBoard,
    createBoardTask,
    deleteBoard,
    getBoardById,
    getBoardTasksByListType,
    deleteBoardTask,
    updateBoardTask,
    getBoardTasks,
  };
};
