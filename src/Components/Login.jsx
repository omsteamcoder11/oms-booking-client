import React, { useEffect, useState, useCallback } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

let otpSendLock = false;

export default function Login() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const method = searchParams.get("method");
  const emailParam = searchParams.get("email");

  // ✅ If method param exists, start with "redirecting" screen — no flash
  const [screen, setScreen] = useState(
    method === "auto" ? "redirecting"
    : method === "otp" ? "redirecting"
    : method === "email-otp" ? "email-input"
    : "choose"
  );

  const [email, setEmail] = useState(
    emailParam || localStorage.getItem("paymentEmail") || ""
  );
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // ── sendOtp defined before useEffect ──
  const sendOtp = useCallback(async (targetEmail) => {
    if (!targetEmail || otpSendLock) return;
    otpSendLock = true;
    setIsLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail }),
      });
      const data = await res.json();
      if (res.ok) {
        setOtp(["", "", "", "", "", ""]);
        setScreen("otp-input");
      } else {
        setError(data.error || "Failed to send OTP.");
        setScreen("choose");
      }
    } catch {
      setError("Server error. Ensure backend is running.");
      setScreen("choose");
    } finally {
      setIsLoading(false);
      otpSendLock = false;
    }
  }, []);

  useEffect(() => {
    otpSendLock = false;
    const resolvedEmail = emailParam || localStorage.getItem("paymentEmail") || "";

    if (emailParam) {
      setEmail(emailParam);
      localStorage.setItem("paymentEmail", emailParam);
    }

    if (!resolvedEmail) {
      setScreen("choose");
      return;
    }

    // ✅ Auto-trigger correct flow immediately
    if (method === "auto") {
      navigate(`/onboarding?email=${encodeURIComponent(resolvedEmail)}`, { replace: true });
    } else if (method === "otp") {
      setEmail(resolvedEmail);
      sendOtp(resolvedEmail);
    } else if (method === "email-otp") {
      setScreen("email-input");
    }
  }, []);

  // ── FLOW 1: Auto Login ──
  const handleAutoLogin = () => {
    const targetEmail = email || localStorage.getItem("paymentEmail");
    if (targetEmail) {
      navigate(`/onboarding?email=${encodeURIComponent(targetEmail)}`);
    } else {
      setScreen("email-input");
    }
  };

  // ── FLOW 2: Login with OTP ──
  const handleLoginWithOtp = () => {
    const target = email || localStorage.getItem("paymentEmail");
    if (target) {
      setEmail(target);
      sendOtp(target);
    } else {
      setScreen("email-input");
    }
  };

  // ── FLOW 3: Email Input ──
  const handleEmailOtpClick = () => {
    setError("");
    setScreen("email-input");
  };

  // ── VERIFY OTP ──
  const handleVerifyOtp = async () => {
    const otpString = otp.join("");
    if (otpString.length !== 6) return;
    setIsLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: otpString }),
      });
      if (res.ok) {
        setScreen("success");
        setTimeout(() => {
          navigate(`/onboarding?email=${encodeURIComponent(email)}`);
        }, 1200);
      } else {
        const data = await res.json();
        setError(data.error || "Invalid OTP code.");
      }
    } catch {
      setError("Connection failed. Check your backend.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOtpChange = (i, v) => {
    const n = [...otp]; n[i] = v.slice(-1);
    setOtp(n);
    if (v && i < 5) document.getElementById(`otp-${i + 1}`)?.focus();
  };
  const handleOtpKeyDown = (i, e) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) document.getElementById(`otp-${i - 1}`)?.focus();
    if (e.key === "Enter" && otp.join("").length === 6) handleVerifyOtp();
  };

  const savedEmail = localStorage.getItem("paymentEmail") || email;

  // ✅ Redirecting screen — shows instead of choose screen flash
  if (screen === "redirecting") {
    return (
      <div style={{ minHeight: "100vh", background: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", color: "white" }}>
          <div style={{ fontSize: 40, marginBottom: 16 }}>⚡</div>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, fontFamily: "'DM Sans',sans-serif" }}>Logging you in...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", fontFamily: "'DM Sans',sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700;800;900&family=Syne:wght@700;800&display=swap" rel="stylesheet" />

      <div style={{ position: "fixed", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "-20%", right: "-10%", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle,rgba(234,88,12,0.08) 0%,transparent 70%)" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.015) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
      </div>

      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: "440px" }}>
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 20px", background: "rgba(234,88,12,0.1)", border: "1px solid rgba(234,88,12,0.2)", borderRadius: "100px", marginBottom: "16px" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#ea580c", boxShadow: "0 0 8px #ea580c" }} />
            <span style={{ color: "#ea580c", fontSize: "11px", fontWeight: 800, letterSpacing: "0.15em", textTransform: "uppercase" }}>OMS Portal</span>
          </div>
          <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: "36px", fontWeight: 800, color: "white", margin: 0 }}>Welcome Back</h1>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "28px", padding: "32px", backdropFilter: "blur(20px)" }}>
          <AnimatePresence mode="wait">

            {screen === "choose" && (
              <motion.div key="choose" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                {error && (
                  <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "12px", padding: "12px 16px", marginBottom: "20px", color: "#f87171", fontSize: "13px", fontWeight: 600 }}>
                    {error}
                  </div>
                )}
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>

                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleAutoLogin}
                    style={{ width: "100%", padding: "18px 20px", background: "linear-gradient(135deg,#ea580c,#f97316)", border: "none", borderRadius: "16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", boxShadow: "0 8px 32px rgba(234,88,12,0.3)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" }}>⚡</div>
                      <div style={{ textAlign: "left" }}><div style={{ color: "white", fontWeight: 800, fontSize: "16px" }}>Auto Login</div></div>
                    </div>
                    <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "20px" }}>→</span>
                  </motion.button>

                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleLoginWithOtp} disabled={isLoading}
                    style={{ width: "100%", padding: "18px 20px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(99,102,241,0.3)", borderRadius: "16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "rgba(99,102,241,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" }}>🛡️</div>
                      <div style={{ textAlign: "left" }}>
                        <div style={{ color: "white", fontWeight: 800, fontSize: "16px" }}>Login with OTP</div>
                        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px" }}>{savedEmail || "Verify identity"}</div>
                      </div>
                    </div>
                    <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "20px" }}>→</span>
                  </motion.button>

                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleEmailOtpClick}
                    style={{ width: "100%", padding: "18px 20px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: "16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                      <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "rgba(16,185,129,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" }}>📧</div>
                      <div style={{ textAlign: "left" }}><div style={{ color: "white", fontWeight: 800, fontSize: "16px" }}>Email Login</div></div>
                    </div>
                    <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "20px" }}>→</span>
                  </motion.button>

                </div>
              </motion.div>
            )}

            {screen === "email-input" && (
              <motion.div key="email-input" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <button onClick={() => setScreen("choose")} style={{ color: "rgba(255,255,255,0.4)", background: "none", border: "none", cursor: "pointer", marginBottom: "20px" }}>← Back</button>
                <h2 style={{ color: "white", fontSize: "22px", marginBottom: "20px" }}>Enter Email</h2>
                <input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)}
                  style={{ width: "100%", padding: "16px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "14px", color: "white", marginBottom: "16px", outline: "none", boxSizing: "border-box" }} />
                <button onClick={() => sendOtp(email)} disabled={isLoading}
                  style={{ width: "100%", padding: "16px", background: "#ea580c", borderRadius: "14px", color: "white", fontWeight: 700, border: "none", cursor: "pointer" }}>
                  {isLoading ? "Sending..." : "Send Code"}
                </button>
              </motion.div>
            )}

            {screen === "otp-input" && (
              <motion.div key="otp-input" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div style={{ textAlign: "center", marginBottom: "20px" }}>
                  <h2 style={{ color: "white" }}>Enter Code</h2>
                  <p style={{ color: "rgba(255,255,255,0.4)" }}>Sent to {email}</p>
                </div>
                <div style={{ display: "flex", gap: "8px", marginBottom: "24px", justifyContent: "center" }}>
                  {otp.map((digit, i) => (
                    <input key={i} id={`otp-${i}`} type="text" maxLength={1} value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      style={{ width: "45px", height: "52px", textAlign: "center", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "white", fontSize: "20px", outline: "none" }} />
                  ))}
                </div>
                {error && <p style={{ color: "#f87171", fontSize: "12px", textAlign: "center", marginBottom: "10px" }}>{error}</p>}
                <button onClick={handleVerifyOtp} disabled={isLoading}
                  style={{ width: "100%", padding: "16px", background: "#ea580c", borderRadius: "14px", color: "white", border: "none", fontWeight: 700, cursor: "pointer" }}>
                  {isLoading ? "Verifying..." : "Verify"}
                </button>
              </motion.div>
            )}

            {screen === "success" && (
              <motion.div key="success" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: "50px", marginBottom: "20px" }}>✅</div>
                <h2 style={{ color: "white", fontFamily: "'Syne', sans-serif" }}>Welcome!</h2>
                <p style={{ color: "rgba(255,255,255,0.4)" }}>Redirecting to onboarding...</p>
              </motion.div>
            )}

          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}