// src/utils/auth.ts

export type UserRole = "Admin" | "User";

export type AuthUser = {
  name: string;
  email: string;
  role: UserRole;
};

const AUTH_KEY = "virtual_assistant_user";

export const setAuthUser = (user: AuthUser) => {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
};

export const getAuthUser = (): AuthUser | null => {
  const user = localStorage.getItem(AUTH_KEY);

  if (!user) return null;

  try {
    return JSON.parse(user) as AuthUser;
  } catch {
    return null;
  }
};

export const logoutUser = () => {
  localStorage.removeItem(AUTH_KEY);
};