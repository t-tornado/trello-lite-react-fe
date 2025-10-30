import { useNavigate } from "react-router-dom";
import { useAppAuth } from "../hooks/useAppAuth";
import { useEffect } from "react";

export const Entry = () => {
  const { userState } = useAppAuth()[0];
  const navigate = useNavigate();

  useEffect(() => {
    if (userState.user) {
      navigate("/boards");
    }
  }, [userState.user]);

  return null;
};
