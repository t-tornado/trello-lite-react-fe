import { AppUserState } from "../features/auth/types";

export interface AppAuthState {
  userState: AppUserState;
}

export interface AppState extends AppAuthState {}

export interface AppStateAction {
  type: string;
  payload: unknown;
}

export type AuthStateSetter = (state: AppAuthState) => void;
