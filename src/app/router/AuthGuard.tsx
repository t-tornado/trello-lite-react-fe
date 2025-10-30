import { Navigate } from "react-router-dom";
import { useAppAuth } from "../hooks/useAppAuth";

export const AuthGuard = () => {
  const { userState } = useAppAuth()[0];

  if (userState.user) {
    return <Navigate to='/boards' />;
  }

  return null;
};
