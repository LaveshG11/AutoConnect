import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { login as loginService, signup as signupService } from "../../services/authService";
import { setAuthToken } from "../../services/api";
import type { AuthContextValue, LoginPayload, SignupPayload, User } from "../../types";

const STORAGE_USER = "autoConnectUser";
const STORAGE_TOKEN = "autoConnectToken";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem(STORAGE_USER);
    const savedToken = localStorage.getItem(STORAGE_TOKEN);
    if (savedUser && savedToken) {
      const parsedUser: User = JSON.parse(savedUser);
      setUser(parsedUser);
      setToken(savedToken);
      setAuthToken(savedToken);
    }
  }, []);

  const normalizeUser = (raw: any): User => ({
    id: raw._id || raw.id || "",
    name: raw.name || "",
    phone: raw.number || raw.phone || "",
    email: raw.email,
    role: raw.role?.toString().toLowerCase() === "driver" ? "driver" : "passenger",
    rating: typeof raw.rating === "number" ? raw.rating : 0,
    totalRides: typeof raw.totalRides === "number" ? raw.totalRides : 0,
  });

  const persist = (user: User, token?: string | null) => {
    setUser(user);
    localStorage.setItem(STORAGE_USER, JSON.stringify(user));
    if (token) {
      setToken(token);
      localStorage.setItem(STORAGE_TOKEN, token);
      setAuthToken(token);
    }
  };

  const signIn = async (payload: LoginPayload) => {
    setLoading(true);
    setError(null);
    try {
      const response = await loginService(payload);
      const token = response.data.token ?? null;
      const user = normalizeUser(response.data.user ?? {});
      persist(user, token);
      return user;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Login failed";
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload: SignupPayload) => {
    setLoading(true);
    setError(null);
    try {
      const response = await signupService(payload);
      const user = normalizeUser(response.data.user ?? {});
      persist(user, null);
      return user;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Signup failed";
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setError(null);
    setAuthToken(undefined);
    localStorage.removeItem(STORAGE_USER);
    localStorage.removeItem(STORAGE_TOKEN);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      error,
      signIn,
      register,
      logout,
    }),
    [user, token, loading, error],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
