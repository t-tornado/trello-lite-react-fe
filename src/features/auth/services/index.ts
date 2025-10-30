import { localDataSource } from "../dataSources/localDataSource";
import { createAuthRepository } from "../repository/AuthRepository";
import { createAuthService } from "./createService";

const authStorage = localStorage;
const authRepository = createAuthRepository(localDataSource);
export const authService = createAuthService(authRepository, authStorage);
