import { useContext } from "react";
import { AuthContext } from "../state/contexts";

export const useAppAuth = () => {
  return useContext(AuthContext);
};
