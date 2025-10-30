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

export interface BoardsRepository {
  getBoards: () => Promise<Board[]>;
  updateBoard: (payload: UpdateBoardPayload) => Promise<BoardSummary>;
  deleteBoard: (id: string) => Promise<void>;
  createBoard: (payload: CreateBoardPayload) => Promise<BoardSummary>;
}

export interface IBoardsDataSource {
  getBoards: () => Promise<Board[]>;
  createBoard: (payload: CreateBoardPayload) => Promise<BoardSummary>;
  updateBoard: (payload: UpdateBoardPayload) => Promise<BoardSummary>;
  deleteBoard: (id: string) => Promise<void>;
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
  deleteBoard: (id: string) => Promise<void>;
}

export interface UpdateBoardTaskPayload {
  boardId: string;
  taskId: string;
  payload: any;
}
