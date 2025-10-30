import { AppUserState } from "../../features/auth/types";
import { AppState, AppStateAction } from "../types";
import { SET_AUTH_STATE } from "./actions";

export const AppReducer = (state: AppState, action: AppStateAction) => {
  if (action.type === SET_AUTH_STATE) {
    return {
      ...state,
      userState: action.payload as AppUserState,
    };
  }
  return state;
};
