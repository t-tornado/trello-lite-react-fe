import { useReducer } from "react";
import { AppReducer } from "./reducer";
import { AppDispatchContext, AuthContext } from "./contexts";
import { initialState } from "./state";
import { AppAuthState } from "../types";

export const StateProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  const setAuthState = (state: AppAuthState) => {
    dispatch({ type: "SET_AUTH_STATE", payload: state });
  };

  return (
    <AppDispatchContext.Provider value={dispatch}>
      <AuthContext.Provider
        value={[{ userState: state.userState }, setAuthState]}
      >
        {children}
      </AuthContext.Provider>
    </AppDispatchContext.Provider>
  );
};
