import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  acceptBookingRequest,
  getAvailableAutos,
  getBookingRequests,
  getRideHistory,
  rateRide as rateRideService,
  rejectBookingRequest,
  requestBooking,
} from "../../services/bookingService";
import type { BookingContextValue, BookingRequest, AutoListing, RideHistoryItem, User } from "../../types";
import { useAuth } from "./AuthContext";

const initialAutos: AutoListing[] = [
  { id: "a1", driverName: "Rajesh Kumar", driverRating: 4.8, from: "MG Road", to: "Indiranagar", availableSeats: 2, totalSeats: 3, fare: 40, eta: "5 min", bookingStatus: "none" },
  { id: "a2", driverName: "Priya Sharma", driverRating: 4.9, from: "Koramangala", to: "HSR Layout", availableSeats: 1, totalSeats: 3, fare: 35, eta: "8 min", bookingStatus: "none" },
  { id: "a3", driverName: "Amit Patel", driverRating: 4.7, from: "Whitefield", to: "Electronic City", availableSeats: 3, totalSeats: 3, fare: 50, eta: "3 min", bookingStatus: "none" },
  { id: "a4", driverName: "Meena Devi", driverRating: 4.6, from: "Jayanagar", to: "BTM Layout", availableSeats: 0, totalSeats: 3, fare: 30, eta: "2 min", bookingStatus: "none" },
];

const initialRequests: BookingRequest[] = [
  { id: "r1", passengerName: "Sunita", passengerRating: 4.7, from: "Koramangala 5th Block", to: "Indiranagar", seatsNeeded: 1, timeAgo: "2 min ago", status: "pending", routeMatch: true },
  { id: "r2", passengerName: "Vikram", passengerRating: 4.5, from: "HSR Layout", to: "Electronic City", seatsNeeded: 2, timeAgo: "5 min ago", status: "pending", routeMatch: false },
  { id: "r3", passengerName: "Ananya", passengerRating: 4.9, from: "MG Road", to: "Indiranagar", seatsNeeded: 1, timeAgo: "7 min ago", status: "pending", routeMatch: true },
];

