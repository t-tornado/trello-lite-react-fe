import { AppUserState } from "../../features/auth/types";
import { Board } from "../../features/boards/types";
import { AppState, AppStateAction } from "../types";
import { SET_AUTH_STATE, SET_BOARDS } from "./actions";

export const AppReducer = (
  state: AppState,
  action: AppStateAction
): AppState => {
  if (action.type === SET_AUTH_STATE) {
    return {
      ...state,
      userState: action.payload as AppUserState,
    };
  }
  if (action.type === SET_BOARDS) {
    return {
      ...state,
      boards: action.payload as Board[],
    };
  }
  return state;
};
