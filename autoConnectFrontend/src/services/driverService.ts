import api from "./api";
import type { ApiResponse } from "../types";

export const getDriverDashboard = (id: string) => {
  return api.get<ApiResponse>(`/driver/dashboard/${id}`);
};
