import { AppState } from "../types";

export const initialState: AppState = {
  userState: {
    isAuthenticated: false,
    user: null,
  },
  boards: [],
};
