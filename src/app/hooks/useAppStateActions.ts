import { Board } from "../../features/boards/types";
import { AppAuthState } from "../types";
import { useAppStateDispatch } from "./useAppStateDispatch";

export const useAppStateActions = () => {
  const dispatch = useAppStateDispatch();

  const setAuthState = (state: AppAuthState) => {
    dispatch({ type: "SET_AUTH_STATE", payload: state });
  };

  const setBoardsState = (boards: Board[]) => {
    dispatch({ type: "SET_BOARDS", payload: boards });
  };

  return {
    setAuthState,
    setBoardsState,
  };
};
