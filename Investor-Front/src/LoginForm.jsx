// // src/LoginForm.jsx
// import React, { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useAuth } from "./context/AuthContext";
// import { FaEye, FaEyeSlash, FaUser, FaLock, FaArrowLeft, FaInfoCircle, FaEnvelope, FaCopyright, FaArrowRight } from "react-icons/fa";
// import API from "./axios";

// export default function LoginForm() {
//   const [form, setForm] = useState({ username: "", password: "" });
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [rememberMe, setRememberMe] = useState(false);
//   const [success, setSuccess] = useState("");

//   const navigate = useNavigate();
//   const { login } = useAuth();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     setSuccess("");

//     try {
//       const res = await API.post("/auth/login", form);

//       if (res.data.success) {
//         // Save to localStorage if remember me is checked
//         if (rememberMe) {
//           localStorage.setItem('mrg_username', form.username);
//           localStorage.setItem('mrg_rememberMe', 'true');
//         } else {
//           localStorage.removeItem('mrg_username');
//           localStorage.removeItem('mrg_rememberMe');
//         }

//         login(res.data.user);
        
//         // Show success message
//         setSuccess('Login successful! Redirecting...');
        
//         // Redirect after a short delay
//         setTimeout(() => {
//           navigate("/");
//         }, 1500);
//       } else {
//         setError(res.data.message || "Login failed");
        
//         // Shake animation for wrong credentials
//         e.target.classList.add('shake');
//         setTimeout(() => {
//           e.target.classList.remove('shake');
//         }, 500);
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || "Login failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <style>
//         {`
//           @keyframes shake {
//             0%, 100% { transform: translateX(0); }
//             10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
//             20%, 40%, 60%, 80% { transform: translateX(5px); }
//           }
          
//           @keyframes fadeIn {
//             from { opacity: 0; transform: translateY(-10px); }
//             to { opacity: 1; transform: translateY(0); }
//           }
          
//           @keyframes slideInRight {
//             from { transform: translateX(100%); opacity: 0; }
//             to { transform: translateX(0); opacity: 1; }
//           }
          
//           @keyframes slideOutRight {
//             from { transform: translateX(0); opacity: 1; }
//             to { transform: translateX(100%); opacity: 0; }
//           }
          
//           @keyframes spin {
//             0% { transform: rotate(0deg); }
//             100% { transform: rotate(360deg); }
//           }
          
//           @keyframes pulse {
//             0%, 100% {
//               box-shadow: 0 0 0 0 rgba(100, 255, 218, 0.1);
//             }
//             50% {
//               box-shadow: 0 0 0 10px rgba(100, 255, 218, 0);
//             }
//           }
          
//           .shake {
//             animation: shake 0.5s ease;
//           }

//           /* Scrollbar styling */
//           ::-webkit-scrollbar {
//             width: 8px;
//           }
          
//           ::-webkit-scrollbar-track {
//             background: rgba(10, 25, 47, 0.3);
//             border-radius: 4px;
//           }
          
//           ::-webkit-scrollbar-thumb {
//             background: linear-gradient(180deg, #64ffda, #a8ff78);
//             border-radius: 4px;
//           }
//         `}
//       </style>

//       {/* Back to Home Link */}
//       <Link to="/homepage" className="back-to-home">
//         <FaArrowLeft /> Back to Home
//       </Link>

//       {/* Success Message */}
//       {success && (
//         <div className="success-message">
//           <i className="fas fa-check-circle"></i>
//           <span>{success}</span>
//         </div>
//       )}

//       {/* Login Page Container */}
//       <div className="login-page">
//         <div className="login-container">
//           {/* Login Header */}
//           <div className="login-header">
//             <img src="/logo1.png" alt="MRG Engineering" className="login-logo" />
//             <h1 className="login-title">MRG ENGINEERING</h1>
//             <p className="login-subtitle">Investor Portal</p>
//           </div>
          
//           {/* Login Form */}
//           <div className="login-card">
//             <h2 className="form-title">Investor Login</h2>
            
//             <form id="loginForm" className="auth-form" onSubmit={handleSubmit}>
//               {/* Username Field */}
//               <div className="input-group">
//                 <div className="input-label">
//                   <FaUser />
//                   <span>Username</span>
//                 </div>
//                 <input 
//                   type="text" 
//                   name="username"
//                   className="form-control"
//                   placeholder="Enter Username"
//                   required
//                   autoComplete="username"
//                   autoFocus
//                   value={form.username}
//                   onChange={handleChange}
//                 />
//                 <div className="input-focus-line"></div>
//               </div>
              
