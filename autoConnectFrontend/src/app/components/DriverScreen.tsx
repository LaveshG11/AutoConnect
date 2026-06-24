import { useState } from "react";
import { Car, Users, Star, MapPin, Clock, CheckCircle, XCircle, AlertTriangle, LogOut, UserCircle } from "lucide-react";
import type { User, BookingRequest } from "../App";

const REJECTION_REASONS = [
  "No seats available",
  "Not going to that area",
  "On break",
  "Too far from my route",
  "Already full with current passengers",
];

interface RejectModalProps {
  request: BookingRequest;
  onConfirm: (reason: string) => void;
  onCancel: () => void;
}

function RejectModal({ request, onConfirm, onCancel }: RejectModalProps) {
  const [selected, setSelected] = useState("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-5 flex items-center gap-3" style={{ background: "linear-gradient(135deg, #fef2f2, #fff)" }}>
          <div className="w-10 h-10 rounded-2xl bg-red-100 flex items-center justify-center">
            <XCircle className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <p className="text-sm text-stone-500">Rejecting request from</p>
            <p className="text-base" style={{ fontWeight: 700 }}>{request.passengerName}</p>
          </div>
        </div>

        <div className="px-6 py-5">
          <p className="text-sm text-stone-600 mb-4" style={{ fontWeight: 600 }}>
            Select a reason for rejection:
          </p>

          <div className="space-y-2 mb-5">
            {REJECTION_REASONS.map(reason => (
              <label
                key={reason}
                className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all"
                style={{
                  border: selected === reason ? "2px solid #ef4444" : "1px solid #e7e5e4",
                  background: selected === reason ? "#fef2f2" : "#fff",
                }}
                onClick={() => setSelected(reason)}
              >
                <div
                  className="w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                  style={{ borderColor: selected === reason ? "#ef4444" : "#d4d4d4", background: selected === reason ? "#ef4444" : "transparent" }}
                >
                  {selected === reason && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
                <span className="text-sm" style={{ fontWeight: selected === reason ? 600 : 400, color: selected === reason ? "#b91c1c" : "#374151" }}>
                  {reason}
                </span>
              </label>
            ))}
          </div>

          <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-3 mb-5">
            <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-amber-800">
              Rejecting without selecting a reason will <strong>reduce your rating by 0.1</strong>. Always give a valid reason to maintain your score.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 py-3 rounded-xl text-sm text-stone-600 bg-stone-100 hover:bg-stone-200 transition-colors"
              style={{ fontWeight: 600 }}
            >
              Cancel
            </button>
            <button
              onClick={() => onConfirm(selected)}
              className="flex-1 py-3 rounded-xl text-sm text-white transition-all active:scale-95"
              style={{
                fontWeight: 700,
                background: selected ? "#dc2626" : "#fca5a5",
                cursor: selected ? "pointer" : "not-allowed",
                boxShadow: selected ? "0 4px 12px rgba(220,38,38,0.35)" : "none",
              }}
            >
              Confirm Rejection
            </button>
          </div>
          {!selected && (
            <p className="text-center text-xs text-stone-400 mt-2">Select a reason to enable confirmation</p>
          )}
        </div>
      </div>
    </div>
  );
}

interface Props {
  user: User;
  requests: BookingRequest[];
  availableSeats: number;
  rating: number;
  onAccept: (id: string) => void;
  onReject: (id: string, reason: string) => void;
  onProfile: () => void;
  onLogout: () => void;
}

export function DriverScreen({ user, requests, availableSeats, rating, onAccept, onReject, onProfile, onLogout }: Props) {
  const [rejectingId, setRejectingId] = useState<string | null>(null);

  const pending = requests.filter(r => r.status === "pending");
  const rejectingReq = rejectingId ? requests.find(r => r.id === rejectingId) : null;

  const handleConfirmReject = (reason: string) => {
    if (rejectingId) {
      onReject(rejectingId, reason);
      setRejectingId(null);
    }
  };

  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(rating));

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Rejection modal */}
      {rejectingReq && (
        <RejectModal
          request={rejectingReq}
          onConfirm={handleConfirmReject}
          onCancel={() => setRejectingId(null)}
        />
      )}

      {/* Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #0d9488, #0f766e)" }}>
              <Car className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-stone-500">Driver Dashboard</p>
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
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {/* Seats */}
          <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center">
                <Users className="w-4 h-4 text-teal-600" />
              </div>
              <p className="text-xs text-stone-500" style={{ fontWeight: 600 }}>Seats Free</p>
            </div>
            <p className="text-3xl" style={{ fontWeight: 800, color: "#0d9488" }}>
              {availableSeats}<span className="text-lg text-stone-400 font-normal">/3</span>
            </p>
            <div className="flex gap-1.5 mt-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex-1 h-1.5 rounded-full" style={{ background: i < availableSeats ? "#0d9488" : "#e7e5e4" }} />
              ))}
            </div>
          </div>

          {/* Rating */}
          <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
                <Star className="w-4 h-4 text-amber-500" />
              </div>
              <p className="text-xs text-stone-500" style={{ fontWeight: 600 }}>Your Rating</p>
            </div>
            <p className="text-3xl" style={{ fontWeight: 800, color: "#f59e0b" }}>
              {rating}<span className="text-lg text-stone-400 font-normal">/5</span>
            </p>
            <div className="flex gap-0.5 mt-2">
              {stars.map((filled, i) => (
                <Star key={i} className={`w-3.5 h-3.5 ${filled ? "fill-amber-400 text-amber-400" : "text-stone-200 fill-stone-200"}`} />
              ))}
            </div>
          </div>

          {/* Pending */}
          <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                <Clock className="w-4 h-4 text-blue-500" />
              </div>
              <p className="text-xs text-stone-500" style={{ fontWeight: 600 }}>Pending</p>
            </div>
            <p className="text-3xl" style={{ fontWeight: 800, color: "#3b82f6" }}>
              {pending.length}<span className="text-sm text-stone-400 font-normal ml-1">requests</span>
            </p>
          </div>
        </div>

        {/* Requests */}
        <div>
          <h3 className="text-lg mb-4 px-1" style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>
            Booking Requests
          </h3>

          <div className="space-y-4">
            {requests.map(req => (
              <div
                key={req.id}
                className="bg-white rounded-2xl border shadow-sm overflow-hidden transition-all"
                style={{
                  borderColor: req.status === "accepted" ? "#86efac" : req.status === "rejected" ? "#fca5a5" : "#e7e5e4",
                  opacity: req.status !== "pending" ? 0.75 : 1,
                }}
              >
                {req.status === "accepted" && (
                  <div className="px-5 py-2 flex items-center gap-2" style={{ background: "linear-gradient(135deg, #16a34a, #15803d)" }}>
                    <CheckCircle className="w-4 h-4 text-white" />
                    <span className="text-white text-xs" style={{ fontWeight: 700 }}>Accepted — Seat reserved</span>
                  </div>
                )}
                {req.status === "rejected" && (
                  <div className="px-5 py-2 flex items-center gap-2 bg-red-500">
                    <XCircle className="w-4 h-4 text-white" />
                    <span className="text-white text-xs" style={{ fontWeight: 700 }}>
                      Rejected{req.rejectionReason ? ` — ${req.rejectionReason}` : ""}
                    </span>
                  </div>
                )}

                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-sm" style={{ background: "linear-gradient(135deg, #fef3c7, #fde68a)", fontWeight: 800, color: "#92400e" }}>
                        {req.passengerName.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-base" style={{ fontWeight: 700 }}>{req.passengerName}</p>
                          {req.routeMatch && (
                            <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs" style={{ fontWeight: 600 }}>
                              Route match
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span className="text-xs text-stone-500">{req.passengerRating} rating</span>
                          <span className="text-stone-300 mx-1">·</span>
                          <Clock className="w-3 h-3 text-stone-400" />
                          <span className="text-xs text-stone-500">{req.timeAgo}</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-stone-100 rounded-xl px-2.5 py-1 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-stone-500" />
                      <span className="text-xs text-stone-600" style={{ fontWeight: 600 }}>{req.seatsNeeded} seat{req.seatsNeeded > 1 ? "s" : ""}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-4 bg-stone-50 rounded-xl p-3">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-amber-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-stone-400">Pickup</p>
                        <p className="text-xs" style={{ fontWeight: 600 }}>{req.from}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-teal-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-stone-400">Drop</p>
                        <p className="text-xs" style={{ fontWeight: 600 }}>{req.to}</p>
                      </div>
                    </div>
                  </div>

                  {/* Capacity warning */}
                  {req.seatsNeeded > availableSeats && req.status === "pending" && (
                    <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2.5 mb-4">
                      <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-amber-800">
                        Needs {req.seatsNeeded} seats but only {availableSeats} available.
                      </p>
                    </div>
                  )}

                  {req.status === "pending" && (
                    <div className="flex gap-3">
                      <button
                        disabled={req.seatsNeeded > availableSeats}
                        onClick={() => onAccept(req.id)}
                        className="flex-1 py-3 rounded-xl text-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
                        style={{
                          fontWeight: 700,
                          background: req.seatsNeeded > availableSeats ? "#f1f0ef" : "linear-gradient(135deg, #0d9488, #0f766e)",
                          color: req.seatsNeeded > availableSeats ? "#a8a29e" : "#fff",
                          cursor: req.seatsNeeded > availableSeats ? "not-allowed" : "pointer",
                          boxShadow: req.seatsNeeded > availableSeats ? "none" : "0 4px 12px rgba(13,148,136,0.35)",
                        }}
                      >
                        <CheckCircle className="w-4 h-4" />
                        Accept
                      </button>
                      <button
                        onClick={() => setRejectingId(req.id)}
                        className="flex-1 py-3 rounded-xl text-sm flex items-center justify-center gap-2 text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 active:scale-95 transition-all"
                        style={{ fontWeight: 700 }}
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {requests.length === 0 && (
              <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center text-stone-400">
                <Clock className="w-8 h-8 mx-auto mb-3 opacity-50" />
                <p className="text-sm">No booking requests yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
