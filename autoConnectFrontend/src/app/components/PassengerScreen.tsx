import { useState } from "react";
import { MapPin, Users, Star, Clock, Search, CheckCircle, XCircle, LogOut, UserCircle, Navigation, AlertCircle } from "lucide-react";
import type { User, AutoListing } from "../App";

interface Props {
  user: User;
  autos: AutoListing[];
  onBook: (autoId: string) => void;
  onProfile: () => void;
  onLogout: () => void;
}

export function PassengerScreen({ user, autos, onBook, onProfile, onLogout }: Props) {
  const [destination, setDestination] = useState("");
  const [searched, setSearched] = useState(false);

  const filteredAutos = searched && destination.trim()
    ? autos.filter(a => a.to.toLowerCase().includes(destination.toLowerCase()) || a.from.toLowerCase().includes(destination.toLowerCase()))
    : autos;

  const handleSearch = () => {
    if (destination.trim()) setSearched(true);
  };

  const cardBorder = (a: AutoListing) => {
    if (a.bookingStatus === "accepted") return "border-green-300 ring-2 ring-green-400";
    if (a.bookingStatus === "pending") return "border-teal-300 ring-2 ring-teal-400";
    if (a.bookingStatus === "rejected") return "border-red-200";
    if (a.availableSeats === 0) return "border-stone-200 opacity-60";
    return "border-stone-200";
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}>
              <Navigation className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-stone-500">Welcome back,</p>
              <p className="text-sm" style={{ fontWeight: 700 }}>{user.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onProfile}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-stone-600 hover:bg-stone-100 transition-colors"
              style={{ fontWeight: 600 }}
            >
              <UserCircle className="w-5 h-5" />
              <span className="hidden sm:inline">Profile</span>
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-stone-500 hover:bg-stone-100 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Search */}
        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6">
          <h2 className="text-xl mb-4" style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>
            Where are you headed?
          </h2>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                placeholder="Enter destination (e.g. Indiranagar)"
                value={destination}
                onChange={e => { setDestination(e.target.value); if (!e.target.value) setSearched(false); }}
                onKeyDown={e => e.key === "Enter" && handleSearch()}
                className="w-full pl-11 pr-4 py-3.5 bg-stone-50 rounded-xl text-sm"
                style={{ border: "1px solid #e7e5e4", outline: "none" }}
                onFocus={e => { e.currentTarget.style.border = "2px solid #f59e0b"; e.currentTarget.style.background = "#fff"; }}
                onBlur={e => { e.currentTarget.style.border = "1px solid #e7e5e4"; e.currentTarget.style.background = "#f9fafb"; }}
              />
            </div>
            <button
              onClick={handleSearch}
              className="px-6 py-3.5 rounded-xl text-white text-sm flex items-center gap-2 active:scale-95 transition-all"
              style={{ fontWeight: 700, background: "linear-gradient(135deg, #f59e0b, #d97706)", boxShadow: "0 4px 12px rgba(245,158,11,0.35)" }}
            >
              <Search className="w-4 h-4" />
              Search
            </button>
          </div>
          {searched && filteredAutos.length === 0 && (
            <div className="mt-4 flex items-center gap-2 text-stone-500 text-sm">
              <AlertCircle className="w-4 h-4" />
              No autos found for "{destination}". Try a different area.
            </div>
          )}
        </div>

        {/* Listings */}
        <div>
          <h3 className="text-lg mb-4 px-1" style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>
            {searched ? `Autos going to "${destination}"` : "Available Autos Nearby"}
            <span className="ml-2 text-sm text-stone-400" style={{ fontWeight: 500 }}>
              ({filteredAutos.filter(a => a.availableSeats > 0).length} available)
            </span>
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredAutos.map(auto => (
              <div key={auto.id} className={`bg-white rounded-2xl border shadow-sm overflow-hidden transition-all ${cardBorder(auto)}`}>
                {auto.bookingStatus === "accepted" && (
                  <div className="px-4 py-2 flex items-center gap-2" style={{ background: "linear-gradient(135deg, #16a34a, #15803d)" }}>
                    <CheckCircle className="w-4 h-4 text-white" />
                    <span className="text-white text-xs" style={{ fontWeight: 700 }}>Ride Confirmed</span>
                  </div>
                )}
                {auto.bookingStatus === "pending" && (
                  <div className="px-4 py-2 flex items-center gap-2 bg-teal-600">
                    <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    <span className="text-white text-xs" style={{ fontWeight: 700 }}>Request Sent</span>
                  </div>
                )}

                <div className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-base" style={{ fontWeight: 700 }}>{auto.driverName}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="text-xs text-stone-600" style={{ fontWeight: 600 }}>{auto.driverRating}</span>
                      </div>
                    </div>
                    <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-1.5">
                      <span className="text-sm text-amber-800" style={{ fontWeight: 700 }}>₹{auto.fare}</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-xs text-stone-600">
                      <MapPin className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                      <span>{auto.from} → {auto.to}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-stone-600">
                      <Clock className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                      <span>{auto.eta} away</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <Users className={`w-3.5 h-3.5 flex-shrink-0 ${auto.availableSeats === 0 ? "text-red-500" : "text-stone-500"}`} />
                      <span className={auto.availableSeats === 0 ? "text-red-500" : "text-stone-600"} style={{ fontWeight: auto.availableSeats === 0 ? 600 : 400 }}>
                        {auto.availableSeats}/{auto.totalSeats} seats free
                      </span>
                      <div className="ml-auto flex gap-1">
                        {Array.from({ length: auto.totalSeats }).map((_, i) => (
                          <div key={i} className="w-2 h-2 rounded-full" style={{ background: i < auto.availableSeats ? "#0d9488" : "#e7e5e4" }} />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action */}
                  {auto.bookingStatus === "none" && (
                    <button
                      disabled={auto.availableSeats === 0}
                      onClick={() => onBook(auto.id)}
                      className="w-full py-3 rounded-xl text-sm active:scale-95 transition-all"
                      style={{
                        fontWeight: 700,
                        background: auto.availableSeats === 0 ? "#f1f0ef" : "linear-gradient(135deg, #f59e0b, #d97706)",
                        color: auto.availableSeats === 0 ? "#a8a29e" : "#fff",
                        cursor: auto.availableSeats === 0 ? "not-allowed" : "pointer",
                        boxShadow: auto.availableSeats === 0 ? "none" : "0 4px 12px rgba(245,158,11,0.3)",
                      }}
                    >
                      {auto.availableSeats === 0 ? "Fully Booked" : "Book Ride"}
                    </button>
                  )}
                  {auto.bookingStatus === "pending" && (
                    <div className="flex items-center gap-1.5 bg-teal-50 border border-teal-200 rounded-xl px-3 py-2.5 justify-center">
                      <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                      <p className="text-xs text-teal-800" style={{ fontWeight: 600 }}>Waiting for driver response…</p>
                    </div>
                  )}
                  {auto.bookingStatus === "accepted" && (
                    <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-3 py-2.5 justify-center">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <p className="text-xs text-green-800" style={{ fontWeight: 600 }}>Driver is on the way!</p>
                    </div>
                  )}
                  {auto.bookingStatus === "rejected" && (
                    <div className="bg-red-50 border border-red-200 rounded-xl px-3 py-2.5">
                      <div className="flex items-center gap-2">
                        <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                        <p className="text-xs text-red-700" style={{ fontWeight: 600 }}>Booking rejected</p>
                      </div>
                      {auto.rejectionReason && <p className="text-xs text-red-500 mt-1 pl-6">{auto.rejectionReason}</p>}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
