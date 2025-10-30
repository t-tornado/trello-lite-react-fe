import { genToken } from "../../../shared/helper-fns/genToken";
import { AUTH_USERS_KEY } from "../consts";
import { AuthDataSourceType, LoginCredentials, UserType } from "../types";
import { logger } from "../../../shared/logger";
import { showErrorToast } from "../../../shared/ui-utils/showToast";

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
    if (!user) {
      showErrorToast("User not found");
    }

    const token = genToken();

    return {
      token,
      user: user,
    };
  },
};
