import { useState } from "react";
import { LoginCredentials } from "../types";
import { authService } from "../services";
import { logger } from "../../../shared/logger";
import { useNavigate } from "react-router-dom";
import {
  showErrorToast,
  showSuccessToast,
} from "../../../shared/ui-utils/showToast";
import { useAppStateActions } from "../../../app/hooks/useAppStateActions";

export const useAuth = () => {
  const { setUserState } = useAppStateActions();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      logger.info("login hook", { credentials }, "Before AuthHook");
      const response = await authService.login(credentials);
      console.log("login", { response, credentials });
      logger.info("login hook", { response, credentials }, "After AuthHook");
      setUserState({
        user: response.user,
        isAuthenticated: true,
      });
      showSuccessToast("Login successful");
      setTimeout(() => {
        navigate("/boards");
      }, 1000);
    } catch (error) {
      logger.error("login hook", { error }, "Error AuthHook");
      setError(error as string);
      showErrorToast("Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    login,
    isLoading,
  };
};
