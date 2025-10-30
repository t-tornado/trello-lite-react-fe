import { ActionDispatch, createContext } from "react";
import { AppAuthState, AuthStateSetter } from "../types";
import { Board } from "../../features/boards/types";

export const AuthContext = createContext<[AppAuthState, AuthStateSetter]>([
  {
    userState: {
      user: null,
      isAuthenticated: false,
    },
  },
  (() => {}) as unknown as AuthStateSetter,
]);

export const AppDispatchContext = createContext<ActionDispatch<[action: any]>>(
  () => {}
);

export const BoardsContext = createContext<Board[]>([]);
