import { api } from "@/server";
import type { User } from "@/server";

export type UserWithoutPassword = Omit<User, "password">;

export async function getPendingUsers(): Promise<UserWithoutPassword[]> {
  const result = await api.users.getPending();

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}

export async function getAllUsers(): Promise<UserWithoutPassword[]> {
  const result = await api.users.getAll();

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}

export async function approveUser(userId: string): Promise<UserWithoutPassword> {
  const result = await api.users.approve(userId);

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}

export async function rejectUser(userId: string): Promise<void> {
  const result = await api.users.reject(userId);

  if (!result.success) {
    throw new Error(result.error);
  }
}
