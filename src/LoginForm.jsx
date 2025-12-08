
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { FaEye, FaEyeSlash, FaUser, FaLock } from "react-icons/fa";
import API from "./axios";


export default function LoginForm() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await API.post("/auth/login", form);

      if (res.data.success) {
        login(res.data.user);
        navigate("/");
      } else {
        setError(res.data.message || "Login failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 overflow-hidden bg-[#00392e]">
      {/* LEFT SIDE - COMPANY INFO */}
      <div className="hidden lg:flex flex-col justify-center px-16 text-white animate-slideLeft bg-gradient-to-br from-[#004e3d] via-[#006f55] to-[#004e3d] relative">
        <div className="absolute inset-0 opacity-10 bg-[url('/Login.png')] bg-cover" />

        <div className="relative z-10 space-y-6">
          <h1 className="text-5xl font-extrabold tracking-wide drop-shadow-lg">
            MRG ENGINEERING
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-white/90">
            We provide safe, secured and transparent investment solutions.
            Your investment grows through our diversified engineering
            projects, giving you stable long‑term returns.
          </p>

          <div className="mt-8 space-y-4">
            <h2 className="text-2xl font-bold">How Returns Are Calculated?</h2>
            <ul className="space-y-3 text-white/90 text-base leading-relaxed">
                  <li>• Your profit share is calculated based on your total investment contributions.</li>
                  <li>• <strong>Normalized Investment</strong> = (Your Investment ÷ Total Investment) × 100</li>
                  <li>• <strong>Normalized Days</strong> = (Your Days Invested ÷ Total Days in Financial Year) × 100</li>
                  <li>• <strong>Profit Share</strong> = Normalized Investment × Normalized Days</li>
                  <li>• <strong>Normalized Profit Share</strong> = (Your Profit Share ÷ Total Profit Share) × 100</li>
                  <li>• <strong>Final Returns</strong> = Company Profit × Normalized Profit Share</li>
                  <li>• 100% transparency with detailed yearly investment reports.</li>
                </ul>

          </div>
        </div>
      </div>

      {/* RIGHT SIDE – LOGIN FORM */}
      <div className="flex items-center justify-center px-6 lg:px-16 py-10 animate-slideRight">
        <div className="w-full max-w-md">
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-10">
            <h2 className="text-3xl font-semibold text-white text-center mb-8 drop-shadow-md">
              Welcome Back
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username */}
              <div>
                <label className="text-white text-sm font-medium">Username</label>
                <div className="relative mt-1">
                  <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-white/70" />
                  <input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    required
                    placeholder="Enter username"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:ring-2 focus:ring-emerald-300 focus:outline-none transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="text-white text-sm font-medium">Password</label>
                <div className="relative mt-1">
                  <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/70" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:ring-2 focus:ring-emerald-300 focus:outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && <p className="text-red-300 text-sm text-center">{error}</p>}

              {/* Login Button */}
              <button
                disabled={loading}
                className="w-full py-3 rounded-xl text-lg font-semibold bg-white text-emerald-700 hover:bg-emerald-100 transition-all shadow-md active:scale-[0.98]"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        .animate-slideLeft {
          animation: slideLeft 0.8s ease-out forwards;
        }
        @keyframes slideLeft {
          from { opacity: 0; transform: translateX(-40px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .animate-slideRight {
          animation: slideRight 0.8s ease-out forwards;
        }
        @keyframes slideRight {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
