export type UserRole = "passenger" | "driver";
export type BookingStatus = "none" | "pending" | "accepted" | "rejected";
export type RideStatus = "completed" | "rejected";

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: UserRole;
  rating: number;
  totalRides: number;
}

export interface Location {
  label: string;
  city?: string;
  address?: string;
}

export interface AutoListing {
  id: string;
  driverName: string;
  driverRating: number;
  from: string;
  to: string;
  availableSeats: number;
  totalSeats: number;
  fare: number;
  eta: string;
  bookingStatus: BookingStatus;
  rejectionReason?: string;
}

export interface BookingRequest {
  id: string;
  passengerName: string;
  passengerRating: number;
  from: string;
  to: string;
  seatsNeeded: number;
  timeAgo: string;
  status: BookingStatus;
  rejectionReason?: string;
  routeMatch: boolean;
}

export interface RideHistoryItem {
  id: string;
  date: string;
  from: string;
  to: string;
  fare: number;
  otherPartyName: string;
  myRating: number;
  role: UserRole;
  status: RideStatus;
  rejectionReason?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  token?: string;
  user?: T;
  passenger?: T;
  driver?: T;
  data?: T;
}

export interface LoginPayload {
  number: string;
}

export interface SignupPayload {
  name: string;
  number: string;
  role: UserRole;
  email: string;
}

export interface ProfileUpdatePayload {
  name: string;
  email: string;
}

export interface BookingContextValue {
  autos: AutoListing[];
  requests: BookingRequest[];
  rideHistory: RideHistoryItem[];
  loading: boolean;
  error: string | null;
  fetchBookingData: (userId?: string) => Promise<void>;
  bookRide: (autoId: string) => Promise<void>;
  acceptRequest: (requestId: string) => Promise<void>;
  rejectRequest: (requestId: string, reason: string) => Promise<void>;
  rateRide: (historyId: string, rating: number) => void;
}

export interface AuthContextValue {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  signIn: (payload: LoginPayload) => Promise<User>;
  register: (payload: SignupPayload) => Promise<User>;
  logout: () => void;
}
