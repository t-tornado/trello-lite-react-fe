import {
  BoardsRepository,
  CreateBoardPayload,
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

  return {
    getBoards,
    updateBoard,
    createBoard,
    deleteBoard,
  };
};
