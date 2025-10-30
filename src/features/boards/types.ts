import { BoardListType } from "../board/types";

export interface BoardSummary {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  isStarred: boolean;
  color: string;
}

export interface Board extends BoardSummary {
  tasks: any[];
}

export type BoardListTypeTaskFn = (
  boardId: string,
  listType: BoardListType
) => Promise<BoardTaskType[]>;

export type CreateBoardTaskFn = (
  task: CreateBoardTaskPayload
) => Promise<BoardTaskType>;

export type DeleteBoardTaskFn = (id: string) => Promise<void>;
export type UpdateBoardTaskFn = (task: BoardTaskType) => Promise<BoardTaskType>;
export interface BoardsRepository {
  getBoards: () => Promise<Board[]>;
  updateBoard: (payload: UpdateBoardPayload) => Promise<BoardSummary>;
  deleteBoard: (id: string) => Promise<void>;
  createBoard: (payload: CreateBoardPayload) => Promise<BoardSummary>;
  getBoardById: (id: string) => Promise<BoardSummary>;
  getBoardTasksByListType: BoardListTypeTaskFn;
  createBoardTask: CreateBoardTaskFn;
  deleteBoardTask: DeleteBoardTaskFn;
  updateBoardTask: UpdateBoardTaskFn;
  getBoardTasks: (boardId: string) => Promise<BoardTaskType[]>;
}

export interface IBoardsDataSource {
  getBoards: () => Promise<Board[]>;
  createBoard: (payload: CreateBoardPayload) => Promise<BoardSummary>;
  updateBoard: (payload: UpdateBoardPayload) => Promise<BoardSummary>;
  deleteBoard: (id: string) => Promise<void>;
  getBoardById: (id: string) => Promise<BoardSummary>;
  getBoardTasksByListType: BoardListTypeTaskFn;
  createBoardTask: CreateBoardTaskFn;
  deleteBoardTask: DeleteBoardTaskFn;
  updateBoardTask: UpdateBoardTaskFn;

  getBoardTasks: (boardId: string) => Promise<BoardTaskType[]>;
}

export interface CreateBoardPayload {
  name: string;
  description: string;
  color: string;
}

export interface UpdateBoardPayload {
  name: string;
  description: string;
  color: string;
  id: string;
}

export interface BoardsService {
  updateBoard: (payload: UpdateBoardPayload) => Promise<BoardSummary>;
  createBoard: (payload: CreateBoardPayload) => Promise<BoardSummary>;
  getBoards: () => Promise<BoardSummary[]>;
  getBoardTasks: (boardId: string) => Promise<BoardTaskType[]>;
  deleteBoard: (id: string) => Promise<void>;
  getBoardById: (id: string) => Promise<BoardSummary>;
  getBoardTasksByListType: BoardListTypeTaskFn;
  createBoardTask: CreateBoardTaskFn;
  deleteBoardTask: DeleteBoardTaskFn;
  updateBoardTask: UpdateBoardTaskFn;
}

export interface UpdateBoardTaskPayload {
  boardId: string;
  taskId: string;
  payload: any;
}

export interface BoardTaskType {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  dueDate: string;
  status: BoardListType;
  boardId: string;
}

export type CreateBoardTaskPayload = Omit<
  BoardTaskType,
  "id" | "createdAt" | "updatedAt"
>;
