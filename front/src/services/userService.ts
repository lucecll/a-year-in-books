import { api } from "../lib/api";
import { UpdateUserRequest, User } from "../types/user";

export const userService = {
  getCurrentUser: (): Promise<User> => {
    return api<User>("/users/me");
  },

  updateProfile: (request: UpdateUserRequest): Promise<User> => {
    return api<User>("/users/me", {
      method: "PUT",
      body: JSON.stringify(request),
    });
  },
};
