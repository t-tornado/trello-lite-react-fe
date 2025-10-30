import { Navigate } from "react-router-dom";
import { useAppAuth } from "../hooks/useAppAuth";
import { JSX } from "react";

export const ProtectedRoute = ({
  children,
}: {
  children: JSX.Element | null;
}) => {
  const { userState } = useAppAuth()[0];

  if (!userState.user) {
    return <Navigate to='/login' />;
  }

  return children ?? null;
};
