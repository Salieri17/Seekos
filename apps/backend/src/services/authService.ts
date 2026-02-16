import { User, UserRole } from "@seekos/shared";
import { createUser, createToken, findUserByEmail, revokeToken } from "../storage/memoryStore";
import { generateId } from "../utils/id";

export interface AuthResult {
  user: User;
  token: string;
}

export function register(email: string, password: string, displayName: string, role: UserRole = "user") {
  const existing = findUserByEmail(email);
  if (existing) {
    throw new Error("email_in_use");
  }

  const user: User = {
    id: generateId("user"),
    email,
    displayName,
    role
  };

  createUser({ ...user, password });
  const token = createToken(user.id);
  return { user, token } as AuthResult;
}

export function login(email: string, password: string) {
  const existing = findUserByEmail(email);
  if (!existing || existing.password !== password) {
    throw new Error("invalid_credentials");
  }

  const { password: _, ...user } = existing;
  const token = createToken(user.id);
  return { user, token } as AuthResult;
}

export function logout(token: string) {
  revokeToken(token);
}