//               {/* Password Field */}
//               <div className="input-group">
//                 <div className="input-label">
//                   <FaLock />
//                   <span>Password</span>
//                 </div>
//                 <div className="password-field">
//                   <input 
//                     type={showPassword ? "text" : "password"} 
//                     name="password"
//                     className="form-control password-input"
//                     placeholder="Enter Password"
//                     required
//                     autoComplete="current-password"
//                     value={form.password}
//                     onChange={handleChange}
//                   />
//                   <button 
//                     type="button" 
//                     className="password-toggle" 
//                     onClick={() => setShowPassword(!showPassword)}
//                   >
//                     {showPassword ? <FaEyeSlash /> : <FaEye />}
//                   </button>
//                 </div>
//                 <div className="input-focus-line"></div>
//               </div>
              
//               {/* Options */}
             
              
//               {/* Error Message */}
//               {error && (
//                 <div className="error-message">
//                   <FaInfoCircle />
//                   <span>{error}</span>
//                 </div>
//               )}
              
//               {/* Submit Button */}
//               <button type="submit" className="submit-btn" disabled={loading}>
//                 <span className="btn-text">
//                   {loading ? 'Authenticating...' : 'Login to Dashboard'}
//                 </span>
//                 <FaArrowRight />
//               </button>
//             </form>
            
//             {/* Footer */}
//             <div className="form-footer">
//               <p className="copyright">
//                 <FaCopyright /> 2019 MRG Engineering — All Rights Reserved
//               </p>
//               <p className="contact-info">
//                 <FaEnvelope /> mrgergulf@gmail.com
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Loading Overlay */}
//       {loading && (
//         <div id="loadingOverlay" className="loading-overlay active">
//           <div className="loading-spinner">
//             <div className="spinner"></div>
//             <p>Authenticating...</p>
//           </div>
//         </div>
//       )}

//       {/* CSS Styles */}
//       <style jsx>{`
//         /* Login Page Specific Styles */
//         .login-page {
//           min-height: 100vh;
//           background: 
//             linear-gradient(rgba(10, 25, 47, 0.85), rgba(10, 25, 47, 0.9)),
//             url('/login.png');
//           background-size: cover;
//           background-position: center;
//           background-attachment: fixed;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           padding: 2rem;
//           overflow-y: auto;
//           font-family: 'Poppins', sans-serif;
//           color: #e6f1ff;
//         }

//         .back-to-home {
//           position: absolute;
//           top: 2rem;
//           left: 2rem;
//           color: #64ffda;
//           text-decoration: none;
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           font-size: 0.95rem;
//           font-weight: 500;
//           padding: 0.8rem 1.2rem;
//           background: rgba(17, 34, 64, 0.6);
//           border-radius: 8px;
//           border: 1px solid rgba(100, 255, 218, 0.2);
//           transition: all 0.3s ease;
//           z-index: 100;
//         }

//         .back-to-home:hover {
//           color: #a8ff78;
//           background: rgba(100, 255, 218, 0.1);
//           transform: translateX(-5px);
//           border-color: #64ffda;
//         }

//         .success-message {
//           position: fixed;
//           top: 20px;
//           right: 20px;
//           background: rgba(100, 255, 218, 0.1);
//           border-left: 4px solid #64ffda;
//           color: #64ffda;
//           padding: 1rem 1.5rem;
//           border-radius: 8px;
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           z-index: 10000;
//           animation: slideInRight 0.3s ease;
//           box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
//         }

//         .login-container {
//           width: 100%;
//           max-width: 690px;
//           animation: slideInRight 0.8s ease-out;
//         }

//         .login-header {
//           text-align: center;
//           margin-bottom: 2.5rem;
//         }

//         .login-logo {
//           width: 100px;
//           height: 100px;
//           margin: 0 auto 1.5rem;
//           background: white;
//           padding: 15px;
//           border-radius: 20px;
//           box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
//         }

//         .login-title {
//           font-size: 2.5rem;
//           font-weight: 700;
//           background: linear-gradient(90deg, #64ffda, #a8ff78);
//           -webkit-background-clip: text;
//           background-clip: text;
//           color: transparent;
//           letter-spacing: 1px;
//           margin-bottom: 0.5rem;
//         }

