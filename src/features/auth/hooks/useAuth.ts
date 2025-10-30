import { useState } from "react";
import { LoginCredentials } from "../types";
import { authService } from "../services";
import { useAppAuth } from "../../../app/hooks/useAppAuth";
import { logger } from "../../../shared/logger";

export const useAuth = () => {
  const setAuthState = useAppAuth()[1];
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      logger.info("login hook", { credentials }, "Before AuthHook");
      const response = await authService.login(credentials);
      console.log("login", { response, credentials });
      logger.info("login hook", { response, credentials }, "After AuthHook");
      setAuthState({
        userState: { user: response.user, isAuthenticated: true },
      });
      // show toast
    } catch (error) {
      logger.error("login hook", { error }, "Error AuthHook");
      setError(error as string);
      // show toast
    } finally {
      setIsLoading(false);
    }
  };

  return {
    login,
    isLoading,
  };
};
