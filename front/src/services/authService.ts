import { api } from "../lib/api";
import { AuthResponse, ChangePasswordRequest, LoginRequest, RegisterRequest } from "../types/auth";

const TOKEN_KEY = "accessToken";

export const authService = {
  register: async (request: RegisterRequest): Promise<AuthResponse> => {
    const response = await api<AuthResponse>("/auth/register", {
      method: "POST",
      authenticated: false,
      body: JSON.stringify(request),
    });

    localStorage.setItem(TOKEN_KEY, response.accessToken);

    return response;
  },

  login: async (request: LoginRequest): Promise<AuthResponse> => {
    const response = await api<AuthResponse>("/auth/login", {
      method: "POST",
      authenticated: false,
      body: JSON.stringify(request),
    });

    localStorage.setItem(TOKEN_KEY, response.accessToken);

    return response;
  },

  logout: (): void => {
    localStorage.removeItem(TOKEN_KEY);
  },

  getToken: (): string | null => {
    return localStorage.getItem(TOKEN_KEY);
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem(TOKEN_KEY);
  },

  changePassword: (request: ChangePasswordRequest): Promise<void> => {
    return api<void>("/auth/change-password", {
      method: "PUT",
      body: JSON.stringify(request),
    });
  },
};
