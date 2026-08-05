import api from "./api";
import type { ApiResponse, LoginPayload, SignupPayload } from "../types";

export const login = (payload: LoginPayload) => {
  return api.post<ApiResponse>("/auth/login", payload);
};

export const signup = (payload: SignupPayload) => {
  return api.post<ApiResponse>("/auth/signup", payload);
};
