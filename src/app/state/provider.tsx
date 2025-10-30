import { useReducer } from "react";
import { AppReducer } from "./reducer";
import { AppDispatchContext, AuthContext, BoardsContext } from "./contexts";
import { initialState } from "./state";
import { AppAuthState } from "../types";
import { LocalStorage } from "../../shared/helper-fns/LocalStorage";
import { BOARDS_KEY } from "../../features/boards/const";
import { AUTH_USER_STORAGE_KEY } from "../../features/auth/consts";
import { logger } from "../../shared/logger";

export const StateProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState, () => {
    const initState = { ...initialState };
    const boards = LocalStorage.getItem(BOARDS_KEY);
    const user = LocalStorage.getItem(AUTH_USER_STORAGE_KEY);

    logger.info("Initial State", { boards, user }, "State Provider");

    if (boards) {
      initState.boards = boards;
    }
    if (user) {
      initState.userState.user = user;
      initState.userState.isAuthenticated = true;
    }

    logger.info("Initial State", { initState }, "State Provider");

    return initState;
  });

  const setAuthState = (state: AppAuthState) => {
    dispatch({ type: "SET_AUTH_STATE", payload: state });
  };

  return (
    <AppDispatchContext.Provider value={dispatch}>
      <AuthContext.Provider
        value={[{ userState: state.userState }, setAuthState]}
      >
        <BoardsContext.Provider value={state.boards}>
          {children}
        </BoardsContext.Provider>
      </AuthContext.Provider>
    </AppDispatchContext.Provider>
  );
};
