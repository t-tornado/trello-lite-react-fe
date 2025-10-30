import { useContext } from "react";
import { AppDispatchContext } from "../state/contexts";

export const useAppStateDispatch = () => {
  const dispatch = useContext(AppDispatchContext);
  return dispatch;
};
