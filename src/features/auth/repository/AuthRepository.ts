import { logger } from "../../../shared/logger";
import {
  AuthDataSourceType,
  IAuthRepository,
  LoginCredentials,
} from "../types";

export const createAuthRepository = (
  dataSource: AuthDataSourceType
): IAuthRepository => {
  const login = async (credentials: LoginCredentials) => {
    logger.info("login repository", { credentials }, "Before AuthRepository");
    const response = await dataSource.login(credentials);
    logger.info(
      "login repository",
      { response, credentials },
      "After AuthDataSource"
    );
    return response;
  };

  const logout = async () => {
    return dataSource.logout();
  };

  return {
    login,
    logout,
  };
};
