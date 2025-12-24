import { storage } from "./storage";
import { User, VacationRequest } from "./types";

const KEYS = {
  USERS: "db:users",
  VACATIONS: "db:vacations",
  CURRENT_USER: "db:current_user",
  ACCESS_TOKEN: "db:access_token",
};

function getUsers(): User[] {
  const data = storage.getString(KEYS.USERS);
  return data ? JSON.parse(data) : [];
}

function setUsers(users: User[]): void {
  storage.set(KEYS.USERS, JSON.stringify(users));
}

function getVacations(): VacationRequest[] {
  const data = storage.getString(KEYS.VACATIONS);
  return data ? JSON.parse(data) : [];
}

function setVacations(vacations: VacationRequest[]): void {
  storage.set(KEYS.VACATIONS, JSON.stringify(vacations));
}

function getCurrentUser(): User | null {
  const data = storage.getString(KEYS.CURRENT_USER);
  return data ? JSON.parse(data) : null;
}

function setCurrentUser(user: User | null): void {
  if (user) {
    storage.set(KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    storage.delete(KEYS.CURRENT_USER);
  }
}

function getAccessToken(): string | null {
  return storage.getString(KEYS.ACCESS_TOKEN) ?? null;
}

function setAccessToken(token: string | null): void {
  if (token) {
    storage.set(KEYS.ACCESS_TOKEN, token);
  } else {
    storage.delete(KEYS.ACCESS_TOKEN);
  }
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

export const database = {
  users: {
    getAll: getUsers,
    getById: (id: string) => getUsers().find((u) => u.id === id),
    getByEmail: (email: string) => getUsers().find((u) => u.email === email),
    create: (user: Omit<User, "id" | "createdAt">) => {
      const users = getUsers();
      const newUser: User = {
        ...user,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      users.push(newUser);
      setUsers(users);
      return newUser;
    },
    update: (id: string, data: Partial<User>) => {
      const users = getUsers();
      const index = users.findIndex((u) => u.id === id);
      if (index === -1) return null;
      users[index] = { ...users[index], ...data };
      setUsers(users);
      return users[index];
    },
    delete: (id: string) => {
      const users = getUsers();
      const filtered = users.filter((u) => u.id !== id);
      setUsers(filtered);
    },
  },
  vacations: {
    getAll: getVacations,
    getById: (id: string) => getVacations().find((v) => v.id === id),
    getByUserId: (userId: string) =>
      getVacations().filter((v) => v.userId === userId),
    getByStatus: (status: string) =>
      getVacations().filter((v) => v.status === status),
    create: (
      vacation: Omit<VacationRequest, "id" | "createdAt" | "updatedAt">
    ) => {
      const vacations = getVacations();
      const now = new Date().toISOString();
      const newVacation: VacationRequest = {
        ...vacation,
        id: generateId(),
        createdAt: now,
        updatedAt: now,
      };
      vacations.push(newVacation);
      setVacations(vacations);
      return newVacation;
    },
    update: (id: string, data: Partial<VacationRequest>) => {
      const vacations = getVacations();
      const index = vacations.findIndex((v) => v.id === id);
      if (index === -1) return null;
      vacations[index] = {
        ...vacations[index],
        ...data,
        updatedAt: new Date().toISOString(),
      };
      setVacations(vacations);
      return vacations[index];
    },
  },
  session: {
    getUser: getCurrentUser,
    setUser: setCurrentUser,
    getToken: getAccessToken,
    setToken: setAccessToken,
    clear: () => {
      setCurrentUser(null);
      setAccessToken(null);
    },
  },
  clear: () => {
    storage.delete(KEYS.USERS);
    storage.delete(KEYS.VACATIONS);
    storage.delete(KEYS.CURRENT_USER);
    storage.delete(KEYS.ACCESS_TOKEN);
  },
};
