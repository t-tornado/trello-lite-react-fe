import { genToken } from "../../../shared/helper-fns/genToken";
import { AUTH_USERS_KEY } from "../consts";
import { AuthDataSourceType, LoginCredentials, UserType } from "../types";
import { logger } from "../../../shared/logger";
import { LocalStorage } from "../../../shared/helper-fns/LocalStorage";

export const localDataSource: AuthDataSourceType = {
  login: async (credentials: LoginCredentials) => {
    logger.info("login data source", { credentials }, "Before AuthDataSource");
    const storage = localStorage;
    const users = storage.getItem(AUTH_USERS_KEY) || "";
    const usersArray = !users ? [] : JSON.parse(users);

    await new Promise((resolve) => setTimeout(resolve, 2000));
    logger.info(
      "login data source",
      { usersArray, credentials },
      "After AuthDataSource"
    );
    const user = usersArray.find(
      (user: UserType) => user.email === credentials.email
    );
    logger.info(
      "login data source",
      { user, credentials },
      "After AuthDataSource"
    );
    const token = genToken();

    if (!user) {
      const newUser: UserType = {
        id: genToken(),
        name: credentials.email,
        email: credentials.email,
        initials: credentials.email.charAt(0).toUpperCase(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      return {
        token,
        user: newUser,
      };
    }

    return {
      token,
      user: user,
    };
  },

  logout: async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    LocalStorage.clear();
    return Promise.resolve();
  },
};