//         .login-subtitle {
//           color: #8892b0;
//           font-size: 1rem;
//           letter-spacing: 1px;
//           font-weight: 300;
//         }

//         .login-card {
//           background: rgba(17, 34, 64, 0.85);
//           border-radius: 20px;
//           padding: 2.5rem;
//           backdrop-filter: blur(15px);
//           border: 1px solid rgba(100, 255, 218, 0.15);
//           box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
//         }

//         .form-title {
//           font-size: 1.8rem;
//           font-weight: 600;
//           color: #e6f1ff;
//           margin-bottom: 2rem;
//           text-align: center;
//           position: relative;
//           padding-bottom: 1rem;
//         }

//         .form-title::after {
//           content: '';
//           position: absolute;
//           left: 50%;
//           transform: translateX(-50%);
//           bottom: 0;
//           width: 60px;
//           height: 4px;
//           background: linear-gradient(90deg, #64ffda, #a8ff78);
//           border-radius: 2px;
//         }

//         .auth-form {
//           display: flex;
//           flex-direction: column;
//           gap: 1.5rem;
//         }

//         .input-group {
//           position: relative;
//           margin-bottom: 1.5rem;
//         }

//         .input-label {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           margin-bottom: 10px;
//           color: #64ffda;
//           font-size: 1rem;
//           font-weight: 500;
//           letter-spacing: 0.5px;
//         }

//         .input-label svg {
//           font-size: 1.1rem;
//           width: 24px;
//           text-align: center;
//         }

//         .form-control {
//           width: 100%;
//           padding: 1.1rem 1rem;
//           background: rgba(255, 255, 255, 0.05);
//           border: 1.5px solid rgba(100, 255, 218, 0.1);
//           border-radius: 10px;
//           color: #e6f1ff;
//           font-size: 1rem;
//           transition: all 0.3s ease;
//           font-family: 'Poppins', sans-serif;
//         }

//         .form-control::placeholder {
//           color: #8892b0;
//           font-weight: 300;
//         }

//         .form-control:focus {
//           outline: none;
//           border-color: #64ffda;
//           box-shadow: 0 0 0 3px rgba(100, 255, 218, 0.1), 0 5px 15px rgba(0, 0, 0, 0.2);
//           background: rgba(255, 255, 255, 0.05);
//         }

//         .input-focus-line {
//           position: absolute;
//           bottom: 0;
//           left: 50%;
//           transform: translateX(-50%);
//           width: 0;
//           height: 2px;
//           background: linear-gradient(90deg, #64ffda, #a8ff78);
//           transition: width 0.4s ease;
//           border-radius: 2px;
//         }

//         .form-control:focus ~ .input-focus-line {
//           width: 100%;
//         }

//         .password-field {
//           position: relative;
//         }

//         .password-input {
//           padding-right: 3.5rem;
//         }

//         .password-toggle {
//           position: absolute;
//           right: 15px;
//           top: 50%;
//           transform: translateY(-50%);
//           background: transparent;
//           border: none;
//           color: #8892b0;
//           cursor: pointer;
//           font-size: 1.2rem;
//           padding: 0.4rem;
//           transition: all 0.2s;
//           border-radius: 4px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .password-toggle:hover {
//           color: #64ffda;
//           background: rgba(100, 255, 218, 0.1);
//         }

//         .form-options {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-top: 1rem;
//           flex-wrap: wrap;
//           gap: 1rem;
//         }

//         .checkbox-option {
//           display: flex;
//           align-items: center;
//           cursor: pointer;
//           position: relative;
//         }

//         .checkbox-option input {
//           position: absolute;
//           opacity: 0;
//           cursor: pointer;
//           height: 0;
//           width: 0;
//         }

//         .checkmark {
//           height: 20px;
//           width: 20px;
//           background-color: rgba(255, 255, 255, 0.03);
//           border: 1.5px solid rgba(100, 255, 218, 0.3);
//           border-radius: 5px;
//           margin-right: 10px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           transition: all 0.3s;
//         }

//         .checkbox-option input:checked ~ .checkmark {
//           background-color: #64ffda;
//           border-color: #64ffda;
//           box-shadow: 0 0 10px rgba(100, 255, 218, 0.3);
//         }

