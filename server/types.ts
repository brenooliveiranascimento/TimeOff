export type UserRole = "employee" | "manager" | "admin";

export type VacationStatus = "pendente" | "aprovada" | "reprovada";

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  isApproved: boolean;
  createdAt: string;
};

export type VacationRequest = {
  id: string;
  userId: string;
  startDate: string;
  endDate: string;
  observation: string;
  status: VacationStatus;
  reviewerId: string | null;
  reviewerObservation: string | null;
  createdAt: string;
  updatedAt: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  user: Omit<User, "password">;
  token: string;
};

export type CreateVacationRequest = {
  startDate: string;
  endDate: string;
  observation?: string;
};

export type ReviewVacationRequest = {
  status: "aprovada" | "reprovada";
  observation?: string;
};

export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
};
