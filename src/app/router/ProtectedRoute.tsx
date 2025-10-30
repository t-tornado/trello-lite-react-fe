import { useAppAuth } from "../hooks/useAppAuth";
import { JSX } from "react";
import { logger } from "../../shared/logger";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const ProtectedRoute = ({
  children,
}: {
  children: JSX.Element | null;
}) => {
  const { userState } = useAppAuth()[0];
  logger.info("ProtectedRoute", { user: userState.user }, "ProtectedRoute");
  const navigate = useNavigate();

  useEffect(() => {
    if (!userState.user) {
      navigate("/get-started");
    }
  }, [userState.user, navigate]);

  return children ?? null;
};
