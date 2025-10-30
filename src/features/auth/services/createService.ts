import { logger } from "../../../shared/logger";
import { AUTH_TOKEN_KEY } from "../consts";
import { IAuthRepository, LoginCredentials } from "../types";

export const createAuthService = (
  authRepository: IAuthRepository,
  storage: Storage
) => {
  const login = async (credentials: LoginCredentials) => {
    logger.info("login service", { credentials }, "Before AuthService");
    const response = await authRepository.login(credentials);
    logger.info(
      "login service",
      { response, credentials },
      "After AuthRepository"
    );
    storage.setItem(AUTH_TOKEN_KEY, response.token);
    return response;
  };

  const logout = async () => {
    return authRepository.logout();
  };

  return {
    login,
    logout,
  };
};
