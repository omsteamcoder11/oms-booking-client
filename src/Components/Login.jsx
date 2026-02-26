import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [screen, setScreen] = useState("choose");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["","","","","",""]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [otpMode, setOtpMode] = useState("");

  useEffect(() => {
    const token = searchParams.get("loginToken");
    const method = searchParams.get("method");
    const emailParam = searchParams.get("email");
    if (emailParam) { setEmail(emailParam); localStorage.setItem("paymentEmail", emailParam); }
    const saved = localStorage.getItem("paymentEmail");
    if (saved && !emailParam) setEmail(saved);
    if (token) { setScreen("auto"); handleTokenLogin(token); return; }
    if (method === "auto") setTimeout(() => triggerAutoLogin(emailParam || saved), 400);
    else if (method === "otp") { setOtpMode("otp"); setScreen("otp"); }
    else if (method === "email-otp") { setOtpMode("email-otp"); setScreen("email-otp"); }
  }, []);

  const handleTokenLogin = async (token) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/verify-token`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token }) });
      const data = await res.json();
      if (data.success) { localStorage.setItem("authToken", data.token); localStorage.setItem("loggedUser", JSON.stringify(data.user)); setScreen("success"); setTimeout(() => navigate("/onboarding"), 2000); }
      else { setError("Link expired. Please use another method."); setScreen("choose"); }
    } catch { setError("Server error."); setScreen("choose"); }
    finally { setIsLoading(false); }
  };

  

  const handleSendOtp = async () => {
    if (!email) return setError("Please enter your email.");
    setIsLoading(true); setError("");
    try {
      const res = await fetch(`${API_URL}/api/auth/send-otp`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      const data = await res.json();
      if (res.ok) { setScreen("enter-otp"); setSuccessMsg(`OTP sent to ${email}`); }
      else setError(data.error || "Email not found.");
    } catch { setError("Server error."); }
    finally { setIsLoading(false); }
  };

const handleSendOtpDirect = async (targetEmail) => {
  setIsLoading(true); setError("");
  try {
    const res = await fetch(`${API_URL}/api/auth/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: targetEmail }),
    });
    const data = await res.json();
    if (res.ok) {
      setScreen("enter-otp");
      setSuccessMsg(`OTP sent to ${targetEmail}`);
      setOtp(["","","","","",""]);
    } else {
      setError(data.error || "Failed to send OTP.");
      setScreen("choose");
    }
  } catch { setError("Server error."); setScreen("choose"); }
  finally { setIsLoading(false); }
};

  const handleVerifyOtp = async () => {
    const code = otp.join("");
    if (code.length !== 6) return setError("Enter all 6 digits.");
    setIsLoading(true); setError("");
    try {
      const res = await fetch(`${API_URL}/api/auth/verify-otp`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, otp: code }) });
      const data = await res.json();
      if (res.ok && data.login) { localStorage.setItem("authToken", data.token); localStorage.setItem("loggedUser", JSON.stringify(data.user)); localStorage.removeItem("paymentEmail"); setScreen("success"); setTimeout(() => navigate("/onboarding"), 2000); }
      else setError(data.error || "Invalid OTP.");
    } catch { setError("Verification failed."); }
    finally { setIsLoading(false); }
  };

  const triggerAutoLogin = async (loginEmail) => {
  const target = loginEmail || localStorage.getItem("paymentEmail") || email;
  if (!target) {
    setError("No saved session found. Please use another login method.");
    setScreen("choose");
    return;
  }
  setIsLoading(true);
  setScreen("auto");
  try {
    // ✅ Direct login — no OTP needed!
    const res = await fetch(`${API_URL}/api/auth/auto-login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: target }),
    });
    const data = await res.json();
    if (res.ok && data.login) {
      localStorage.setItem("authToken", data.token);
      localStorage.setItem("loggedUser", JSON.stringify(data.user));
      localStorage.removeItem("paymentEmail");
      setScreen("success");
      setTimeout(() => navigate("/onboarding"), 2000);
    } else {
      setError(data.error || "Auto login failed. Please use another method.");
      setScreen("choose");
    }
  } catch {
    setError("Server error. Please try again.");
    setScreen("choose");
  } finally {
    setIsLoading(false);
  }
};

  const handleOtpChange = (i, v) => { const n = [...otp]; n[i] = v; setOtp(n); if (v && i < 5) document.getElementById(`otp-${i+1}`)?.focus(); };
  const handleOtpKeyDown = (i, e) => { if (e.key === "Backspace" && !otp[i] && i > 0) document.getElementById(`otp-${i-1}`)?.focus(); if (e.key === "Enter" && otp.join("").length === 6) handleVerifyOtp(); };

  const savedEmail = localStorage.getItem("paymentEmail");

  return (
    <div style={{ minHeight:"100vh", background:"#0a0a0a", display:"flex", alignItems:"center", justifyContent:"center", padding:"24px", fontFamily:"'DM Sans',sans-serif", position:"relative" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700;800;900&family=Syne:wght@700;800&display=swap" rel="stylesheet"/>

      {/* BG */}
      <div style={{ position:"fixed", inset:0, pointerEvents:"none" }}>
        <div style={{ position:"absolute", top:"-20%", right:"-10%", width:"600px", height:"600px", borderRadius:"50%", background:"radial-gradient(circle,rgba(234,88,12,0.08) 0%,transparent 70%)" }}/>
        <div style={{ position:"absolute", bottom:"-20%", left:"-10%", width:"500px", height:"500px", borderRadius:"50%", background:"radial-gradient(circle,rgba(234,88,12,0.05) 0%,transparent 70%)" }}/>
        <div style={{ position:"absolute", inset:0, backgroundImage:"linear-gradient(rgba(255,255,255,0.015) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.015) 1px,transparent 1px)", backgroundSize:"60px 60px" }}/>
      </div>

      <div style={{ position:"relative", zIndex:10, width:"100%", maxWidth:"440px" }}>

        {/* Header */}
        <motion.div initial={{ opacity:0, y:-20 }} animate={{ opacity:1, y:0 }} style={{ textAlign:"center", marginBottom:"32px" }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:"8px", padding:"8px 20px", background:"rgba(234,88,12,0.1)", border:"1px solid rgba(234,88,12,0.2)", borderRadius:"100px", marginBottom:"16px" }}>
            <div style={{ width:"8px", height:"8px", borderRadius:"50%", background:"#ea580c", boxShadow:"0 0 8px #ea580c" }}/>
            <span style={{ color:"#ea580c", fontSize:"11px", fontWeight:800, letterSpacing:"0.15em", textTransform:"uppercase" }}>OMS Portal</span>
          </div>
          <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:"36px", fontWeight:800, color:"white", margin:0 }}>Welcome Back</h1>
          <p style={{ color:"rgba(255,255,255,0.4)", fontSize:"14px", marginTop:"8px" }}>Choose how you'd like to sign in</p>
        </motion.div>

        {/* Card */}
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}
          style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"28px", padding:"32px", backdropFilter:"blur(20px)" }}>
          <AnimatePresence mode="wait">

            {/* CHOOSE */}
            {screen === "choose" && (
              <motion.div key="choose" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }}>
                {error && <div style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.2)", borderRadius:"12px", padding:"12px 16px", marginBottom:"20px", color:"#f87171", fontSize:"13px", fontWeight:600 }}>{error}</div>}
                <div style={{ display:"flex", flexDirection:"column", gap:"12px" }}>

                  {/* AUTO LOGIN */}
                  <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.98 }}
                    onClick={() => triggerAutoLogin()} disabled={isLoading}
                    style={{ width:"100%", padding:"18px 20px", background:"linear-gradient(135deg,#ea580c,#f97316)", border:"none", borderRadius:"16px", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"space-between", boxShadow:"0 8px 32px rgba(234,88,12,0.3)" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:"14px" }}>
                      <div style={{ width:"44px", height:"44px", borderRadius:"12px", background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"22px" }}>⚡</div>
                      <div style={{ textAlign:"left" }}>
                        <div style={{ color:"white", fontWeight:800, fontSize:"16px" }}>Auto Login</div>
                        <div style={{ color:"rgba(255,255,255,0.7)", fontSize:"12px" }}>{savedEmail ? `Continue as ${savedEmail}` : "Use saved session"}</div>
                      </div>
                    </div>
                    <span style={{ color:"rgba(255,255,255,0.8)", fontSize:"20px" }}>→</span>
                  </motion.button>

                  <div style={{ display:"flex", alignItems:"center", gap:"12px", margin:"4px 0" }}>
                    <div style={{ flex:1, height:"1px", background:"rgba(255,255,255,0.08)" }}/>
                    <span style={{ color:"rgba(255,255,255,0.2)", fontSize:"11px", fontWeight:700, letterSpacing:"0.1em" }}>OR</span>
                    <div style={{ flex:1, height:"1px", background:"rgba(255,255,255,0.08)" }}/>
                  </div>

                  {/* LOGIN WITH OTP */}
                  <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.98 }}
onClick={() => {
  setOtpMode("otp");
  setError("");
  const target = localStorage.getItem("paymentEmail") || email;
  if (!target) { setError("No email found. Please use Email OTP."); return; }
  setEmail(target);
  handleSendOtpDirect(target);
}}                    style={{ width:"100%", padding:"18px 20px", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(99,102,241,0.3)", borderRadius:"16px", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:"14px" }}>
                      <div style={{ width:"44px", height:"44px", borderRadius:"12px", background:"rgba(99,102,241,0.15)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"22px" }}>🛡️</div>
                      <div style={{ textAlign:"left" }}>
                        <div style={{ color:"white", fontWeight:800, fontSize:"16px" }}>Login with OTP</div>
                        <div style={{ color:"rgba(255,255,255,0.4)", fontSize:"12px" }}>Enter email → get 6-digit code</div>
                      </div>
                    </div>
                    <span style={{ color:"rgba(255,255,255,0.3)", fontSize:"20px" }}>→</span>
                  </motion.button>

                  {/* LOGIN WITH EMAIL OTP */}
                  <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.98 }}
                    onClick={() => { setOtpMode("email-otp"); setScreen("email-otp"); setError(""); }}
                    style={{ width:"100%", padding:"18px 20px", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(16,185,129,0.3)", borderRadius:"16px", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:"14px" }}>
                      <div style={{ width:"44px", height:"44px", borderRadius:"12px", background:"rgba(16,185,129,0.15)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"22px" }}>📧</div>
                      <div style={{ textAlign:"left" }}>
                        <div style={{ color:"white", fontWeight:800, fontSize:"16px" }}>Login with Email OTP</div>
                        <div style={{ color:"rgba(255,255,255,0.4)", fontSize:"12px" }}>Get login code in your inbox</div>
                      </div>
                    </div>
                    <span style={{ color:"rgba(255,255,255,0.3)", fontSize:"20px" }}>→</span>
                  </motion.button>

                </div>
              </motion.div>
            )}

            {/* AUTO SCREEN */}
            {screen === "auto" && (
              <motion.div key="auto" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} style={{ textAlign:"center", padding:"40px 0" }}>
                <motion.div animate={{ rotate:360 }} transition={{ duration:1, repeat:Infinity, ease:"linear" }}
                  style={{ width:"56px", height:"56px", borderRadius:"16px", background:"linear-gradient(135deg,#ea580c,#f97316)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px", fontSize:"28px" }}>⚡</motion.div>
                <p style={{ color:"white", fontWeight:700, fontSize:"18px", margin:"0 0 8px" }}>Logging you in...</p>
                <p style={{ color:"rgba(255,255,255,0.4)", fontSize:"13px" }}>Sending OTP to your email</p>
              </motion.div>
            )}

            {/* EMAIL ENTRY SCREEN */}
            {(screen === "otp" || screen === "email-otp") && (
              <motion.div key="email-entry" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }}>
                <button onClick={() => { setScreen("choose"); setError(""); }} style={{ display:"flex", alignItems:"center", gap:"6px", color:"rgba(255,255,255,0.4)", fontSize:"13px", fontWeight:600, background:"none", border:"none", cursor:"pointer", marginBottom:"24px", padding:0 }}>← Back</button>
                <div style={{ marginBottom:"24px" }}>
                  <div style={{ width:"48px", height:"48px", borderRadius:"14px", background: screen==="otp" ? "rgba(99,102,241,0.15)" : "rgba(16,185,129,0.15)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"24px", marginBottom:"16px" }}>
                    {screen === "otp" ? "🛡️" : "📧"}
                  </div>
                  <h2 style={{ fontFamily:"'Syne',sans-serif", color:"white", fontSize:"22px", fontWeight:800, margin:"0 0 6px" }}>
                    {screen === "otp" ? "Login with OTP" : "Login with Email OTP"}
                  </h2>
                  <p style={{ color:"rgba(255,255,255,0.4)", fontSize:"13px", margin:0 }}>Enter your email to receive a login code</p>
                </div>
                {error && <div style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.2)", borderRadius:"12px", padding:"12px 16px", marginBottom:"16px", color:"#f87171", fontSize:"13px", fontWeight:600 }}>{error}</div>}
                <div style={{ position:"relative", marginBottom:"16px" }}>
                  <span style={{ position:"absolute", left:"16px", top:"50%", transform:"translateY(-50%)", fontSize:"18px" }}>📧</span>
                  <input type="email" placeholder="your@email.com" value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} onKeyDown={(e) => e.key === "Enter" && handleSendOtp()} autoFocus
                    style={{ width:"100%", padding:"16px 16px 16px 48px", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"14px", color:"white", fontSize:"15px", fontWeight:500, outline:"none", boxSizing:"border-box" }}/>
                </div>
                <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.98 }} onClick={handleSendOtp} disabled={isLoading || !email}
                  style={{ width:"100%", padding:"16px", background: email ? "linear-gradient(135deg,#ea580c,#f97316)" : "rgba(255,255,255,0.05)", border:"none", borderRadius:"14px", color: email ? "white" : "rgba(255,255,255,0.3)", fontSize:"15px", fontWeight:700, cursor: email ? "pointer" : "not-allowed", display:"flex", alignItems:"center", justifyContent:"center", gap:"8px" }}>
                  {isLoading ? "Sending..." : "Send Code →"}
                </motion.button>
              </motion.div>
            )}

            {/* ENTER OTP SCREEN */}
            {screen === "enter-otp" && (
              <motion.div key="enter-otp" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }}>
                <button onClick={() => { setScreen(otpMode === "auto" ? "choose" : otpMode); setError(""); setOtp(["","","","","",""]); }}
                  style={{ display:"flex", alignItems:"center", gap:"6px", color:"rgba(255,255,255,0.4)", fontSize:"13px", fontWeight:600, background:"none", border:"none", cursor:"pointer", marginBottom:"24px", padding:0 }}>← Back</button>
                <div style={{ textAlign:"center", marginBottom:"28px" }}>
                  <div style={{ width:"56px", height:"56px", borderRadius:"16px", background:"rgba(234,88,12,0.15)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"28px", margin:"0 auto 16px" }}>🔐</div>
                  <h2 style={{ fontFamily:"'Syne',sans-serif", color:"white", fontSize:"22px", fontWeight:800, margin:"0 0 8px" }}>Enter Code</h2>
                  {successMsg && <p style={{ color:"#34d399", fontSize:"13px", fontWeight:600, margin:0 }}>{successMsg}</p>}
                </div>
                {error && <div style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.2)", borderRadius:"12px", padding:"12px 16px", marginBottom:"16px", color:"#f87171", fontSize:"13px", fontWeight:600, textAlign:"center" }}>{error}</div>}
                <div style={{ display:"flex", gap:"8px", marginBottom:"24px" }}>
                  {otp.map((digit, i) => (
                    <input key={i} id={`otp-${i}`} type="text" maxLength={1} value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value.replace(/\D/g,""))}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)} autoFocus={i === 0}
                      style={{ flex:1, height:"52px", minWidth:0, maxWidth:"48px", textAlign:"center", background: digit ? "rgba(234,88,12,0.15)" : "rgba(255,255,255,0.05)", border: digit ? "1.5px solid rgba(234,88,12,0.5)" : "1.5px solid rgba(255,255,255,0.1)", borderRadius:"14px", color:"white", fontSize:"24px", fontWeight:800, outline:"none" }}/>
                  ))}
                </div>
                <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.98 }} onClick={handleVerifyOtp} disabled={isLoading || otp.join("").length !== 6}
                  style={{ width:"100%", padding:"16px", background: otp.join("").length===6 ? "linear-gradient(135deg,#ea580c,#f97316)" : "rgba(255,255,255,0.05)", border:"none", borderRadius:"14px", color: otp.join("").length===6 ? "white" : "rgba(255,255,255,0.3)", fontSize:"15px", fontWeight:700, cursor: otp.join("").length===6 ? "pointer" : "not-allowed", display:"flex", alignItems:"center", justifyContent:"center", gap:"8px", marginBottom:"12px" }}>
                  {isLoading ? "Verifying..." : "Verify & Login →"}
                </motion.button>
                <button onClick={() => otpMode === "auto" ? triggerAutoLogin() : handleSendOtp()}
                  style={{ width:"100%", background:"none", border:"none", color:"rgba(255,255,255,0.4)", fontSize:"13px", fontWeight:600, cursor:"pointer", padding:"8px" }}>
                  Didn't receive it? <span style={{ color:"#ea580c" }}>Resend Code</span>
                </button>
              </motion.div>
            )}

            {/* SUCCESS */}
            {screen === "success" && (
              <motion.div key="success" initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} style={{ textAlign:"center", padding:"40px 0" }}>
                <motion.div initial={{ scale:0 }} animate={{ scale:1 }} transition={{ type:"spring", stiffness:200, delay:0.1 }}
                  style={{ width:"72px", height:"72px", borderRadius:"20px", background:"linear-gradient(135deg,#10b981,#34d399)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px", fontSize:"36px", boxShadow:"0 8px 32px rgba(16,185,129,0.4)" }}>✅</motion.div>
                <h2 style={{ fontFamily:"'Syne',sans-serif", color:"white", fontSize:"28px", fontWeight:800, margin:"0 0 8px" }}>Login Successful!</h2>
                <p style={{ color:"rgba(255,255,255,0.4)", fontSize:"14px", margin:0 }}>Redirecting to your dashboard...</p>
              </motion.div>
            )}

          </AnimatePresence>
        </motion.div>

        <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.3 }}
          style={{ textAlign:"center", color:"rgba(255,255,255,0.2)", fontSize:"12px", marginTop:"24px" }}>
          Secured by OMS · All sessions encrypted
        </motion.p>
      </div>
    </div>
  );
}

