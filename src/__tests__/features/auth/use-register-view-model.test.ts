import { renderHook, act } from "@testing-library/react-native";
import { useRouter } from "expo-router";

import { useRegisterViewModel } from "@/features/auth/register/use-register-view-model";
import { useRegisterMutation } from "@/mutations/auth/use-register-mutation";

// Mock dependencies
jest.mock("expo-router");
jest.mock("@/mutations/auth/use-register-mutation");

const mockRouter = {
  push: jest.fn(),
  replace: jest.fn(),
  back: jest.fn(),
};

const mockMutate = jest.fn();
const mockReset = jest.fn();

describe("useRegisterViewModel", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    (useRegisterMutation as jest.Mock).mockReturnValue({
      mutate: mockMutate,
      isPending: false,
      error: null,
      reset: mockReset,
    });
  });

  it("should initialize with empty form values", () => {
    const { result } = renderHook(() => useRegisterViewModel());

    expect(result.current.form.getValues()).toEqual({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  });

  it("should return isLoading as false initially", () => {
    const { result } = renderHook(() => useRegisterViewModel());

    expect(result.current.isLoading).toBe(false);
  });

  it("should return isSuccess as false initially", () => {
    const { result } = renderHook(() => useRegisterViewModel());

    expect(result.current.isSuccess).toBe(false);
  });

  it("should not call mutate when passwords do not match", async () => {
    const { result } = renderHook(() => useRegisterViewModel());

    act(() => {
      result.current.form.setValue("name", "Test User");
      result.current.form.setValue("email", "test@example.com");
      result.current.form.setValue("password", "password123");
      result.current.form.setValue("confirmPassword", "differentpassword");
    });

    await act(async () => {
      await result.current.handleRegister();
    });

    // Mutate should not have been called when passwords don't match
    expect(mockMutate).not.toHaveBeenCalled();
  });

  it("should call mutate with form data when passwords match", async () => {
    const { result } = renderHook(() => useRegisterViewModel());

    act(() => {
      result.current.form.setValue("name", "Test User");
      result.current.form.setValue("email", "test@example.com");
      result.current.form.setValue("password", "password123");
      result.current.form.setValue("confirmPassword", "password123");
    });

    await act(async () => {
      await result.current.handleRegister();
    });

    expect(mockMutate).toHaveBeenCalledWith(
      {
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      },
      expect.any(Object)
    );
  });

  it("should set isSuccess to true on successful registration", async () => {
    mockMutate.mockImplementation((_, options) => {
      options.onSuccess();
    });

    const { result } = renderHook(() => useRegisterViewModel());

    act(() => {
      result.current.form.setValue("name", "Test User");
      result.current.form.setValue("email", "test@example.com");
      result.current.form.setValue("password", "password123");
      result.current.form.setValue("confirmPassword", "password123");
    });

    await act(async () => {
      await result.current.handleRegister();
    });

    expect(result.current.isSuccess).toBe(true);
  });

  it("should navigate back on handleGoToLogin", () => {
    const { result } = renderHook(() => useRegisterViewModel());

    act(() => {
      result.current.handleGoToLogin();
    });

    expect(mockRouter.back).toHaveBeenCalled();
  });

  it("should call reset on clearError", () => {
    const { result } = renderHook(() => useRegisterViewModel());

    act(() => {
      result.current.clearError();
    });

    expect(mockReset).toHaveBeenCalled();
  });

  it("should return error message when mutation fails", () => {
    (useRegisterMutation as jest.Mock).mockReturnValue({
      mutate: mockMutate,
      isPending: false,
      error: new Error("E-mail já cadastrado"),
      reset: mockReset,
    });

    const { result } = renderHook(() => useRegisterViewModel());

    expect(result.current.error).toBe("E-mail já cadastrado");
  });

  it("should trim name and email before submitting", async () => {
    const { result } = renderHook(() => useRegisterViewModel());

    act(() => {
      result.current.form.setValue("name", "  Test User  ");
      result.current.form.setValue("email", "  test@example.com  ");
      result.current.form.setValue("password", "password123");
      result.current.form.setValue("confirmPassword", "password123");
    });

    await act(async () => {
      await result.current.handleRegister();
    });

    expect(mockMutate).toHaveBeenCalledWith(
      {
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      },
      expect.any(Object)
    );
  });
});