//         .checkmark::after {
//           content: "✓";
//           color: #0a192f;
//           font-size: 12px;
//           font-weight: bold;
//           opacity: 0;
//           transition: opacity 0.3s;
//         }

//         .checkbox-option input:checked ~ .checkmark::after {
//           opacity: 1;
//         }

//         .option-text {
//           font-size: 0.95rem;
//           color: #8892b0;
//           font-weight: 400;
//         }

//         .forgot-link {
//           color: #64ffda;
//           font-size: 0.95rem;
//           text-decoration: none;
//           font-weight: 500;
//           transition: all 0.2s;
//           position: relative;
//           padding-bottom: 2px;
//           background: none;
//           border: none;
//           cursor: pointer;
//         }

//         .forgot-link::after {
//           content: '';
//           position: absolute;
//           bottom: 0;
//           left: 0;
//           width: 0;
//           height: 1px;
//           background: #64ffda;
//           transition: width 0.3s;
//         }

//         .forgot-link:hover {
//           color: #a8ff78;
//         }

//         .forgot-link:hover::after {
//           width: 100%;
//         }

//         .error-message {
//           background: rgba(255, 87, 87, 0.1);
//           border-left: 4px solid #ff5757;
//           color: #ff8787;
//           padding: 1rem;
//           border-radius: 8px;
//           margin-top: 1.5rem;
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           animation: fadeIn 0.3s ease;
//         }

//         .submit-btn {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 15px;
//           width: 100%;
//           padding: 1.2rem;
//           margin-top: 2rem;
//           background: linear-gradient(90deg, #64ffda, #a8ff78);
//           color: #0a192f;
//           border: none;
//           border-radius: 10px;
//           font-size: 1.1rem;
//           font-weight: 600;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           box-shadow: 0 5px 20px rgba(100, 255, 218, 0.2);
//           position: relative;
//           overflow: hidden;
//           letter-spacing: 0.5px;
//         }

//         .submit-btn:disabled {
//           opacity: 0.7;
//           cursor: not-allowed;
//         }

//         .submit-btn::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
//           transition: left 0.5s;
//         }

//         .submit-btn:hover:not(:disabled) {
//           transform: translateY(-3px);
//           box-shadow: 0 8px 25px rgba(100, 255, 218, 0.4);
//         }

//         .submit-btn:hover:not(:disabled)::before {
//           left: 100%;
//         }

//         .submit-btn:active:not(:disabled) {
//           transform: translateY(-1px);
//         }

//         .submit-btn svg {
//           transition: transform 0.3s;
//         }

//         .submit-btn:hover:not(:disabled) svg {
//           transform: translateX(8px);
//         }

//         .form-footer {
//           margin-top: 2.5rem;
//           padding-top: 1.8rem;
//           border-top: 1px solid rgba(100, 255, 218, 0.1);
//           text-align: center;
//         }

//         .copyright, .contact-info {
//           font-size: 1rem;
//           color: #8892b0;
//           margin-bottom: 0.7rem;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 8px;
//           font-weight: 300;
//           letter-spacing: 0.3px;
//           flex-wrap: wrap;
//         }

//         .copyright svg, .contact-info svg {
//           font-size: 1rem;
//           color: #64ffda;
//         }

//         .loading-overlay {
//           position: fixed;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background-color: rgba(10, 25, 47, 0.95);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           z-index: 9999;
//           opacity: 0;
//           visibility: hidden;
//           transition: opacity 0.3s, visibility 0.3s;
//         }

//         .loading-overlay.active {
//           opacity: 1;
//           visibility: visible;
//         }

//         .loading-spinner {
//           text-align: center;
//         }

//         .spinner {
//           width: 70px;
//           height: 70px;
//           border: 4px solid rgba(100, 255, 218, 0.2);
//           border-top: 4px solid #64ffda;
//           border-radius: 50%;
//           animation: spin 1.2s linear infinite;
//           margin: 0 auto 1.5rem;
//           box-shadow: 0 0 20px rgba(100, 255, 218, 0.3);
//         }

//         /* Responsive Design */
//         @media (max-width: 768px) {
//           .login-page {
//             align-items: flex-start;
//             padding-top: 4rem;
//           }
          
//           .back-to-home {
//             top: 1rem;
//             left: 1rem;
//             padding: 0.6rem 1rem;
//             font-size: 0.85rem;
//           }
          
