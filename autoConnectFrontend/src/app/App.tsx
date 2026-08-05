import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { LoginScreen } from "./components/LoginScreen";
import { SignupScreen } from "./components/SignupScreen";
import { PassengerScreen } from "./components/PassengerScreen";
import { DriverScreen } from "./components/DriverScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { PublicRoute } from "./routes/PublicRoute";
import { useAuth } from "./context/AuthContext";
import { useBooking } from "./context/BookingContext";

export default function App() {
  const { user, logout } = useAuth();
  const { autos, requests, rideHistory, bookRide, acceptRequest, rejectRequest, rateRide, loading, error } = useBooking();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleProfile = () => {
    navigate("/profile");
  };

  const profileRating = user?.rating ?? 4.7;
  const rolePath = user ? `/${user.role}` : "/login";

  return (
    <div className="min-h-screen bg-background relative">
      {loading && (
        <div className="absolute inset-x-0 top-0 z-20 bg-yellow-50 border-b border-yellow-200 text-yellow-800 text-center py-2">
          Loading updates…
        </div>
      )}
      {error && (
        <div className="absolute inset-x-0 top-12 z-20 bg-red-50 border-b border-red-200 text-red-800 text-center py-2">
          {error}
        </div>
      )}
      <Routes>
        <Route path="/" element={<Navigate to={user ? `/${user.role}` : "/login"} replace />} />
        <Route path="/login" element={<PublicRoute><LoginScreen /></PublicRoute>} />
        <Route path="/signup" element={<PublicRoute><SignupScreen /></PublicRoute>} />
        <Route element={<ProtectedRoute />}>
          <Route
            path="/passenger"
            element={user?.role === "passenger" ? (
              <PassengerScreen
                user={user}
                autos={autos}
                onBook={bookRide}
                onProfile={handleProfile}
                onLogout={handleLogout}
              />
            ) : (
              <Navigate to={rolePath} replace />
            )}
          />
          <Route
            path="/driver"
            element={user?.role === "driver" ? (
              <DriverScreen
                user={user}
                requests={requests}
                availableSeats={2}
                rating={profileRating}
                onAccept={acceptRequest}
                onReject={rejectRequest}
                onProfile={handleProfile}
                onLogout={handleLogout}
              />
            ) : (
              <Navigate to={rolePath} replace />
            )}
          />
          <Route
            path="/profile"
            element={user ? (
              <ProfileScreen
                user={user}
                rideHistory={rideHistory}
                rating={profileRating}
                onBack={() => navigate(`/${user.role}`)}
                onRate={rateRide}
                onLogout={handleLogout}
              />
            ) : (
              <Navigate to="/login" replace />
            )}
          />
        </Route>
        <Route path="*" element={<Navigate to={rolePath} replace />} />
      </Routes>
    </div>
  );
}
