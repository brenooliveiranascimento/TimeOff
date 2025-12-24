import type {
  CreateVacationRequest,
  ReviewVacationRequest,
  User,
  VacationRequest,
} from "@/server";
import { api } from "@/server";

export type VacationWithUser = VacationRequest & {
  user: Omit<User, "password">;
};

export async function createVacation(
  request: CreateVacationRequest
): Promise<VacationRequest> {
  const result = await api.vacations.create(request);

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}

export async function getMyVacations(): Promise<VacationRequest[]> {
  const result = await api.vacations.getMyRequests();

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}

export async function getVacationById(id: string): Promise<VacationWithUser> {
  const result = await api.vacations.getById(id);

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}

export async function getPendingVacations(): Promise<VacationWithUser[]> {
  const result = await api.vacations.getPending();

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}

export async function getAllVacations(): Promise<VacationWithUser[]> {
  const result = await api.vacations.getAll();

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}

export async function reviewVacation(
  id: string,
  request: ReviewVacationRequest
): Promise<VacationRequest> {
  const result = await api.vacations.review(id, request);

  if (!result.success) {
    throw new Error(result.error);
  }

  return result.data;
}
