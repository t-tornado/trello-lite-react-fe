import { AppUserState } from "../../features/auth/types";
import { Board } from "../../features/boards/types";
import {} from "../types";
import { useAppStateDispatch } from "./useAppStateDispatch";

export const useAppStateActions = () => {
  const dispatch = useAppStateDispatch();

  const setUserState = (state: AppUserState) => {
    dispatch({ type: "SET_USER_STATE", payload: state });
  };

  const setBoardsState = (boards: Board[]) => {
    dispatch({ type: "SET_BOARDS", payload: boards });
  };

  return {
    setUserState,
    setBoardsState,
  };
};
