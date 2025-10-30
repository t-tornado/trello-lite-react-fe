export interface UserType {
  id: string;
  name: string;
  email: string;
  initials: string;
  createdAt: string;
  updatedAt: string;
}

export interface IAuthRepository {
  login: (credentials: LoginCredentials) => Promise<LoginResponse>;
  logout: () => Promise<void>;
}

export interface LoginCredentials {
  email: string;
}

export interface LoginResponse {
  token: string;
  user: UserType;
}

export interface LogoutResponse {
  success: boolean;
}

export interface AuthDataSourceType {
  login: (credentials: LoginCredentials) => Promise<LoginResponse>;
  logout: () => Promise<void>;
}

export interface AppUserState {
  user: UserType | null;
  isAuthenticated: boolean;
}
