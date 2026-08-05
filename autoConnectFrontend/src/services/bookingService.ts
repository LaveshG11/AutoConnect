import api from "./api";
import type { ApiResponse, AutoListing, BookingRequest, RideHistoryItem } from "../types";

export const getAvailableAutos = () => {
  return api.get<ApiResponse<AutoListing[]>>("/bookings/autos");
};

export const getBookingRequests = () => {
  return api.get<ApiResponse<BookingRequest[]>>("/bookings/requests");
};

export const requestBooking = (autoId: string) => {
  return api.post<ApiResponse>("/bookings/request", { autoId });
};

export const acceptBookingRequest = (requestId: string) => {
  return api.post<ApiResponse>(`/bookings/requests/${requestId}/accept`);
};

export const rejectBookingRequest = (requestId: string, reason: string) => {
  return api.post<ApiResponse>(`/bookings/requests/${requestId}/reject`, { reason });
};

export const getRideHistory = (userId: string) => {
  return api.get<ApiResponse<RideHistoryItem[]>>(`/bookings/history/${userId}`);
};

export const rateRide = (historyId: string, rating: number) => {
  return api.post<ApiResponse>(`/bookings/history/${historyId}/rate`, { rating });
};
