import api from "./api";
import type { ApiResponse, ProfileUpdatePayload, User } from "../types";

export const fetchUserProfile = (id: string) => {
  return api.get<ApiResponse<User>>(`/profile/${id}`);
};

export const updateUserProfile = (id: string, data: ProfileUpdatePayload) => {
  return api.put<ApiResponse<User>>(`/profile/${id}`, data);
};
