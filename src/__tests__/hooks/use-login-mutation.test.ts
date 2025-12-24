import { renderHook, waitFor, act } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";

import { useLoginMutation } from "@/mutations/auth/use-login-mutation";
import * as authService from "@/services/auth.service";

// Mock the auth service
jest.mock("@/services/auth.service");

// Mock zustand store
jest.mock("@/store", () => ({
  useAuthStore: jest.fn((selector) => {
    const state = {
      user: null,
      token: null,
      setAuth: jest.fn(),
      clearAuth: jest.fn(),
    };
    return typeof selector === "function" ? selector(state) : state;
  }),
}));

const mockedAuthService = authService as jest.Mocked<typeof authService>;

// Create a wrapper with QueryClientProvider
const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return ({ children }: { children: React.ReactNode }) =>
    React.createElement(QueryClientProvider, { client: queryClient }, children);
};

describe("useLoginMutation", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should call login service with credentials", async () => {
    const mockResponse = {
      user: {
        id: "1",
        name: "Test User",
        email: "test@example.com",
        role: "employee" as const,
        isApproved: true,
        createdAt: "2024-01-01",
      },
      token: "mock-token",
    };

    mockedAuthService.login.mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useLoginMutation(), {
      wrapper: createWrapper(),
    });

    act(() => {
      result.current.mutate({ email: "test@example.com", password: "password123" });
    });

    await waitFor(() => {
      expect(mockedAuthService.login).toHaveBeenCalledWith({
        email: "test@example.com",
        password: "password123",
      });
    });
  });

  it("should handle login error", async () => {
    mockedAuthService.login.mockRejectedValue(new Error("Credenciais inválidas"));

    const { result } = renderHook(() => useLoginMutation(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({ email: "wrong@example.com", password: "wrong" });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error?.message).toBe("Credenciais inválidas");
  });

  it("should be in pending state while logging in", async () => {
    let resolveLogin: (value: unknown) => void;
    mockedAuthService.login.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveLogin = resolve;
        })
    );

    const { result } = renderHook(() => useLoginMutation(), {
      wrapper: createWrapper(),
    });

    act(() => {
      result.current.mutate({ email: "test@example.com", password: "password123" });
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(true);
    });

    // Clean up
    act(() => {
      resolveLogin!({
        user: { id: "1", name: "Test", email: "test@example.com", role: "employee", isApproved: true, createdAt: "" },
        token: "token",
      });
    });
  });
});
