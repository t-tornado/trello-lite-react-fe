import { LocalStorage } from "../../../shared/helper-fns/LocalStorage";
import { createLocalDataSource } from "../dataSource/localDataSource";
import { createBoardsRepository } from "../repository/boardsRepository";
import { createBoardsService } from "./service";

const dataSource = createLocalDataSource(LocalStorage);
const boardsRepository = createBoardsRepository(dataSource);
export const boardsService = createBoardsService(
  boardsRepository,
  LocalStorage
);
