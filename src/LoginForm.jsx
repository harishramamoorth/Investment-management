// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "./context/AuthContext";
// import { FaEye, FaEyeSlash } from 'react-icons/fa';
// import API from "./axios";
// const LoginForm = () => {
//     const [form, setForm] = useState({ username: "", password: "" });
//     const [error, setError] = useState("");
//     const [loading, setLoading] = useState(false); 
//     const [showPassword, setShowPassword] = useState(false); //sp
//     const navigate = useNavigate();
//     const {login} = useAuth();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async(e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//      try {
//       const res = await API.post("/auth/login", form);
     
//       if (res.data.success) {
      
//         login(res.data.user); // set user context
//         navigate('/'); // redirect
//   }
//    else {
//       setError(res.data.message || "Login failed");
//     }
//     } catch (err) {
//      setError(err.response?.data?.message || "Login failed");
//     } finally {
//       setLoading(false); // ✅ reset loading always
//     }
//   };

//   return (
  
//        <div className="min-h-screen flex items-center justify-center px-4
//     bg-gradient-to-br from-[#00b090] via-[#00a080] to-[#008361]">
//       <div className="w-full max-w-md">
//         <div className="bg-[hsl(var(--card))] shadow-[var(--shadow-elevated)] rounded-2xl p-8">
//           <h2 className="text-2xl font-bold text-center text-[hsl(var(--primary))] mb-6">
//             Login
//           </h2>
//           <form onSubmit={handleSubmit} className="space-y-5">
//             {/* Email */}
//             <div>
//               <label
//                 htmlFor="email"
//                 className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1"
//               >
//                 Username
//               </label>
//               <input
//                 type="text"
//                 id="email"
//                 name="username"
//                 value={form.username}
//                 onChange={handleChange}
//                 required
//                 placeholder="you@example.com"
//                 className="w-full px-4 py-2 rounded-lg border border-[hsl(var(--border))]
//                   bg-[hsl(var(--input))] text-[hsl(var(--foreground))]
//                   focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]
//                   transition-[var(--transition-smooth)]"
//               />
//             </div>

//             {/* Password */}
       
//             <div>
//               <label
//                 htmlFor="password"
//                 className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1"
//               >
//                 Password
//               </label>

//               <div className="relative">
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   id="password"
//                   name="password"
//                   value={form.password}
//                   onChange={handleChange}
//                   required
//                   placeholder="••••••••"
//                   className="w-full px-4 py-2 pr-10 rounded-lg border border-[hsl(var(--border))]
//                     bg-[hsl(var(--input))] text-[hsl(var(--foreground))]
//                     focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]
//                     transition-[var(--transition-smooth)]"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword((prev) => !prev)}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
//                 >
//                   {showPassword ? <FaEyeSlash /> : <FaEye />}
//                 </button>
//               </div>
//             </div>
//                  {error && <p style={{color:'red'}}>{error}</p>}
//             {/* Login Button */}
//             <button
//               disabled={loading}
//               type="submit"
//               className="w-full py-2.5 rounded-lg font-medium
//                 text-[hsl(var(--primary-foreground))]
//                 bg-[hsl(var(--primary))] shadow-[var(--shadow-construction)]
//                 hover:bg-[hsl(var(--primary-dark))]
//                 transition-[var(--transition-bounce)]"
//             >
//              {loading ? "Logging in..." : "LOGIN"}
//             </button>
//           </form>

//           {/* Extra Links */}
//           {/* <div className="mt-5 text-center text-sm text-[hsl(var(--muted-foreground))]">
//             <a
//               href="#"
//               className="text-[hsl(var(--secondary))] hover:underline"
//             >
//               Forgot password?
//             </a>
//           </div> */}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginForm;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { FaEye, FaEyeSlash, FaUser, FaLock } from "react-icons/fa";
import API from "./axios";

const LoginForm = () => {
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
    <div className="min-h-screen flex items-center justify-center px-4 
      bg-gradient-to-br from-[#004e3d] via-[#006f55] to-[#004e3d]">

      <div className="w-full max-w-md animate-fadeIn">

        {/* Logo + Company Name */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold tracking-wide text-white drop-shadow-md">
            MRG ENGINEERING
          </h1>
          <p className="text-white/80 text-sm mt-2 tracking-wide">
            Delivering Global Engineering Solutions
          </p>
        </div>

        <div className="
          backdrop-blur-xl bg-white/10 
          border border-white/20 
          shadow-2xl rounded-3xl p-10
        ">
          {/* Login Title */}
          <h2 className="text-2xl font-semibold text-white text-center mb-6">
            Sign in to continue
          </h2>

          {/* Login Form */}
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
                  className="
                    w-full pl-10 pr-4 py-2.5 rounded-xl
                    bg-white/20 border border-white/30
                    text-white placeholder-white/60
                    focus:ring-2 focus:ring-emerald-300 focus:outline-none
                    transition-all
                  "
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
                  className="
                    w-full pl-10 pr-10 py-2.5 rounded-xl
                    bg-white/20 border border-white/30
                    text-white placeholder-white/60
                    focus:ring-2 focus:ring-emerald-300 focus:outline-none
                    transition-all
                  "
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
              className="
                w-full py-3 rounded-xl text-lg font-semibold
                bg-white text-emerald-700
                hover:bg-emerald-100
                transition-all shadow-md
                active:scale-[0.98]
              "
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </div>

      {/* Fade-in animation */}
      <style>{`
        .animate-fadeIn {
          animation: fadeIn 0.7s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default LoginForm;
