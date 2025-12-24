import { renderHook, waitFor } from "@testing-library/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";

import { usePendingVacationsQuery } from "@/queries/vacations/use-pending-vacations-query";
import * as vacationsService from "@/services/vacations.service";

// Mock the vacations service
jest.mock("@/services/vacations.service");

const mockedVacationsService = vacationsService as jest.Mocked<typeof vacationsService>;

// Create a wrapper with QueryClientProvider
const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  return ({ children }: { children: React.ReactNode }) =>
    React.createElement(QueryClientProvider, { client: queryClient }, children);
};

describe("usePendingVacationsQuery", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockVacations = [
    {
      id: "1",
      userId: "user-1",
      startDate: "2024-06-01",
      endDate: "2024-06-15",
      observation: "Férias",
      status: "pendente" as const,
      reviewerId: null,
      reviewerObservation: null,
      createdAt: "2024-01-01",
      updatedAt: "2024-01-01",
      user: {
        id: "user-1",
        name: "Employee 1",
        email: "emp1@example.com",
        role: "employee" as const,
        isApproved: true,
        createdAt: "2024-01-01",
      },
    },
  ];

  it("should fetch pending vacations", async () => {
    mockedVacationsService.getPendingVacations.mockResolvedValue(mockVacations);

    const { result } = renderHook(() => usePendingVacationsQuery(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual(mockVacations);
    expect(mockedVacationsService.getPendingVacations).toHaveBeenCalled();
  });

  it("should handle error", async () => {
    mockedVacationsService.getPendingVacations.mockRejectedValue(
      new Error("Sem permissão")
    );

    const { result } = renderHook(() => usePendingVacationsQuery(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error?.message).toBe("Sem permissão");
  });

  it("should be in loading state initially", () => {
    mockedVacationsService.getPendingVacations.mockImplementation(
      () => new Promise(() => {})
    );

    const { result } = renderHook(() => usePendingVacationsQuery(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);
  });

  it("should return empty array when no pending vacations", async () => {
    mockedVacationsService.getPendingVacations.mockResolvedValue([]);

    const { result } = renderHook(() => usePendingVacationsQuery(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.data).toEqual([]);
  });
});
