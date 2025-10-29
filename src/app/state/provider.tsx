import { useReducer } from "react";
import { AppReducer } from "./reducer";

export const StateProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(AppReducer, {});

  return <div>{children}</div>;
};
