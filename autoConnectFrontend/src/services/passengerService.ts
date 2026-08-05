import api from "./api";
import type { ApiResponse } from "../types";

export const getPassengerDashboard = (id: string) => {
  return api.get<ApiResponse>(`/passenger/dashboard/${id}`);
};
