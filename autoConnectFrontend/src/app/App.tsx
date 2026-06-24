import { useState } from "react";
import { LoginScreen } from "./components/LoginScreen";
import { PassengerScreen } from "./components/PassengerScreen";
import { DriverScreen } from "./components/DriverScreen";
import { ProfileScreen } from "./components/ProfileScreen";

export type UserRole = "passenger" | "driver";
export type Screen = "login" | "passenger" | "driver" | "profile";

export interface User {
  name: string;
  phone: string;
  role: UserRole;
  rating: number;
  totalRides: number;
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
  status: "completed" | "rejected";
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
  status: "pending" | "accepted" | "rejected";
  rejectionReason?: string;
  routeMatch: boolean;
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
  bookingStatus: "none" | "pending" | "accepted" | "rejected";
  rejectionReason?: string;
}

const INITIAL_AUTOS: AutoListing[] = [
  // { id: "a1", driverName: "Rajesh Kumar", driverRating: 4.8, from: "MG Road", to: "Indiranagar", availableSeats: 2, totalSeats: 3, fare: 40, eta: "5 min", bookingStatus: "none" },
  // { id: "a2", driverName: "Priya Sharma", driverRating: 4.9, from: "Koramangala", to: "HSR Layout", availableSeats: 1, totalSeats: 3, fare: 35, eta: "8 min", bookingStatus: "none" },
  // { id: "a3", driverName: "Amit Patel", driverRating: 4.7, from: "Whitefield", to: "Electronic City", availableSeats: 3, totalSeats: 3, fare: 50, eta: "3 min", bookingStatus: "none" },
  // { id: "a4", driverName: "Meena Devi", driverRating: 4.6, from: "Jayanagar", to: "BTM Layout", availableSeats: 0, totalSeats: 3, fare: 30, eta: "2 min", bookingStatus: "none" },
];

const INITIAL_REQUESTS: BookingRequest[] = [
  // { id: "r1", passengerName: "Sunita", passengerRating: 4.7, from: "Koramangala 5th Block", to: "Indiranagar", seatsNeeded: 1, timeAgo: "2 min ago", status: "pending", routeMatch: true },
  // { id: "r2", passengerName: "Vikram", passengerRating: 4.5, from: "HSR Layout", to: "Electronic City", seatsNeeded: 2, timeAgo: "5 min ago", status: "pending", routeMatch: false },
  // { id: "r3", passengerName: "Ananya", passengerRating: 4.9, from: "MG Road", to: "Indiranagar", seatsNeeded: 1, timeAgo: "7 min ago", status: "pending", routeMatch: true },
];

const INITIAL_RIDE_HISTORY: RideHistoryItem[] = [
  // { id: "h1", date: "Today, 9:15 AM", from: "Koramangala", to: "Indiranagar", fare: 40, otherPartyName: "Rajesh Kumar", myRating: 5, role: "passenger", status: "completed" },
  // { id: "h2", date: "Yesterday, 6:30 PM", from: "MG Road", to: "Jayanagar", fare: 55, otherPartyName: "Meena Devi", myRating: 4, role: "passenger", status: "completed" },
  // { id: "h3", date: "Mon, 8:00 AM", from: "BTM Layout", to: "Whitefield", fare: 80, otherPartyName: "Priya Sharma", myRating: 5, role: "passenger", status: "completed" },
  // { id: "h4", date: "Sun, 5:45 PM", from: "Electronic City", to: "HSR Layout", fare: 45, otherPartyName: "Amit Patel", myRating: 3, role: "passenger", status: "rejected", rejectionReason: "Not going to that area" },
];

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [user, setUser] = useState<User | null>(null);
  const [autos, setAutos] = useState<AutoListing[]>(INITIAL_AUTOS);
  const [requests, setRequests] = useState<BookingRequest[]>(INITIAL_REQUESTS);
  const [rideHistory, setRideHistory] = useState<RideHistoryItem[]>(INITIAL_RIDE_HISTORY);
  const [driverSeats, setDriverSeats] = useState(2);
  const [driverRating, setDriverRating] = useState(4.8);

  const handleLogin = (name: string, phone: string, role: UserRole) => {
    setUser({ name, phone, role, rating: role === "driver" ? 5 : 4.7, totalRides: 47 });
    setScreen(role);
  };

  const handleBookRide = (autoId: string) => {
    setAutos(prev => prev.map(a => a.id === autoId ? { ...a, bookingStatus: "pending" } : a));
    setTimeout(() => {
      const accept = Math.random() > 0.3;
      setAutos(prev => prev.map(a => {
        if (a.id !== autoId) return a;
        if (accept) {
          const newHistory: RideHistoryItem = {
            id: `h${Date.now()}`,
            date: "Just now",
            from: a.from,
            to: a.to,
            fare: a.fare,
            otherPartyName: a.driverName,
            myRating: 0,
            role: "passenger",
            status: "completed",
          };
          setRideHistory(prev => [newHistory, ...prev]);
          return { ...a, bookingStatus: "accepted", availableSeats: a.availableSeats - 1 };
        } else {
          return { ...a, bookingStatus: "rejected", rejectionReason: "Driver is on a different route" };
        }
      }));
    }, 3000);
  };

  const handleAcceptRequest = (requestId: string) => {
    const req = requests.find(r => r.id === requestId);
    if (!req) return;
    setRequests(prev => prev.map(r => r.id === requestId ? { ...r, status: "accepted" } : r));
    setDriverSeats(prev => Math.max(0, prev - req.seatsNeeded));
    const newHistory: RideHistoryItem = {
      id: `h${Date.now()}`,
      date: "Just now",
      from: req.from,
      to: req.to,
      fare: Math.floor(Math.random() * 30) + 30,
      otherPartyName: req.passengerName,
      myRating: 0,
      role: "driver",
      status: "completed",
    };
    setRideHistory(prev => [newHistory, ...prev]);
  };

  const handleRejectRequest = (requestId: string, reason: string) => {
    setRequests(prev => prev.map(r => r.id === requestId ? { ...r, status: "rejected", rejectionReason: reason } : r));
    if (!reason) {
      setDriverRating(prev => Math.max(1, parseFloat((prev - 0.1).toFixed(1))));
    }
  };

  const handleRateRide = (historyId: string, rating: number) => {
    setRideHistory(prev => prev.map(h => h.id === historyId ? { ...h, myRating: rating } : h));
  };

  const handleLogout = () => {
    setUser(null);
    setScreen("login");
    setAutos(INITIAL_AUTOS);
    setRequests(INITIAL_REQUESTS);
  };

  return (
    <div className="min-h-screen bg-background">
      {screen === "login" && <LoginScreen onLogin={handleLogin} />}
      {screen === "passenger" && user && (
        <PassengerScreen
          user={user}
          autos={autos}
          onBook={handleBookRide}
          onProfile={() => setScreen("profile")}
          onLogout={handleLogout}
        />
      )}
      {screen === "driver" && user && (
        <DriverScreen
          user={user}
          requests={requests}
          availableSeats={driverSeats}
          rating={driverRating}
          onAccept={handleAcceptRequest}
          onReject={handleRejectRequest}
          onProfile={() => setScreen("profile")}
          onLogout={handleLogout}
        />
      )}
      {screen === "profile" && user && (
        <ProfileScreen
          user={user}
          rideHistory={rideHistory}
          rating={user.role === "driver" ? driverRating : user.rating}
          onBack={() => setScreen(user.role)}
          onRate={handleRateRide}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}