const initialRideHistory: RideHistoryItem[] = [
  { id: "h1", date: "Today, 9:15 AM", from: "Koramangala", to: "Indiranagar", fare: 40, otherPartyName: "Rajesh Kumar", myRating: 5, role: "passenger", status: "completed" },
  { id: "h2", date: "Yesterday, 6:30 PM", from: "MG Road", to: "Jayanagar", fare: 55, otherPartyName: "Meena Devi", myRating: 4, role: "passenger", status: "completed" },
  { id: "h3", date: "Mon, 8:00 AM", from: "BTM Layout", to: "Whitefield", fare: 80, otherPartyName: "Priya Sharma", myRating: 5, role: "passenger", status: "completed" },
  { id: "h4", date: "Sun, 5:45 PM", from: "Electronic City", to: "HSR Layout", fare: 45, otherPartyName: "Amit Patel", myRating: 3, role: "passenger", status: "rejected", rejectionReason: "Not going to that area" },
];

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [autos, setAutos] = useState<AutoListing[]>(initialAutos);
  const [requests, setRequests] = useState<BookingRequest[]>(initialRequests);
  const [rideHistory, setRideHistory] = useState<RideHistoryItem[]>(initialRideHistory);
  const [driverSeats, setDriverSeats] = useState(2);
  const [driverRating, setDriverRating] = useState(4.8);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isPageNotFoundError = (err: unknown) => {
    return err instanceof Error && err.message === "Page Not Found";
  };

  const fallbackData = (role: User["role"]) => {
    if (role === "driver") {
      setRequests(initialRequests);
      setDriverSeats(2);
      setDriverRating(4.8);
      setRideHistory(initialRideHistory);
    } else {
      setAutos(initialAutos);
      setRideHistory(initialRideHistory);
    }
  };

  const fetchBookingData = async (userId?: string) => {
    if (!user || !userId) return;
    setLoading(true);
    setError(null);

    try {
      if (user.role === "passenger") {
        const [autosResponse, historyResponse] = await Promise.all([
          getAvailableAutos(),
          getRideHistory(userId),
        ]);

        if (autosResponse.data.data) {
          setAutos(autosResponse.data.data);
        }
        if (historyResponse.data.data) {
          setRideHistory(historyResponse.data.data);
        }
      } else {
        const [requestsResponse, historyResponse] = await Promise.all([
          getBookingRequests(),
          getRideHistory(userId),
        ]);

        if (requestsResponse.data.data) {
          setRequests(requestsResponse.data.data);
        }
        if (historyResponse.data.data) {
          setRideHistory(historyResponse.data.data);
        }
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load booking data";
      if (!isPageNotFoundError(err)) {
        setError(message);
      }
      fallbackData(user.role);
    } finally {
      setLoading(false);
    }
  };

  const bookRide = async (autoId: string) => {
    setLoading(true);
    setError(null);
    try {
      await requestBooking(autoId);
      setAutos(prev => prev.map(a => (a.id === autoId ? { ...a, bookingStatus: "pending" } : a)));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Ride request failed";
      if (!isPageNotFoundError(err)) {
        setError(message);
      }
      setAutos(prev => prev.map(a => (a.id === autoId ? { ...a, bookingStatus: "pending" } : a)));
    } finally {
      setLoading(false);
    }
  };

  const acceptRequest = async (requestId: string) => {
    setLoading(true);
    setError(null);
    try {
      await acceptBookingRequest(requestId);
      const request = requests.find(r => r.id === requestId);
      setRequests(prev => prev.map(r => (r.id === requestId ? { ...r, status: "accepted" } : r)));
      if (request) {
        setDriverSeats(prev => Math.max(0, prev - request.seatsNeeded));
        setRideHistory(prev => [
          {
            id: `h${Date.now()}`,
            date: "Just now",
            from: request.from,
            to: request.to,
            fare: Math.floor(Math.random() * 30) + 30,
            otherPartyName: request.passengerName,
            myRating: 0,
            role: "driver",
            status: "completed",
          },
          ...prev,
        ]);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Accept request failed";
      if (!isPageNotFoundError(err)) {
        setError(message);
      }
      const request = requests.find(r => r.id === requestId);
      if (request) {
        setRequests(prev => prev.map(r => (r.id === requestId ? { ...r, status: "accepted" } : r)));
        setDriverSeats(prev => Math.max(0, prev - request.seatsNeeded));
      }
    } finally {
      setLoading(false);
    }
  };

  const rejectRequest = async (requestId: string, reason: string) => {
    setLoading(true);
    setError(null);
    try {
      await rejectBookingRequest(requestId, reason);
      setRequests(prev => prev.map(r => (r.id === requestId ? { ...r, status: "rejected", rejectionReason: reason } : r)));
      if (!reason) {
        setDriverRating(prev => Math.max(1, parseFloat((prev - 0.1).toFixed(1))));
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Reject request failed";
      if (!isPageNotFoundError(err)) {
        setError(message);
      }
      setRequests(prev => prev.map(r => (r.id === requestId ? { ...r, status: "rejected", rejectionReason: reason } : r)));
      if (!reason) {
        setDriverRating(prev => Math.max(1, parseFloat((prev - 0.1).toFixed(1))));
      }
    } finally {
      setLoading(false);
    }
  };

  const rateRide = async (historyId: string, rating: number) => {
    setLoading(true);
    setError(null);
    try {
      await rateRideService(historyId, rating);
      setRideHistory(prev => prev.map(h => (h.id === historyId ? { ...h, myRating: rating } : h)));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Rating failed";
      if (!isPageNotFoundError(err)) {
        setError(message);
      }
      setRideHistory(prev => prev.map(h => (h.id === historyId ? { ...h, myRating: rating } : h)));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchBookingData(user.id);
    }
  }, [user]);

  const value = useMemo(
    () => ({
      autos,
      requests,
      rideHistory,
      loading,
      error,
      fetchBookingData,
      bookRide,
      acceptRequest,
      rejectRequest,
      rateRide,
    }),
    [autos, requests, rideHistory, loading, error],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used within BookingProvider");
  }
  return context;
};
