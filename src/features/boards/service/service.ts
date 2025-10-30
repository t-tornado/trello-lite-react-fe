import { StorageType } from "../../../shared/helper-fns/LocalStorage";
import {
  BoardsRepository,
  BoardsService,
  CreateBoardPayload,
  UpdateBoardPayload,
} from "../types";

export const createBoardsService = (
  repository: BoardsRepository,
  storage: StorageType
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

  return {
    updateBoard,
    getBoards,
    createBoard,
    deleteBoard,
  };
};
