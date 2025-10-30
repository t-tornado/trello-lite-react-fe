import { Navigate } from "react-router-dom";
import { useAppAuth } from "../hooks/useAppAuth";

export const Entry = () => {
  const { userState } = useAppAuth()[0];

  if (!userState.user) {
    return <Navigate to='/login' />;
  }

  return null;
};
