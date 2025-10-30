import { StorageType } from "../../../shared/helper-fns/LocalStorage";
import { logger } from "../../../shared/logger";
import { AUTH_TOKEN_KEY, AUTH_USER_STORAGE_KEY } from "../consts";
import { IAuthRepository, LoginCredentials } from "../types";

export const createAuthService = (
  authRepository: IAuthRepository,
  storage: StorageType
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
    storage.setItem(AUTH_USER_STORAGE_KEY, response.user);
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
