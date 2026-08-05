import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Car, ArrowRight, User, Phone, Shield } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import type { UserRole } from "../../types";

export function SignupScreen() {
  const [role, setRole] = useState<UserRole>("passenger");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const e: { name?: string; phone?: string; email?: string } = {};
    if (!name.trim()) e.name = "Name is required";
    if (!phone.trim()) e.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(phone.replace(/\s/g, ""))) e.phone = "Enter a valid 10-digit number";
    if (!email.trim()) e.email = "Email is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setFormError(null);

    try {
      await register({
        name: name.trim(),
        number: phone.trim(),
        role,
        email: email.trim(),
      });
      navigate("/login");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Signup failed";
      setFormError(message);
    }
  };

  const accentColor = role === "passenger" ? "#f59e0b" : "#0d9488";
  const accentShadow = role === "passenger" ? "rgba(245,158,11,0.4)" : "rgba(13,148,136,0.4)";
  const gradientBg = role === "passenger"
    ? "linear-gradient(135deg, #f59e0b, #d97706)"
    : "linear-gradient(135deg, #0d9488, #0f766e)";

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "linear-gradient(135deg, #fffbeb 0%, #f0fdfa 100%)" }}>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div
            className="inline-flex items-center justify-center w-20 h-20 rounded-3xl mb-4 shadow-xl"
            style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}
          >
            <Car className="w-10 h-10 text-white" strokeWidth={2.5} />
          </div>
          <h1 className="text-4xl tracking-tight mb-1" style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}>
            autoConnect
          </h1>
          <p className="text-stone-500 text-sm">Share rides · Save time · Connect</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-stone-100 p-8">
          {/* Role toggle */}
          <div className="flex gap-1 p-1 bg-stone-100 rounded-2xl mb-7">
            {(["passenger", "driver"] as UserRole[]).map(r => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className="flex-1 py-3 rounded-xl text-sm transition-all duration-200 capitalize"
                style={{
                  fontWeight: 700,
                  background: role === r ? (r === "passenger" ? "linear-gradient(135deg, #f59e0b, #d97706)" : "linear-gradient(135deg, #0d9488, #0f766e)") : "transparent",
                  color: role === r ? "#fff" : "#78716c",
                  boxShadow: role === r ? `0 4px 12px ${r === "passenger" ? "rgba(245,158,11,0.35)" : "rgba(13,148,136,0.35)"}` : "none",
                }}
              >
                {r === "passenger" ? "Passenger" : "Driver"}
              </button>
            ))}
          </div>

          {/* Name field */}
          <div className="mb-5">
            <label className="block text-sm text-stone-700 mb-2" style={{ fontWeight: 600 }}>Your Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={e => { setName(e.target.value); setErrors(p => ({ ...p, name: undefined })); }}
                onKeyDown={e => e.key === "Enter" && handleSubmit()}
                className="w-full pl-11 pr-4 py-3.5 bg-stone-50 rounded-xl text-sm transition-all"
                style={{ border: errors.name ? "2px solid #ef4444" : "2px solid #e7e5e4", outline: "none" }}
                onFocus={e => { e.currentTarget.style.border = `2px solid ${accentColor}`; e.currentTarget.style.background = "#fff"; }}
                onBlur={e => { e.currentTarget.style.border = errors.name ? "2px solid #ef4444" : "2px solid #e7e5e4"; e.currentTarget.style.background = "#f9fafb"; }}
              />
            </div>
            {errors.name && <p className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
          </div>

          {/* Phone field */}
          <div className="mb-5">
            <label className="block text-sm text-stone-700 mb-2" style={{ fontWeight: 600 }}>Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="tel"
                placeholder="10-digit mobile number"
                value={phone}
                onChange={e => { setPhone(e.target.value); setErrors(p => ({ ...p, phone: undefined })); }}
                onKeyDown={e => e.key === "Enter" && handleSubmit()}
                className="w-full pl-11 pr-4 py-3.5 bg-stone-50 rounded-xl text-sm transition-all"
                style={{ border: errors.phone ? "2px solid #ef4444" : "2px solid #e7e5e4", outline: "none" }}
                onFocus={e => { e.currentTarget.style.border = `2px solid ${accentColor}`; e.currentTarget.style.background = "#fff"; }}
                onBlur={e => { e.currentTarget.style.border = errors.phone ? "2px solid #ef4444" : "2px solid #e7e5e4"; e.currentTarget.style.background = "#f9fafb"; }}
              />
            </div>
            {errors.phone && <p className="mt-1.5 text-xs text-red-500">{errors.phone}</p>}
          </div>

          <div className="mb-5">
            <label className="block text-sm text-stone-700 mb-2" style={{ fontWeight: 600 }}>Email</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={e => { setEmail(e.target.value); setErrors(p => ({ ...p, email: undefined })); }}
                onKeyDown={e => e.key === "Enter" && handleSubmit()}
                className="w-full pl-11 pr-4 py-3.5 bg-stone-50 rounded-xl text-sm transition-all"
                style={{ border: errors.email ? "2px solid #ef4444" : "2px solid #e7e5e4", outline: "none" }}
                onFocus={e => { e.currentTarget.style.border = `2px solid ${accentColor}`; e.currentTarget.style.background = "#fff"; }}
                onBlur={e => { e.currentTarget.style.border = errors.email ? "2px solid #ef4444" : "2px solid #e7e5e4"; e.currentTarget.style.background = "#f9fafb"; }}
              />
            </div>
            {errors.email && <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
          </div>

          {/* Privacy note */}
          <div className="flex items-center gap-2 mb-7 bg-amber-50 rounded-xl px-3 py-2.5">
            <Shield className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <p className="text-xs text-amber-800">Only your name is shared with others. Email and phone stays private.</p>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="w-full py-4 rounded-2xl text-white text-base flex items-center justify-center gap-2 transition-all active:scale-95"
            style={{ fontWeight: 700, background: gradientBg, boxShadow: `0 8px 24px ${accentShadow}` }}
          >
            Continue as {role === "passenger" ? "Passenger" : "Driver"}
            <ArrowRight className="w-5 h-5" />
          </button>

          <div className="mt-5 text-center text-sm text-stone-500">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Log in
            </button>
          </div>
        </div>

        <p className="text-center mt-5 text-xs text-stone-400">
          By continuing, you agree to share your name with other users
        </p>
      </div>
    </div>
  );
}
