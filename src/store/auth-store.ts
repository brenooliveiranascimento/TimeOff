import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { createMMKVStorage } from "@/lib/storage";
import type { UserRole } from "@/server";

type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isApproved: boolean;
  createdAt: string;
};

type AuthState = {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
};

type AuthActions = {
  setAuth: (user: AuthUser, token: string) => void;
  clearAuth: () => void;
  updateUser: (user: Partial<AuthUser>) => void;
};

type AuthStore = AuthState & AuthActions;

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      ...initialState,

      setAuth: (user, token) =>
        set({
          user,
          token,
          isAuthenticated: true,
        }),

      clearAuth: () => set(initialState),

      updateUser: (userData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        })),
    }),
    {
      name: "auth-store",
      storage: createJSONStorage(() => createMMKVStorage()),
    }
  )
);

export const authSelectors = {
  user: (state: AuthStore) => state.user,
  token: (state: AuthStore) => state.token,
  isAuthenticated: (state: AuthStore) => state.isAuthenticated,
  role: (state: AuthStore) => state.user?.role ?? null,
  isEmployee: (state: AuthStore) => state.user?.role === "employee",
  isManager: (state: AuthStore) => state.user?.role === "manager",
  isAdmin: (state: AuthStore) => state.user?.role === "admin",
};
