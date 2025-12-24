import { database } from "./database";
import { generateToken, verifyToken } from "./jwt";
import {
  CreateVacationRequest,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  ReviewVacationRequest,
  User,
  UserRole,
  VacationRequest,
} from "./types";

type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string; code: ApiErrorCode };

type ApiErrorCode =
  | "INVALID_CREDENTIALS"
  | "USER_NOT_APPROVED"
  | "UNAUTHORIZED"
  | "TOKEN_EXPIRED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "VALIDATION_ERROR"
  | "EMAIL_ALREADY_EXISTS";

function authenticate():
  | { success: true; user: User }
  | { success: false; error: string; code: ApiErrorCode } {
  const token = database.session.getToken();

  if (!token) {
    return {
      success: false,
      error: "Token não fornecido",
      code: "UNAUTHORIZED",
    };
  }

  const payload = verifyToken(token);

  if (!payload) {
    database.session.clear();
    return {
      success: false,
      error: "Token inválido ou expirado",
      code: "TOKEN_EXPIRED",
    };
  }

  const user = database.users.getById(payload.sub);

  if (!user) {
    database.session.clear();
    return {
      success: false,
      error: "Usuário não encontrado",
      code: "UNAUTHORIZED",
    };
  }

  if (!user.isApproved) {
    database.session.clear();
    return {
      success: false,
      error: "Usuário não aprovado",
      code: "USER_NOT_APPROVED",
    };
  }

  return { success: true, user };
}

function authorize(user: User, allowedRoles: UserRole[]): boolean {
  return allowedRoles.includes(user.role);
}

