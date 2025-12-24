import { api } from "@/server";
import type { LoginRequest, LoginResponse, RegisterRequest, User } from "@/server";

export type AuthUser = Omit<User, "password">;

export async function login(request: LoginRequest): Promise<LoginResponse> {
  const result = await api.auth.login(request);

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}

export async function logout(): Promise<void> {
  const result = await api.auth.logout();

  if (!result.success) {
    throw new Error(result.error);
  }
}

export async function getMe(): Promise<AuthUser> {
  const result = await api.auth.me();

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}

export async function refreshToken(): Promise<string> {
  const result = await api.auth.refreshToken();

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data.token;
}

export async function register(request: RegisterRequest): Promise<AuthUser> {
  const result = await api.auth.register(request);

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}
