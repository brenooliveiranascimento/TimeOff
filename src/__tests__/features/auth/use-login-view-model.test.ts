import { renderHook, act, waitFor } from "@testing-library/react-native";
import { useRouter } from "expo-router";

import { useLoginViewModel } from "@/features/auth/login/use-login-view-model";
import { useLoginMutation } from "@/mutations/auth/use-login-mutation";

// Mock dependencies
jest.mock("expo-router");
jest.mock("@/mutations/auth/use-login-mutation");

const mockRouter = {
  push: jest.fn(),
  replace: jest.fn(),
  back: jest.fn(),
};

const mockMutate = jest.fn();
const mockReset = jest.fn();

describe("useLoginViewModel", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    (useLoginMutation as jest.Mock).mockReturnValue({
      mutate: mockMutate,
      isPending: false,
      error: null,
      reset: mockReset,
    });
  });

  it("should initialize with empty form values", () => {
    const { result } = renderHook(() => useLoginViewModel());

    expect(result.current.form.getValues()).toEqual({
      email: "",
      password: "",
    });
  });

  it("should return isLoading as false initially", () => {
    const { result } = renderHook(() => useLoginViewModel());

    expect(result.current.isLoading).toBe(false);
  });

  it("should return error as null initially", () => {
    const { result } = renderHook(() => useLoginViewModel());

    expect(result.current.error).toBeNull();
  });

  it("should return isLoading as true when mutation is pending", () => {
    (useLoginMutation as jest.Mock).mockReturnValue({
      mutate: mockMutate,
      isPending: true,
      error: null,
      reset: mockReset,
    });

    const { result } = renderHook(() => useLoginViewModel());

    expect(result.current.isLoading).toBe(true);
  });

  it("should return error message when mutation fails", () => {
    (useLoginMutation as jest.Mock).mockReturnValue({
      mutate: mockMutate,
      isPending: false,
      error: new Error("Credenciais inválidas"),
      reset: mockReset,
    });

    const { result } = renderHook(() => useLoginViewModel());

    expect(result.current.error).toBe("Credenciais inválidas");
  });

  it("should call mutate with form data on handleLogin", async () => {
    const { result } = renderHook(() => useLoginViewModel());

    // Set form values
    act(() => {
      result.current.form.setValue("email", "test@example.com");
      result.current.form.setValue("password", "password123");
    });

    // Trigger login
    await act(async () => {
      await result.current.handleLogin();
    });

    expect(mockMutate).toHaveBeenCalledWith(
      { email: "test@example.com", password: "password123" },
      expect.any(Object)
    );
  });

  it("should navigate to admin route on successful login as admin", async () => {
    mockMutate.mockImplementation((_, options) => {
      options.onSuccess({ user: { role: "admin" } });
    });

    const { result } = renderHook(() => useLoginViewModel());

    act(() => {
      result.current.form.setValue("email", "admin@example.com");
      result.current.form.setValue("password", "admin123");
    });

    await act(async () => {
      await result.current.handleLogin();
    });

    expect(mockRouter.replace).toHaveBeenCalledWith("/(private)/(admin)");
  });

  it("should navigate to manager route on successful login as manager", async () => {
    mockMutate.mockImplementation((_, options) => {
      options.onSuccess({ user: { role: "manager" } });
    });

    const { result } = renderHook(() => useLoginViewModel());

    act(() => {
      result.current.form.setValue("email", "manager@example.com");
      result.current.form.setValue("password", "manager123");
    });

    await act(async () => {
      await result.current.handleLogin();
    });

    expect(mockRouter.replace).toHaveBeenCalledWith("/(private)/(manager)");
  });

  it("should navigate to employee route on successful login as employee", async () => {
    mockMutate.mockImplementation((_, options) => {
      options.onSuccess({ user: { role: "employee" } });
    });

    const { result } = renderHook(() => useLoginViewModel());

    act(() => {
      result.current.form.setValue("email", "employee@example.com");
      result.current.form.setValue("password", "employee123");
    });

    await act(async () => {
      await result.current.handleLogin();
    });

    expect(mockRouter.replace).toHaveBeenCalledWith("/(private)/(employee)");
  });

  it("should call reset on clearError", () => {
    const { result } = renderHook(() => useLoginViewModel());

    act(() => {
      result.current.clearError();
    });

    expect(mockReset).toHaveBeenCalled();
  });

  it("should navigate to register on handleNavigateToRegister", () => {
    const { result } = renderHook(() => useLoginViewModel());

    act(() => {
      result.current.handleNavigateToRegister();
    });

    expect(mockRouter.push).toHaveBeenCalledWith("/(public)/register");
  });

  it("should trim email before submitting", async () => {
    const { result } = renderHook(() => useLoginViewModel());

    act(() => {
      result.current.form.setValue("email", "  test@example.com  ");
      result.current.form.setValue("password", "password123");
    });

    await act(async () => {
      await result.current.handleLogin();
    });

    expect(mockMutate).toHaveBeenCalledWith(
      { email: "test@example.com", password: "password123" },
      expect.any(Object)
    );
  });
});