function omitPassword(user: User): Omit<User, "password"> {
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

export const api = {
  auth: {
    login: async (
      request: LoginRequest
    ): Promise<ApiResponse<LoginResponse>> => {
      const user = database.users.getByEmail(request.email);

      if (!user || user.password !== request.password) {
        return {
          success: false,
          error: "Credenciais inválidas",
          code: "INVALID_CREDENTIALS",
        };
      }

      if (!user.isApproved) {
        return {
          success: false,
          error: "Usuário aguardando aprovação",
          code: "USER_NOT_APPROVED",
        };
      }

      const token = generateToken(user);

      database.session.setUser(user);
      database.session.setToken(token);

      return {
        success: true,
        data: {
          user: omitPassword(user),
          token,
        },
      };
    },

    logout: async (): Promise<ApiResponse<null>> => {
      database.session.clear();
      return { success: true, data: null };
    },

    me: async (): Promise<ApiResponse<Omit<User, "password">>> => {
      const auth = authenticate();

      if (!auth.success) {
        return auth;
      }

      return { success: true, data: omitPassword(auth.user) };
    },

    refreshToken: async (): Promise<ApiResponse<{ token: string }>> => {
      const auth = authenticate();

      if (!auth.success) {
        return auth;
      }

      const token = generateToken(auth.user);
      database.session.setToken(token);

      return { success: true, data: { token } };
    },

    register: async (
      request: RegisterRequest
    ): Promise<ApiResponse<Omit<User, "password">>> => {
      if (!request.name || !request.email || !request.password) {
        return {
          success: false,
          error: "Nome, e-mail e senha são obrigatórios",
          code: "VALIDATION_ERROR",
        };
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(request.email)) {
        return {
          success: false,
          error: "E-mail inválido",
          code: "VALIDATION_ERROR",
        };
      }

      if (request.password.length < 6) {
        return {
          success: false,
          error: "Senha deve ter pelo menos 6 caracteres",
          code: "VALIDATION_ERROR",
        };
      }

      const existingUser = database.users.getByEmail(request.email);
      if (existingUser) {
        return {
          success: false,
          error: "E-mail já cadastrado",
          code: "EMAIL_ALREADY_EXISTS",
        };
      }

      const newUser = database.users.create({
        name: request.name.trim(),
        email: request.email.trim().toLowerCase(),
        password: request.password,
        role: "employee",
        isApproved: false,
      });

      return { success: true, data: omitPassword(newUser) };
    },
  },

  users: {
    getPending: async (): Promise<ApiResponse<Omit<User, "password">[]>> => {
      const auth = authenticate();

      if (!auth.success) {
        return auth;
      }

      if (!authorize(auth.user, ["manager", "admin"])) {
        return { success: false, error: "Sem permissão", code: "FORBIDDEN" };
      }

      const users = database.users.getAll().filter((u) => !u.isApproved);
      return {
        success: true,
        data: users.map(omitPassword),
      };
    },

    getAll: async (): Promise<ApiResponse<Omit<User, "password">[]>> => {
      const auth = authenticate();

      if (!auth.success) {
        return auth;
      }

      if (!authorize(auth.user, ["manager", "admin"])) {
        return { success: false, error: "Sem permissão", code: "FORBIDDEN" };
      }

      const users = database.users.getAll();
      return {
        success: true,
        data: users.map(omitPassword),
      };
    },

    approve: async (
      userId: string
    ): Promise<ApiResponse<Omit<User, "password">>> => {
      const auth = authenticate();

      if (!auth.success) {
        return auth;
      }

      if (!authorize(auth.user, ["manager", "admin"])) {
        return { success: false, error: "Sem permissão", code: "FORBIDDEN" };
      }

      const user = database.users.update(userId, { isApproved: true });

      if (!user) {
        return {
          success: false,
          error: "Usuário não encontrado",
          code: "NOT_FOUND",
        };
      }

      return { success: true, data: omitPassword(user) };
    },

    reject: async (userId: string): Promise<ApiResponse<null>> => {
      const auth = authenticate();

      if (!auth.success) {
        return auth;
      }

      if (!authorize(auth.user, ["manager", "admin"])) {
        return { success: false, error: "Sem permissão", code: "FORBIDDEN" };
      }

      const user = database.users.getById(userId);

      if (!user) {
        return {
          success: false,
          error: "Usuário não encontrado",
          code: "NOT_FOUND",
        };
      }

      database.users.delete(userId);
      return { success: true, data: null };
    },
  },

  vacations: {
    create: async (
      request: CreateVacationRequest
    ): Promise<ApiResponse<VacationRequest>> => {
      const auth = authenticate();

      if (!auth.success) {
        return auth;
      }

      if (!request.startDate || !request.endDate) {
        return {
          success: false,
          error: "Datas são obrigatórias",
          code: "VALIDATION_ERROR",
        };
      }

      if (new Date(request.startDate) >= new Date(request.endDate)) {
        return {
          success: false,
          error: "Data de início deve ser anterior à data de término",
          code: "VALIDATION_ERROR",
        };
      }

      const vacation = database.vacations.create({
        userId: auth.user.id,
        startDate: request.startDate,
        endDate: request.endDate,
        observation: request.observation || "",
        status: "pendente",
        reviewerId: null,
        reviewerObservation: null,
      });

      return { success: true, data: vacation };
    },

    getMyRequests: async (): Promise<ApiResponse<VacationRequest[]>> => {
      const auth = authenticate();

      if (!auth.success) {
        return auth;
      }

      const vacations = database.vacations.getByUserId(auth.user.id);
      return { success: true, data: vacations };
    },

    getById: async (
      id: string
    ): Promise<
      ApiResponse<VacationRequest & { user: Omit<User, "password"> }>
    > => {
      const auth = authenticate();

      if (!auth.success) {
        return auth;
      }

      const vacation = database.vacations.getById(id);

      if (!vacation) {
        return {
          success: false,
          error: "Solicitação não encontrada",
          code: "NOT_FOUND",
        };
      }

      const isOwner = vacation.userId === auth.user.id;
      const canView = isOwner || authorize(auth.user, ["manager", "admin"]);

      if (!canView) {
        return { success: false, error: "Sem permissão", code: "FORBIDDEN" };
      }

      const user = database.users.getById(vacation.userId);

      return {
        success: true,
        data: {
          ...vacation,
          user: user
            ? omitPassword(user)
            : {
                id: "",
                name: "Usuário removido",
                email: "",
                role: "employee" as const,
                isApproved: false,
                createdAt: "",
              },
        },
      };
    },

    getPending: async (): Promise<
      ApiResponse<(VacationRequest & { user: Omit<User, "password"> })[]>
    > => {
      const auth = authenticate();

      if (!auth.success) {
        return auth;
      }

      if (!authorize(auth.user, ["manager", "admin"])) {
        return { success: false, error: "Sem permissão", code: "FORBIDDEN" };
      }

      const vacations = database.vacations.getByStatus("pendente");
      const vacationsWithUser = vacations.map((vacation) => {
        const user = database.users.getById(vacation.userId);
        return {
          ...vacation,
          user: user
            ? omitPassword(user)
            : {
                id: "",
                name: "Usuário removido",
                email: "",
                role: "employee" as const,
                isApproved: false,
                createdAt: "",
              },
        };
      });

      return { success: true, data: vacationsWithUser };
    },

    getAll: async (): Promise<
      ApiResponse<(VacationRequest & { user: Omit<User, "password"> })[]>
    > => {
      const auth = authenticate();

      if (!auth.success) {
        return auth;
      }

      if (!authorize(auth.user, ["manager", "admin"])) {
        return { success: false, error: "Sem permissão", code: "FORBIDDEN" };
      }

      const vacations = database.vacations.getAll();
      const vacationsWithUser = vacations.map((vacation) => {
        const user = database.users.getById(vacation.userId);
        return {
          ...vacation,
          user: user
            ? omitPassword(user)
            : {
                id: "",
                name: "Usuário removido",
                email: "",
                role: "employee" as const,
                isApproved: false,
                createdAt: "",
              },
        };
      });

      return { success: true, data: vacationsWithUser };
    },

    review: async (
      id: string,
      request: ReviewVacationRequest
    ): Promise<ApiResponse<VacationRequest>> => {
      const auth = authenticate();

      if (!auth.success) {
        return auth;
      }

      if (!authorize(auth.user, ["manager", "admin"])) {
        return { success: false, error: "Sem permissão", code: "FORBIDDEN" };
      }

      const vacation = database.vacations.getById(id);

      if (!vacation) {
        return {
          success: false,
          error: "Solicitação não encontrada",
          code: "NOT_FOUND",
        };
      }

      if (vacation.status !== "pendente") {
        return {
          success: false,
          error: "Solicitação já foi analisada",
          code: "VALIDATION_ERROR",
        };
      }

      const updated = database.vacations.update(id, {
        status: request.status,
        reviewerId: auth.user.id,
        reviewerObservation: request.observation || null,
      });

      if (!updated) {
        return {
          success: false,
          error: "Erro ao atualizar",
          code: "NOT_FOUND",
        };
      }

      return { success: true, data: updated };
    },
  },
};
