import {
  getPendingUsers,
  getAllUsers,
  approveUser,
  rejectUser,
} from "@/services/users.service";
import { api } from "@/server";

// Mock the server API
jest.mock("@/server", () => ({
  api: {
    users: {
      getPending: jest.fn(),
      getAll: jest.fn(),
      approve: jest.fn(),
      reject: jest.fn(),
    },
  },
}));

const mockedApi = api as jest.Mocked<typeof api>;

describe("Users Service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockUsers = [
    {
      id: "1",
      name: "Pending User 1",
      email: "pending1@example.com",
      role: "employee" as const,
      isApproved: false,
      createdAt: "2024-01-01",
    },
    {
      id: "2",
      name: "Pending User 2",
      email: "pending2@example.com",
      role: "employee" as const,
      isApproved: false,
      createdAt: "2024-01-02",
    },
  ];

  describe("getPendingUsers", () => {
    it("should return list of pending users", async () => {
      mockedApi.users.getPending.mockResolvedValue({
        success: true,
        data: mockUsers,
      });

      const result = await getPendingUsers();

      expect(result).toEqual(mockUsers);
      expect(mockedApi.users.getPending).toHaveBeenCalled();
    });

    it("should return empty array when no pending users", async () => {
      mockedApi.users.getPending.mockResolvedValue({
        success: true,
        data: [],
      });

      const result = await getPendingUsers();

      expect(result).toEqual([]);
    });

    it("should throw error when unauthorized", async () => {
      mockedApi.users.getPending.mockResolvedValue({
        success: false,
        error: "Sem permissão",
        code: "FORBIDDEN",
      });

      await expect(getPendingUsers()).rejects.toThrow("Sem permissão");
    });
  });

  describe("getAllUsers", () => {
    it("should return all users", async () => {
      const allUsers = [
        ...mockUsers,
        {
          id: "3",
          name: "Approved User",
          email: "approved@example.com",
          role: "employee" as const,
          isApproved: true,
          createdAt: "2024-01-01",
        },
      ];

      mockedApi.users.getAll.mockResolvedValue({
        success: true,
        data: allUsers,
      });

      const result = await getAllUsers();

      expect(result).toEqual(allUsers);
    });
  });

  describe("approveUser", () => {
    it("should approve user successfully", async () => {
      const approvedUser = {
        ...mockUsers[0],
        isApproved: true,
      };

      mockedApi.users.approve.mockResolvedValue({
        success: true,
        data: approvedUser,
      });

      const result = await approveUser("1");

      expect(result).toEqual(approvedUser);
      expect(mockedApi.users.approve).toHaveBeenCalledWith("1");
    });

    it("should throw error when user not found", async () => {
      mockedApi.users.approve.mockResolvedValue({
        success: false,
        error: "Usuário não encontrado",
        code: "NOT_FOUND",
      });

      await expect(approveUser("999")).rejects.toThrow("Usuário não encontrado");
    });
  });

  describe("rejectUser", () => {
    it("should reject user successfully", async () => {
      mockedApi.users.reject.mockResolvedValue({
        success: true,
        data: null,
      });

      await expect(rejectUser("1")).resolves.not.toThrow();
      expect(mockedApi.users.reject).toHaveBeenCalledWith("1");
    });

    it("should throw error when user not found", async () => {
      mockedApi.users.reject.mockResolvedValue({
        success: false,
        error: "Usuário não encontrado",
        code: "NOT_FOUND",
      });

      await expect(rejectUser("999")).rejects.toThrow("Usuário não encontrado");
    });
  });
});
