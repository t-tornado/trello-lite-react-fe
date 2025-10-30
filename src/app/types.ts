import { AppUserState } from "../features/auth/types";
import { Board } from "../features/boards/types";

export interface AppAuthState {
  userState: AppUserState;
}

export interface AppState extends AppAuthState {
  boards: Board[];
}

export interface AppStateAction {
  type: string;
  payload: unknown;
}

export type AuthStateSetter = (state: AppAuthState) => void;
export type BoardsStateSetter = (boards: Board[]) => void;