//           .login-container {
//             max-width: 100%;
//             margin-top: 1rem;
//           }
          
//           .login-title {
//             font-size: 2rem;
//           }
          
//           .login-logo {
//             width: 80px;
//             height: 80px;
//           }
          
//           .login-card {
//             padding: 1.5rem;
//           }
          
//           .form-title {
//             font-size: 1.5rem;
//           }
          
//           .form-options {
//             flex-direction: column;
//             align-items: flex-start;
//             gap: 1rem;
//           }
          
//           .forgot-link {
//             align-self: flex-end;
//           }
          
//           .submit-btn {
//             padding: 1rem;
//             font-size: 1rem;
//           }
          
//           .copyright, .contact-info {
//             font-size: 0.8rem;
//             flex-direction: column;
//             gap: 5px;
//           }
//         }

//         @media (max-width: 480px) {
//           .login-card {
//             padding: 1.2rem;
//           }
          
//           .login-title {
//             font-size: 1.8rem;
//           }
          
//           .form-title {
//             font-size: 1.5rem;
//           }
//         }
//       `}</style>
//     </>
//   );
// }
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
        sessionStorage.removeItem("isDemoMode"); 
        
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

  const handleDemoLogin = async (e) => {
    e.preventDefault();
    
    const demoCredentials = {
      username: "mrg@investor.com",
      password: "mrg@67"
    };

    setForm(demoCredentials);
    setLoading(true);
    setError("");

    try {
      const res = await API.post("/auth/login", demoCredentials);

      if (res.data.success) {
        sessionStorage.setItem("isDemoMode", "true"); 
        
        login(res.data.user);
        navigate("/investments"); 
      } else {
        setError(res.data.message || "Demo login failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Demo login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 overflow-hidden bg-[#E53935]">
      
      {/* LEFT SIDE - COMPANY INFO */}
      <div className="hidden lg:flex flex-col justify-center px-16 text-black animate-slideLeft bg-white relative">
        <div className="absolute inset-0 opacity-10 bg-[url('/Login.png')] bg-cover" />

        <div className="relative z-10 space-y-6">
          <img 
            src="/logo3.jpeg" 
            alt="MRG Engineering" 
            className="w-auto h-48 lg:h-56 object-contain" 
          />
          
          <p className="mt-3 text-lg leading-relaxed text-black/80">
            We provide safe, secured and transparent investment solutions.
            Your investment grows through our diversified engineering
            projects, giving you stable long‑term returns.
          </p>

          <div className="mt-8 space-y-4 text-black">
            <h2 className="text-2xl font-bold">How Returns Are Calculated?</h2>
            <ul className="space-y-3 text-black/90 text-base leading-relaxed">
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
          {/* ✅ Hover effect added to this div below */}
          <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-10 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:bg-white/20">
            <h2 className="text-3xl font-semibold text-white text-center mb-8 drop-shadow-md">
              Welcome Back
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username */}
              <div>
                <label className="text-white text-sm font-medium">Username</label>
                <div className="relative mt-1 group">
                  <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-white/70 group-focus-within:text-white transition-colors" />
                  <input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    required
                    placeholder="Enter username"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:ring-2 focus:ring-white focus:bg-white/30 focus:outline-none transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="text-white text-sm font-medium">Password</label>
                <div className="relative mt-1 group">
                  <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-white/70 group-focus-within:text-white transition-colors" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:ring-2 focus:ring-white focus:bg-white/30 focus:outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && <p className="text-white bg-red-900/50 py-2 px-3 rounded text-sm text-center font-medium">{error}</p>}

              {/* Login Button */}
              <button
                disabled={loading}
                className="w-full py-3 rounded-xl text-lg font-semibold bg-white text-[#E53935] hover:bg-gray-100 hover:shadow-lg transition-all active:scale-[0.98]"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
              
              <div className="flex items-center my-4 before:flex-1 before:border-t before:border-white/30 after:flex-1 after:border-t after:border-white/30">
                <p className="text-center text-sm font-medium text-white/70 mx-4">OR</p>
              </div>

              <button
                type="button"
                onClick={handleDemoLogin}
                className="w-full py-3 rounded-xl text-lg font-semibold border-2 border-white text-white hover:bg-white hover:text-[#E53935] hover:shadow-lg transition-all active:scale-[0.98]"
              >
                View Demo Account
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