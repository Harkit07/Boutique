import React, { useState, useRef } from "react";
import axios from "axios";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import LockOpenOutlinedIcon from "@mui/icons-material/LockOpenOutlined";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/MyContext";
import { toast } from "react-toastify";
import "../styles/Login.css";

const AuthCom = ({ defaultTab = "login" }) => {
  const [tab, setTab] = useState(defaultTab);
  const { setUser, setToken } = useAuth();
  const navigate = useNavigate();

  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPass, setShowLoginPass] = useState(false);

  // Signup state
  const [signupName, setSignupName] = useState("");
  const [signupPhone, setSignupPhone] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  // Reset Password / OTP state
  const emailRef = useRef("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/auth/login`,
        { email: loginEmail, password: loginPassword },
      );
      if (res.status === 200) {
        toast.success("Welcome back!");
        setUser(res.data.user);
        setToken(res.data.token);
        navigate("/");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid credentials");
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const parts = signupName.trim().split(" ");
    const firstname = parts[0] || "Customer";
    const lastname = parts.slice(1).join(" ") || "";
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/auth/signup`,
        {
          fullname: { firstname, lastname },
          email: loginEmail || emailRef.current || "user@example.com",
          password: signupPassword,
        },
      );
      if (res.status === 200) {
        toast.success("Account created!");
        setUser(res.data.user);
        setToken(res.data.token);
        navigate("/");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed");
    }
  };

  const handleSendOtp = async () => {
    const email = emailRef.current || loginEmail;
    if (!email) return toast.error("Enter your registered email first");
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/auth/forgot-password`,
        { email },
      );
      if (res.status === 200) {
        toast.success("6-digit OTP sent!");
        setOtpSent(true);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not send OTP");
    }
  };

  const handleVerifyReset = async (e) => {
    e.preventDefault();
    const email = emailRef.current || loginEmail;
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/auth/reset-password`,
        { email, otp, password: newPassword },
      );
      if (res.status === 200) {
        toast.success("Password updated! Please sign in.");
        setTab("login");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid OTP");
    }
  };

  return (
    <div className="auth-luxury-page">
      <div className="auth-luxury-card">
        <div className="auth-emblem-wrap">
          <img src="/logo.jpg" alt="Ravneet Boutique" />
        </div>
        <h1 className="auth-brand-heading">RAVNEET BOUTIQUE</h1>
        <p className="auth-brand-tagline">Where Elegance Meets Individuality</p>

        <div className="auth-tabs-row">
          <button
            type="button"
            className={tab === "login" ? "active" : ""}
            onClick={() => setTab("login")}
          >
            LOGIN
          </button>
          <button
            type="button"
            className={tab === "signup" ? "active" : ""}
            onClick={() => setTab("signup")}
          >
            SIGN UP
          </button>
          <button
            type="button"
            className={tab === "reset" ? "active" : ""}
            onClick={() => setTab("reset")}
          >
            RESET PASSWORD &amp; OTP
          </button>
        </div>

        <div className="auth-split-grid">
          {/* LEFT: SIGN IN */}
          <form className="auth-col" onSubmit={handleLogin}>
            <h2>Sign In to Your Account</h2>

            <label htmlFor="login-email">Email Address</label>
            <div className="auth-input-box">
              <MailOutlinedIcon fontSize="small" />
              <input
                id="login-email"
                type="email"
                placeholder="khushsran517@gmail.com"
                value={loginEmail}
                onChange={(e) => {
                  setLoginEmail(e.target.value);
                  emailRef.current = e.target.value;
                }}
                required
              />
            </div>

            <label htmlFor="login-password">Password</label>
            <div className="auth-input-box">
              <LockOutlinedIcon fontSize="small" />
              <input
                id="login-password"
                type={showLoginPass ? "text" : "password"}
                placeholder="••••••••••••"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="auth-eye-btn"
                onClick={() => setShowLoginPass((v) => !v)}
                aria-label="Toggle password visibility"
              >
                <VisibilityOutlinedIcon fontSize="small" />
              </button>
            </div>

            <button
              type="button"
              className="auth-forgot-link"
              onClick={() => setTab("reset")}
            >
              Forgot password?
            </button>

            <button type="submit" className="btn-navy auth-submit-btn">
              SIGN IN
            </button>

            <p className="auth-mobile-switch">
              New to Ravneet Boutique?{" "}
              <button type="button" onClick={() => setTab("signup")}>
                Create Account
              </button>
            </p>
          </form>

          {/* RIGHT: CREATE ACCOUNT + RESET */}
          <div className="auth-col">
            <form onSubmit={handleSignup}>
              <h2>New Customer? Create Account</h2>

              <label htmlFor="signup-name">Full Name</label>
              <div className="auth-input-box">
                <input
                  id="signup-name"
                  type="text"
                  placeholder="Full Name"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  required
                />
              </div>

              <label htmlFor="signup-phone">Mobile Number</label>
              <div className="auth-input-box">
                <input
                  id="signup-phone"
                  type="tel"
                  placeholder="Mobile Number"
                  value={signupPhone}
                  onChange={(e) => setSignupPhone(e.target.value)}
                />
              </div>

              <label htmlFor="signup-password">Create Password</label>
              <div className="auth-input-box">
                <LockOpenOutlinedIcon fontSize="small" />
                <input
                  id="signup-password"
                  type="password"
                  placeholder="Create Password"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn-outline-gold auth-outline-btn">
                CREATE ACCOUNT
              </button>
            </form>

            <div className="auth-divider-line" />

            <form onSubmit={handleVerifyReset}>
              <h2>RESET PASSWORD &amp; OTP VERIFICATION</h2>
              <p className="auth-small-note">
                Enter your registered email to receive a 6-digit secure OTP
              </p>

              <label htmlFor="reset-otp">Verification Code (OTP)</label>
              <div className="auth-otp-row">
                {[0, 1, 2, 3, 4, 5].map((idx) => (
                  <span key={idx}>{otp[idx] || "•"}</span>
                ))}
              </div>
              <input
                id="reset-otp"
                type="text"
                maxLength={6}
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="auth-otp-input"
              />

              <div className="auth-otp-actions">
                <button type="button" className="auth-resend-btn" onClick={handleSendOtp}>
                  {otpSent ? "Resend OTP" : "Send OTP Code"}
                </button>
              </div>

              <div className="auth-input-box">
                <input
                  type="password"
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-navy auth-submit-btn">
                VERIFY OTP &amp; CONTINUE
              </button>
            </form>
          </div>
        </div>

        <div className="auth-secure-footer">
          <span>🔒 100% Secure Authentication | Handcrafted Heritage</span>
        </div>
      </div>
    </div>
  );
};

export default AuthCom;