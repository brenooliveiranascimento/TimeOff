import { User } from "./types";

const EXPIRATION_DAYS = 7;

export type JWTPayload = {
  sub: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
};

export function generateToken(user: User): string {
  const now = Math.floor(Date.now() / 1000);
  const exp = now + EXPIRATION_DAYS * 24 * 60 * 60;

  const payload: JWTPayload = {
    sub: user.id,
    email: user.email,
    role: user.role,
    iat: now,
    exp,
  };

  return btoa(JSON.stringify(payload));
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    const payload = decodeToken(token);
    if (!payload) return null;
    if (isTokenExpired(payload)) return null;
    return payload;
  } catch {
    return null;
  }
}

export function decodeToken(token: string): JWTPayload | null {
  try {
    return JSON.parse(atob(token)) as JWTPayload;
  } catch {
    return null;
  }
}

export function isTokenExpired(payload: JWTPayload): boolean {
  return payload.exp < Math.floor(Date.now() / 1000);
}
