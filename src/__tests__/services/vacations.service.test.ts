import {
  createVacation,
  getMyVacations,
  getVacationById,
  getPendingVacations,
  reviewVacation,
} from "@/services/vacations.service";
import { api } from "@/server";

// Mock the server API
jest.mock("@/server", () => ({
  api: {
    vacations: {
      create: jest.fn(),
      getMyRequests: jest.fn(),
      getById: jest.fn(),
      getPending: jest.fn(),
      review: jest.fn(),
    },
  },
}));

const mockedApi = api as jest.Mocked<typeof api>;

describe("Vacations Service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockVacation = {
    id: "1",
    userId: "user-1",
    startDate: "2024-06-01",
    endDate: "2024-06-15",
    observation: "Férias de verão",
    status: "pendente" as const,
    reviewerId: null,
    reviewerObservation: null,
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  };

  const mockUser = {
    id: "user-1",
    name: "Employee",
    email: "employee@example.com",
    role: "employee" as const,
    isApproved: true,
    createdAt: "2024-01-01",
  };

  describe("createVacation", () => {
    it("should create vacation request successfully", async () => {
      mockedApi.vacations.create.mockResolvedValue({
        success: true,
        data: mockVacation,
      });

      const result = await createVacation({
        startDate: "2024-06-01",
        endDate: "2024-06-15",
        observation: "Férias de verão",
      });

      expect(result).toEqual(mockVacation);
      expect(mockedApi.vacations.create).toHaveBeenCalledWith({
        startDate: "2024-06-01",
        endDate: "2024-06-15",
        observation: "Férias de verão",
      });
    });

    it("should throw error when dates are invalid", async () => {
      mockedApi.vacations.create.mockResolvedValue({
        success: false,
        error: "Data de início deve ser anterior à data de término",
        code: "VALIDATION_ERROR",
      });

      await expect(
        createVacation({
          startDate: "2024-06-15",
          endDate: "2024-06-01",
        })
      ).rejects.toThrow("Data de início deve ser anterior à data de término");
    });

    it("should create vacation without observation", async () => {
      const vacationWithoutObs = { ...mockVacation, observation: "" };
      mockedApi.vacations.create.mockResolvedValue({
        success: true,
        data: vacationWithoutObs,
      });

      const result = await createVacation({
        startDate: "2024-06-01",
        endDate: "2024-06-15",
      });

      expect(result.observation).toBe("");
    });
  });

  describe("getMyVacations", () => {
    it("should return user vacations", async () => {
      const vacations = [mockVacation, { ...mockVacation, id: "2" }];
      mockedApi.vacations.getMyRequests.mockResolvedValue({
        success: true,
        data: vacations,
      });

      const result = await getMyVacations();

      expect(result).toHaveLength(2);
      expect(result).toEqual(vacations);
    });

    it("should return empty array when no vacations", async () => {
      mockedApi.vacations.getMyRequests.mockResolvedValue({
        success: true,
        data: [],
      });

      const result = await getMyVacations();

      expect(result).toEqual([]);
    });
  });

  describe("getVacationById", () => {
    it("should return vacation with user details", async () => {
      const vacationWithUser = { ...mockVacation, user: mockUser };
      mockedApi.vacations.getById.mockResolvedValue({
        success: true,
        data: vacationWithUser,
      });

      const result = await getVacationById("1");

      expect(result).toEqual(vacationWithUser);
      expect(result.user).toEqual(mockUser);
    });

    it("should throw error when vacation not found", async () => {
      mockedApi.vacations.getById.mockResolvedValue({
        success: false,
        error: "Solicitação não encontrada",
        code: "NOT_FOUND",
      });

      await expect(getVacationById("999")).rejects.toThrow(
        "Solicitação não encontrada"
      );
    });
  });

  describe("getPendingVacations", () => {
    it("should return pending vacations with user details", async () => {
      const pendingVacations = [
        { ...mockVacation, user: mockUser },
        { ...mockVacation, id: "2", user: { ...mockUser, id: "user-2" } },
      ];

      mockedApi.vacations.getPending.mockResolvedValue({
        success: true,
        data: pendingVacations,
      });

      const result = await getPendingVacations();

      expect(result).toHaveLength(2);
      expect(result[0].user).toBeDefined();
    });

    it("should throw error when unauthorized", async () => {
      mockedApi.vacations.getPending.mockResolvedValue({
        success: false,
        error: "Sem permissão",
        code: "FORBIDDEN",
      });

      await expect(getPendingVacations()).rejects.toThrow("Sem permissão");
    });
  });

  describe("reviewVacation", () => {
    it("should approve vacation successfully", async () => {
      const approvedVacation = {
        ...mockVacation,
        status: "aprovada" as const,
        reviewerId: "manager-1",
      };

      mockedApi.vacations.review.mockResolvedValue({
        success: true,
        data: approvedVacation,
      });

      const result = await reviewVacation("1", { status: "aprovada" });

      expect(result.status).toBe("aprovada");
      expect(mockedApi.vacations.review).toHaveBeenCalledWith("1", {
        status: "aprovada",
      });
    });

    it("should reject vacation with observation", async () => {
      const rejectedVacation = {
        ...mockVacation,
        status: "reprovada" as const,
        reviewerId: "manager-1",
        reviewerObservation: "Período indisponível",
      };

      mockedApi.vacations.review.mockResolvedValue({
        success: true,
        data: rejectedVacation,
      });

      const result = await reviewVacation("1", {
        status: "reprovada",
        observation: "Período indisponível",
      });

      expect(result.status).toBe("reprovada");
      expect(result.reviewerObservation).toBe("Período indisponível");
    });

    it("should throw error when already reviewed", async () => {
      mockedApi.vacations.review.mockResolvedValue({
        success: false,
        error: "Solicitação já foi analisada",
        code: "VALIDATION_ERROR",
      });

      await expect(
        reviewVacation("1", { status: "aprovada" })
      ).rejects.toThrow("Solicitação já foi analisada");
    });
  });
});
