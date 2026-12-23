import React, { useState, useRef, useEffect, useCallback } from "react";
import axios from "axios";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import LockOpenOutlinedIcon from "@mui/icons-material/LockOpenOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/MyContext";
import { toast } from "react-toastify";
import "../styles/Login.css";

const OTP_LENGTH = 6;

const AuthCom = ({ defaultTab = "login" }) => {
  const [tab, setTab] = useState(defaultTab);
  const { setUser, setToken } = useAuth();
  const navigate = useNavigate();

  // Sync tab if route prop changes (/login, /signup, /resetpass)
  useEffect(() => {
    setTab(defaultTab);
    if (defaultTab !== "reset") {
      setOtpSent(false);
    }
  }, [defaultTab]);

  const switchTab = (nextTab) => {
    setTab(nextTab);
    if (nextTab === "login") navigate("/login", { replace: true });
    if (nextTab === "signup") navigate("/signup", { replace: true });
    if (nextTab === "reset") {
      setOtpSent(false);
      setOtpDigits(Array(OTP_LENGTH).fill(""));
      navigate("/resetpass", { replace: true });
    }
  };

  /* ---------------- LOGIN STATE ---------------- */
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);

  /* ---------------- SIGNUP STATE ---------------- */
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPhone, setSignupPhone] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [showSignupPass, setShowSignupPass] = useState(false);
  const [signupLoading, setSignupLoading] = useState(false);

  /* ---------------- RESET PASSWORD / OTP STATE ---------------- */
  const [resetEmail, setResetEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(""));
  const [newPassword, setNewPassword] = useState("");
  const [showNewPass, setShowNewPass] = useState(false);
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [resendTimer, setResendTimer] = useState(300); // 5 minutes (300s)
  const otpInputRefs = useRef([]);

  // Countdown timer for OTP resend
  useEffect(() => {
    if (!otpSent) return;
    setResendTimer(300);
    const interval = setInterval(() => {
      setResendTimer((t) => {
        if (t <= 1) {
          clearInterval(interval);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [otpSent]);

  const formatTimer = (seconds) => {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  /* ---------------- HANDLERS ---------------- */
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPassword) {
      return toast.error("Please enter your email and password");
    }
    setLoginLoading(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/auth/login`,
        { email: loginEmail.trim(), password: loginPassword },
      );
      if (res.status === 200) {
        toast.success("Welcome back!");
        setUser(res.data.user);
        setToken(res.data.token);
        navigate("/");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!signupName.trim()) return toast.error("Please enter your full name");
    if (!signupEmail.trim()) return toast.error("Please enter your email");
    if (signupPassword.length < 8) {
      return toast.error("Password must be at least 8 characters");
    }

    const parts = signupName.trim().split(/\s+/);
    const firstname = parts[0] || "Customer";
    const lastname = parts.slice(1).join(" ") || "";

    setSignupLoading(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/auth/signup`,
        {
          fullname: { firstname, lastname },
          email: signupEmail.trim(),
          phone: signupPhone.trim(),
          password: signupPassword,
        },
      );
      if (res.status === 200 || res.status === 201) {
        toast.success("Account created successfully!");
        setUser(res.data.user);
        setToken(res.data.token);
        navigate("/");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed");
    } finally {
      setSignupLoading(false);
    }
  };

  const handleSendOtp = async (e) => {
    e?.preventDefault();
    if (!resetEmail.trim()) {
      return toast.error("Please enter your registered email");
    }
    setSendingOtp(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/auth/forgot-password`,
        { email: resetEmail.trim() },
      );
      if (res.status === 200) {
        toast.success("6-digit OTP sent to your email!");
        setOtpDigits(Array(OTP_LENGTH).fill(""));
        setOtpSent(true);
        setTimeout(() => otpInputRefs.current[0]?.focus(), 80);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not send OTP");
    } finally {
      setSendingOtp(false);
    }
  };

  const handleOtpDigitChange = (index, value) => {
    const clean = value.replace(/\D/g, "");
    if (!clean) {
      setOtpDigits((prev) => {
        const next = [...prev];
        next[index] = "";
        return next;
      });
      return;
    }

    // If pasted multiple digits
    if (clean.length > 1) {
      const chars = clean.slice(0, OTP_LENGTH).split("");
      setOtpDigits((prev) => {
        const next = [...prev];
        chars.forEach((ch, i) => {
          if (index + i < OTP_LENGTH) next[index + i] = ch;
        });
        return next;
      });
      const focusIdx = Math.min(index + chars.length, OTP_LENGTH - 1);
      otpInputRefs.current[focusIdx]?.focus();
      return;
    }

    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = clean;
      return next;
    });

    if (index < OTP_LENGTH - 1) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const otpCode = otpDigits.join("");

  const handleVerifyReset = async (e) => {
    e.preventDefault();
    if (otpCode.length !== OTP_LENGTH) {
      return toast.error("Please enter the complete 6-digit OTP");
    }
    if (newPassword.length < 8) {
      return toast.error("New password must be at least 8 characters");
    }
    setVerifyingOtp(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/auth/reset-password`,
        {
          email: resetEmail.trim(),
          otp: otpCode,
          password: newPassword,
        },
      );
      if (res.status === 200) {
        toast.success("Password reset successful! Please sign in.");
        setOtpSent(false);
        setOtpDigits(Array(OTP_LENGTH).fill(""));
        setNewPassword("");
        setLoginEmail(resetEmail.trim());
        switchTab("login");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid or expired OTP");
    } finally {
      setVerifyingOtp(false);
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

        {/* TABS */}
        <div className="auth-tabs-row" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "login"}
            className={tab === "login" ? "active" : ""}
            onClick={() => switchTab("login")}
          >
            LOGIN
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "signup"}
            className={tab === "signup" ? "active" : ""}
            onClick={() => switchTab("signup")}
          >
            SIGN UP
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "reset"}
            className={tab === "reset" ? "active" : ""}
            onClick={() => switchTab("reset")}
          >
            RESET PASSWORD &amp; OTP
          </button>
        </div>

        <div className="auth-single-stage">
          {/* ==================== LOGIN VIEW ==================== */}
          {tab === "login" && (
            <form className="auth-stage-col" onSubmit={handleLogin}>
              <h2>Sign In to Your Account</h2>

              <label htmlFor="login-email">Email Address</label>
              <div className="auth-input-box">
                <MailOutlinedIcon fontSize="small" />
                <input
                  id="login-email"
                  type="email"
                  placeholder="Enter your email address"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <label htmlFor="login-password">Password</label>
              <div className="auth-input-box">
                <LockOutlinedIcon fontSize="small" />
                <input
                  id="login-password"
                  type={showLoginPass ? "text" : "password"}
                  placeholder="Enter your password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  onClick={() => setShowLoginPass((v) => !v)}
                  aria-label={showLoginPass ? "Hide password" : "Show password"}
                >
                  {showLoginPass ? (
                    <VisibilityOffOutlinedIcon fontSize="small" />
                  ) : (
                    <VisibilityOutlinedIcon fontSize="small" />
                  )}
                </button>
              </div>

              <button
                type="button"
                className="auth-forgot-link"
                onClick={() => switchTab("reset")}
              >
                Forgot password?
              </button>

              <button
                type="submit"
                className="btn-navy auth-submit-btn"
                disabled={loginLoading}
              >
                {loginLoading ? "SIGNING IN..." : "SIGN IN"}
              </button>

              <p className="auth-mobile-switch">
                New to Ravneet Boutique?{" "}
                <button type="button" onClick={() => switchTab("signup")}>
                  Create Account
                </button>
              </p>
            </form>
          )}

          {/* ==================== SIGN UP VIEW ==================== */}
          {tab === "signup" && (
            <form className="auth-stage-col" onSubmit={handleSignup}>
              <h2>New Customer? Create Account</h2>

              <label htmlFor="signup-name">Full Name</label>
              <div className="auth-input-box">
                <PersonOutlinedIcon fontSize="small" />
                <input
                  id="signup-name"
                  type="text"
                  placeholder="Full Name"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>

              <label htmlFor="signup-email">Email Address</label>
              <div className="auth-input-box">
                <MailOutlinedIcon fontSize="small" />
                <input
                  id="signup-email"
                  type="email"
                  placeholder="Email Address"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <label htmlFor="signup-phone">Mobile Number</label>
              <div className="auth-input-box">
                <PhoneOutlinedIcon fontSize="small" />
                <input
                  id="signup-phone"
                  type="tel"
                  placeholder="Mobile Number"
                  value={signupPhone}
                  onChange={(e) => setSignupPhone(e.target.value)}
                  autoComplete="tel"
                />
              </div>

              <label htmlFor="signup-password">Create Password</label>
              <div className="auth-input-box">
                <LockOpenOutlinedIcon fontSize="small" />
                <input
                  id="signup-password"
                  type={showSignupPass ? "text" : "password"}
                  placeholder="Minimum 8 characters"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  onClick={() => setShowSignupPass((v) => !v)}
                  aria-label={showSignupPass ? "Hide password" : "Show password"}
                >
                  {showSignupPass ? (
                    <VisibilityOffOutlinedIcon fontSize="small" />
                  ) : (
                    <VisibilityOutlinedIcon fontSize="small" />
                  )}
                </button>
              </div>

              <button
                type="submit"
                className="btn-outline-gold auth-outline-btn"
                disabled={signupLoading}
              >
                {signupLoading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
              </button>

              <p className="auth-mobile-switch">
                Already have an account?{" "}
                <button type="button" onClick={() => switchTab("login")}>
                  Sign In
                </button>
              </p>
            </form>
          )}

          {/* ==================== RESET PASSWORD / OTP VIEW ==================== */}
          {tab === "reset" && (
            <div className="auth-stage-col">
              <h2>Reset Password &amp; OTP Verification</h2>

              {/* STEP INDICATOR */}
              <div className="auth-steps-indicator">
                <div className={`auth-step-pill ${!otpSent ? "active" : "done"}`}>
                  <span>1</span> Email
                </div>
                <div className="auth-step-line" />
                <div className={`auth-step-pill ${otpSent ? "active" : ""}`}>
                  <span>2</span> Verify OTP &amp; New Password
                </div>
              </div>

              {!otpSent ? (
                /* STEP 1: EMAIL */
                <form onSubmit={handleSendOtp}>
                  <p className="auth-small-note">
                    Enter your registered email address and we will send you a 6-digit secure
                    OTP.
                  </p>

                  <label htmlFor="reset-email">Registered Email Address</label>
                  <div className="auth-input-box">
                    <MailOutlinedIcon fontSize="small" />
                    <input
                      id="reset-email"
                      type="email"
                      placeholder="Enter your registered email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      autoComplete="email"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-navy auth-submit-btn"
                    disabled={sendingOtp}
                  >
                    {sendingOtp ? "SENDING OTP..." : "SEND OTP CODE"}
                  </button>

                  <p className="auth-mobile-switch">
                    Remembered your password?{" "}
                    <button type="button" onClick={() => switchTab("login")}>
                      Back to Sign In
                    </button>
                  </p>
                </form>
              ) : (
                /* STEP 2: OTP + NEW PASSWORD */
                <form onSubmit={handleVerifyReset}>
                  <div className="auth-otp-sent-banner">
                    <span>
                      OTP sent to <strong>{resetEmail}</strong>
                    </span>
                    <button
                      type="button"
                      className="auth-change-email-btn"
                      onClick={() => setOtpSent(false)}
                    >
                      <ArrowBackOutlinedIcon fontSize="small" /> Change
                    </button>
                  </div>

                  <label>Verification Code (OTP)</label>
                  <div className="auth-otp-boxes">
                    {otpDigits.map((digit, index) => (
                      <input
                        key={index}
                        ref={(el) => {
                          otpInputRefs.current[index] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpDigitChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        aria-label={`OTP digit ${index + 1}`}
                        className="auth-otp-box-input"
                      />
                    ))}
                  </div>

                  <div className="auth-otp-timer-row">
                    <span className="auth-timer-text">
                      {resendTimer > 0
                        ? `Resend OTP in ${formatTimer(resendTimer)}`
                        : "Didn't receive the code?"}
                    </span>
                    <button
                      type="button"
                      className="auth-resend-btn"
                      disabled={sendingOtp || resendTimer > 0}
                      onClick={handleSendOtp}
                    >
                      {sendingOtp ? "Resending..." : "Resend OTP"}
                    </button>
                  </div>

                  <label htmlFor="reset-new-password">New Password</label>
                  <div className="auth-input-box">
                    <LockOutlinedIcon fontSize="small" />
                    <input
                      id="reset-new-password"
                      type={showNewPass ? "text" : "password"}
                      placeholder="Enter new password (min 8 chars)"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      autoComplete="new-password"
                      required
                    />
                    <button
                      type="button"
                      className="auth-eye-btn"
                      onClick={() => setShowNewPass((v) => !v)}
                      aria-label={showNewPass ? "Hide password" : "Show password"}
                    >
                      {showNewPass ? (
                        <VisibilityOffOutlinedIcon fontSize="small" />
                      ) : (
                        <VisibilityOutlinedIcon fontSize="small" />
                      )}
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="btn-navy auth-submit-btn"
                    disabled={verifyingOtp}
                  >
                    {verifyingOtp ? "VERIFYING..." : "VERIFY OTP & CONTINUE"}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        <div className="auth-secure-footer">
          <span>🔒 100% Secure Authentication | Handcrafted Heritage</span>
        </div>
      </div>
    </div>
  );
};

export default AuthCom;