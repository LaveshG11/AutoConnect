import { useState } from "react";
import { ArrowLeft, Star, MapPin, LogOut, CheckCircle, XCircle, Phone } from "lucide-react";
import type { User, RideHistoryItem } from "../App";

interface Props {
  user: User;
  rideHistory: RideHistoryItem[];
  rating: number;
  onBack: () => void;
  onRate: (id: string, rating: number) => void;
  onLogout: () => void;
}

function StarRater({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(n => (
        <button
          key={n}
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(n)}
          className="transition-transform hover:scale-110"
        >
          <Star
            className={`w-5 h-5 transition-colors ${(hovered || value) >= n ? "fill-amber-400 text-amber-400" : "text-stone-200 fill-stone-200"}`}
          />
        </button>
      ))}
    </div>
  );
}

function maskPhone(phone: string) {
  if (phone.length < 4) return "••••••••••";
  return phone.slice(0, 2) + "••••••" + phone.slice(-2);
}

export function ProfileScreen({ user, rideHistory, rating, onBack, onRate, onLogout }: Props) {
  const isDriver = user.role === "driver";
  const accentColor = isDriver ? "#0d9488" : "#f59e0b";
  const gradientBg = isDriver
    ? "linear-gradient(135deg, #0d9488, #0f766e)"
    : "linear-gradient(135deg, #f59e0b, #d97706)";

  const completedRides = rideHistory.filter(r => r.status === "completed");
  const totalSpend = rideHistory.filter(r => r.role === "passenger" && r.status === "completed").reduce((s, r) => s + r.fare, 0);

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-stone-600 hover:text-stone-900 transition-colors"
            style={{ fontWeight: 600 }}
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <p className="text-sm text-stone-700" style={{ fontWeight: 700 }}>My Profile</p>
          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 text-sm text-stone-500 hover:text-red-500 transition-colors"
            style={{ fontWeight: 600 }}
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Profile card */}
        <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
          <div className="h-24" style={{ background: `${gradientBg}`, opacity: 0.15, position: "absolute", width: "100%" }} />
          <div className="relative px-6 pt-6 pb-5">
            {/* Avatar */}
            <div className="flex items-start gap-4 mb-5">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shadow-md flex-shrink-0"
                style={{ background: gradientBg, fontFamily: "var(--font-display)", fontWeight: 800, color: "#fff" }}
              >
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xl truncate" style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>{user.name}</p>
                <div
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs mt-1"
                  style={{ background: isDriver ? "#f0fdfa" : "#fffbeb", color: accentColor, fontWeight: 700, border: `1px solid ${isDriver ? "#99f6e4" : "#fde68a"}` }}
                >
                  {isDriver ? "Driver" : "Passenger"}
                </div>
              </div>
            </div>

            {/* Info rows */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-stone-50 rounded-xl px-4 py-3">
                <Phone className="w-4 h-4 text-stone-400 flex-shrink-0" />
                <div>
                  <p className="text-xs text-stone-400">Phone (private)</p>
                  <p className="text-sm" style={{ fontWeight: 600 }}>{maskPhone(user.phone)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-stone-50 rounded-xl px-4 py-3">
                <Star className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <div className="flex items-center justify-between w-full">
                  <div>
                    <p className="text-xs text-stone-400">Your Rating</p>
                    <p className="text-sm" style={{ fontWeight: 700, color: accentColor }}>{rating} / 5.0</p>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map(n => (
                      <Star key={n} className={`w-4 h-4 ${n <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "fill-stone-200 text-stone-200"}`} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="bg-stone-50 rounded-xl px-3 py-3 text-center">
                <p className="text-xl" style={{ fontWeight: 800, color: accentColor }}>{completedRides.length}</p>
                <p className="text-xs text-stone-500 mt-0.5">Rides</p>
              </div>
              <div className="bg-stone-50 rounded-xl px-3 py-3 text-center">
                <p className="text-xl" style={{ fontWeight: 800, color: accentColor }}>{rating}</p>
                <p className="text-xs text-stone-500 mt-0.5">Rating</p>
              </div>
              <div className="bg-stone-50 rounded-xl px-3 py-3 text-center">
                <p className="text-xl" style={{ fontWeight: 800, color: accentColor }}>₹{totalSpend}</p>
                <p className="text-xs text-stone-500 mt-0.5">Spent</p>
              </div>
            </div>
          </div>
        </div>

        {/* Ride history */}
        <div>
          <h3 className="text-lg mb-4 px-1" style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>Ride History</h3>

          {rideHistory.length === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center text-stone-400">
              <MapPin className="w-8 h-8 mx-auto mb-3 opacity-40" />
              <p className="text-sm">No rides yet. Book your first one!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {rideHistory.map(ride => (
                <div key={ride.id} className="bg-white rounded-2xl border border-stone-200 shadow-sm p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm" style={{ fontWeight: 700 }}>{ride.otherPartyName}</p>
                        {ride.status === "completed"
                          ? <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                          : <XCircle className="w-3.5 h-3.5 text-red-400" />
                        }
                        <span className={`text-xs px-2 py-0.5 rounded-full ${ride.status === "completed" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`} style={{ fontWeight: 600 }}>
                          {ride.status === "completed" ? "Completed" : "Rejected"}
                        </span>
                      </div>
                      <p className="text-xs text-stone-400">{ride.date}</p>
                    </div>
                    {ride.status === "completed" && (
                      <div className="bg-amber-50 border border-amber-100 rounded-xl px-2.5 py-1">
                        <span className="text-sm text-amber-800" style={{ fontWeight: 700 }}>₹{ride.fare}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-stone-600 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                    <span>{ride.from} → {ride.to}</span>
                  </div>

                  {ride.status === "rejected" && ride.rejectionReason && (
                    <div className="flex items-center gap-2 bg-red-50 border border-red-100 rounded-xl px-3 py-2 mb-3">
                      <XCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
                      <p className="text-xs text-red-600">{ride.rejectionReason}</p>
                    </div>
                  )}

                  {ride.status === "completed" && (
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-stone-400">Rate this ride:</p>
                      {ride.myRating > 0
                        ? (
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map(n => (
                              <Star key={n} className={`w-4 h-4 ${n <= ride.myRating ? "fill-amber-400 text-amber-400" : "fill-stone-200 text-stone-200"}`} />
                            ))}
                          </div>
                        )
                        : <StarRater value={0} onChange={v => onRate(ride.id, v)} />
                      }
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
