import { renderHook, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";

import { useRegisterMutation } from "@/mutations/auth/use-register-mutation";
import * as authService from "@/services/auth.service";

// Mock the auth service
jest.mock("@/services/auth.service");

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

describe("useRegisterMutation", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should call register service with user data", async () => {
    const mockUser = {
      id: "1",
      name: "New User",
      email: "new@example.com",
      role: "employee" as const,
      isApproved: false,
      createdAt: "2024-01-01",
    };

    mockedAuthService.register.mockResolvedValue(mockUser);

    const { result } = renderHook(() => useRegisterMutation(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      name: "New User",
      email: "new@example.com",
      password: "password123",
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(mockedAuthService.register).toHaveBeenCalledWith({
      name: "New User",
      email: "new@example.com",
      password: "password123",
    });
    expect(result.current.data).toEqual(mockUser);
  });

  it("should handle email already exists error", async () => {
    mockedAuthService.register.mockRejectedValue(new Error("E-mail já cadastrado"));

    const { result } = renderHook(() => useRegisterMutation(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      name: "Test",
      email: "existing@example.com",
      password: "password123",
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error?.message).toBe("E-mail já cadastrado");
  });

  it("should handle validation error", async () => {
    mockedAuthService.register.mockRejectedValue(
      new Error("Senha deve ter pelo menos 6 caracteres")
    );

    const { result } = renderHook(() => useRegisterMutation(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({
      name: "Test",
      email: "test@example.com",
      password: "123",
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error?.message).toBe("Senha deve ter pelo menos 6 caracteres");
  });
});
