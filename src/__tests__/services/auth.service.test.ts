import { login, logout, register, getMe } from "@/services/auth.service";
import { api } from "@/server";

// Mock the server API
jest.mock("@/server", () => ({
  api: {
    auth: {
      login: jest.fn(),
      logout: jest.fn(),
      register: jest.fn(),
      me: jest.fn(),
    },
  },
}));

const mockedApi = api as jest.Mocked<typeof api>;

describe("Auth Service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("login", () => {
    it("should return user and token on successful login", async () => {
      const mockResponse = {
        success: true as const,
        data: {
          user: {
            id: "1",
            name: "Test User",
            email: "test@example.com",
            role: "employee" as const,
            isApproved: true,
            createdAt: "2024-01-01",
          },
          token: "mock-token",
        },
      };

      mockedApi.auth.login.mockResolvedValue(mockResponse);

      const result = await login({ email: "test@example.com", password: "password123" });

      expect(mockedApi.auth.login).toHaveBeenCalledWith({
        email: "test@example.com",
        password: "password123",
      });
      expect(result).toEqual(mockResponse.data);
    });

    it("should throw error on invalid credentials", async () => {
      mockedApi.auth.login.mockResolvedValue({
        success: false,
        error: "Credenciais inválidas",
        code: "INVALID_CREDENTIALS",
      });

      await expect(
        login({ email: "wrong@example.com", password: "wrong" })
      ).rejects.toThrow("Credenciais inválidas");
    });

    it("should throw error when user is not approved", async () => {
      mockedApi.auth.login.mockResolvedValue({
        success: false,
        error: "Usuário aguardando aprovação",
        code: "USER_NOT_APPROVED",
      });

      await expect(
        login({ email: "pending@example.com", password: "password" })
      ).rejects.toThrow("Usuário aguardando aprovação");
    });
  });

  describe("logout", () => {
    it("should successfully logout", async () => {
      mockedApi.auth.logout.mockResolvedValue({
        success: true,
        data: null,
      });

      await expect(logout()).resolves.not.toThrow();
      expect(mockedApi.auth.logout).toHaveBeenCalled();
    });
  });

  describe("register", () => {
    it("should return user on successful registration", async () => {
      const mockUser = {
        id: "2",
        name: "New User",
        email: "new@example.com",
        role: "employee" as const,
        isApproved: false,
        createdAt: "2024-01-01",
      };

      mockedApi.auth.register.mockResolvedValue({
        success: true,
        data: mockUser,
      });

      const result = await register({
        name: "New User",
        email: "new@example.com",
        password: "password123",
      });

      expect(result).toEqual(mockUser);
    });

    it("should throw error when email already exists", async () => {
      mockedApi.auth.register.mockResolvedValue({
        success: false,
        error: "E-mail já cadastrado",
        code: "EMAIL_ALREADY_EXISTS",
      });

      await expect(
        register({ name: "Test", email: "existing@example.com", password: "pass123" })
      ).rejects.toThrow("E-mail já cadastrado");
    });

    it("should throw error on validation failure", async () => {
      mockedApi.auth.register.mockResolvedValue({
        success: false,
        error: "Senha deve ter pelo menos 6 caracteres",
        code: "VALIDATION_ERROR",
      });

      await expect(
        register({ name: "Test", email: "test@example.com", password: "123" })
      ).rejects.toThrow("Senha deve ter pelo menos 6 caracteres");
    });
  });

  describe("getMe", () => {
    it("should return current user", async () => {
      const mockUser = {
        id: "1",
        name: "Current User",
        email: "current@example.com",
        role: "admin" as const,
        isApproved: true,
        createdAt: "2024-01-01",
      };

      mockedApi.auth.me.mockResolvedValue({
        success: true,
        data: mockUser,
      });

      const result = await getMe();

      expect(result).toEqual(mockUser);
    });

    it("should throw error when not authenticated", async () => {
      mockedApi.auth.me.mockResolvedValue({
        success: false,
        error: "Token não fornecido",
        code: "UNAUTHORIZED",
      });

      await expect(getMe()).rejects.toThrow("Token não fornecido");
    });
  });
});
