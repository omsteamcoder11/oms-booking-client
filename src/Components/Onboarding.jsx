import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle, AlertCircle, Sparkles, ShieldCheck, Mail,
  MapPin, Phone, Building2, MessageCircle, Link2, Image as ImageIcon,
  Loader2, Globe, Package, KeyRound, Zap
} from "lucide-react";

export default function Onboarding({ email: propEmail }) {
  const [form, setForm] = useState({
    name: "", phone: "", whatsapp: "", business_name: "",
    services: "", products: "", logo_url: "", address: "",
    reference_websites: "", media_links: "",
  });

  const getEmailFromUrl = () => {
    const params = new URLSearchParams(window.location.search);
    return params.get("email") || "";
  };

  const [email, setEmail] = useState(() => propEmail || getEmailFromUrl() || "");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpVerified, setOtpVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAutoLogging, setIsAutoLogging] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [completed, setCompleted] = useState(false);
  const otpRefs = useRef([]);

  // "idle" | "login_otp_verify" | "email_otp_email" | "email_otp_verify"
  const [authStep, setAuthStep] = useState("idle");

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
  const totalSteps = Object.keys(form).length;
  const filledFields = Object.values(form).filter((v) => v && String(v).trim() !== "").length;
  const progress = totalSteps > 0 ? Math.round((filledFields / totalSteps) * 100) : 0;
  const updateForm = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const loadUserIntoForm = (user) => {
    if (!user) return;
    setForm({
      name: user.name || "", phone: user.phone || "", whatsapp: user.whatsapp || "",
      business_name: user.business_name || "", services: user.services || "",
      products: user.products || "", logo_url: user.logo_url || "",
      address: user.address || "", reference_websites: user.reference_websites || "",
      media_links: user.media_links || "",
    });
  };

  // Silent token check on mount
  useEffect(() => {
    const tryAutoLogin = async () => {
      const token = localStorage.getItem("authToken");
      const savedEmail = localStorage.getItem("authEmail");
      if (!token || !savedEmail) { setIsAutoLogging(false); return; }
      try {
        const res = await fetch(`${API_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const d = await res.json();
          setEmail(savedEmail);
          loadUserIntoForm(d.user);
          setOtpVerified(true);
        }
      } catch {
        localStorage.removeItem("authToken");
        localStorage.removeItem("authEmail");
      } finally {
        setIsAutoLogging(false);
      }
    };
    tryAutoLogin();
  }, []);

  // ─────────────────────────────────────────────────────────────────────────
  // BUTTON 1 — Auto Login
  // Uses saved token → loads user data → goes straight to form.
  // ─────────────────────────────────────────────────────────────────────────
  const handleAutoLogin = async () => {
    setIsLoading(true); setError("");
    try {
      const token = localStorage.getItem("authToken");
      const savedEmail = localStorage.getItem("authEmail");
      if (token && savedEmail) {
        const res = await fetch(`${API_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const d = await res.json();
          setEmail(savedEmail);
          loadUserIntoForm(d.user);
        }
      }
    } catch {
      // silent — still go to form
    } finally {
      setIsLoading(false);
      setOtpVerified(true);
    }
  };

  // ─────────────────────────────────────────────────────────────────────────
  // BUTTON 2 — Login with Login OTP
  // Gets email from URL ?email= (payment record) → sends OTP → shows OTP boxes
  // ─────────────────────────────────────────────────────────────────────────
  const handleLoginOtp = async () => {
    setError(""); setSuccess("");
    const targetEmail = getEmailFromUrl() || propEmail || localStorage.getItem("authEmail") || "";
    if (!targetEmail) {
      setError("Email not found. Please use Login with Email OTP instead.");
      return;
    }
    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail }),
      });
      if (res.ok) {
        setEmail(targetEmail);
        setSuccess(`OTP sent to ${targetEmail}`);
        setAuthStep("login_otp_verify");
        setOtp(["", "", "", "", "", ""]);
        setTimeout(() => otpRefs.current[0]?.focus(), 150);
      } else {
        const data = await res.json();
        setError(data.error || "Failed to send OTP. Please try again.");
      }
    } catch { setError("Network error. Please try again."); }
    finally { setIsLoading(false); }
  };

  // ─────────────────────────────────────────────────────────────────────────
  // BUTTON 3 — Login with Email OTP
  // User manually types their email → OTP sent → OTP screen → form.
  // ─────────────────────────────────────────────────────────────────────────
  const handleSendEmailOtp = async () => {
    if (!email) { setError("Please enter your email address"); return; }
    setIsLoading(true); setError(""); setSuccess("");
    try {
      const res = await fetch(`${API_URL}/api/auth/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setSuccess(`OTP sent to ${email}`);
        setAuthStep("email_otp_verify");
        setOtp(["", "", "", "", "", ""]);
        setTimeout(() => otpRefs.current[0]?.focus(), 150);
      } else {
        const data = await res.json();
        setError(data.error || "Failed to send OTP. Please try again.");
      }
    } catch { setError("Network error. Please try again."); }
    finally { setIsLoading(false); }
  };

  // ── OTP Verify (shared for both OTP flows) ────────────────────────────────
  const handleVerifyOtp = async (otpString) => {
    const code = otpString || otp.join("");
    if (code.length !== 6) return;
    setIsLoading(true); setError("");
    try {
      const res = await fetch(`${API_URL}/api/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: code }),
      });
      const data = await res.json();
      if (res.ok && data.login) {
        localStorage.setItem("authToken", data.token);
        localStorage.setItem("authEmail", email);
        loadUserIntoForm(data.user);
        setOtpVerified(true);
      } else {
        setError(data.error || "Invalid OTP. Try again.");
        setOtp(["", "", "", "", "", ""]);
        setTimeout(() => otpRefs.current[0]?.focus(), 100);
      }
    } catch { setError("Verification failed."); }
    finally { setIsLoading(false); }
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp]; newOtp[index] = value; setOtp(newOtp);
    if (value !== "" && index < 5) otpRefs.current[index + 1]?.focus();
    if (newOtp.join("").length === 6 && !newOtp.includes("")) handleVerifyOtp(newOtp.join(""));
  };
  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) otpRefs.current[index - 1]?.focus();
  };
  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    const newOtp = [...otp];
    pasted.split("").forEach((ch, i) => { if (i < 6) newOtp[i] = ch; });
    setOtp(newOtp);
    otpRefs.current[Math.min(pasted.length, 5)]?.focus();
    if (pasted.length === 6) handleVerifyOtp(pasted);
  };

  const resetToIdle = () => {
    setAuthStep("idle"); setOtp(["","","","","",""]); setError(""); setSuccess("");
  };

  // ── Auto-save ─────────────────────────────────────────────────────────────
  const saveProfile = useCallback(async (finalize = false) => {
    if (!otpVerified) return;
    try {
      setSaving(true);
      const token = localStorage.getItem("authToken");
      const res = await fetch(`${API_URL}/api/auth/update-profile`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ email, ...form }),
      });
      if (res.ok) setLastSaved(new Date());
      if (finalize) { setCompleted(true); setTimeout(() => { window.location.href = "/"; }, 2500); }
    } catch (err) { console.error(err); }
    finally { setSaving(false); }
  }, [form, email, otpVerified, API_URL]);

  useEffect(() => {
    if (!otpVerified) return;
    const timer = setTimeout(() => saveProfile(false), 1500);
    return () => clearTimeout(timer);
  }, [form, otpVerified]);

  const inp = `w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 transition-all outline-none text-sm font-medium`;

  const OtpGrid = () => (
    <div className="flex gap-2" onPaste={handleOtpPaste}>
      {otp.map((digit, i) => (
        <input key={i} ref={(el) => (otpRefs.current[i] = el)} type="text" inputMode="numeric"
          maxLength={1} value={digit}
          onChange={(e) => handleOtpChange(i, e.target.value.replace(/\D/g, ""))}
          onKeyDown={(e) => handleOtpKeyDown(i, e)}
          className={`w-full aspect-square text-center border-2 rounded-xl text-lg font-black outline-none transition-all
            ${digit ? "border-orange-500 text-orange-600 bg-orange-50" : "border-gray-100 bg-white"}
            focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10`} />
      ))}
    </div>
  );

  // ── Splash loader ─────────────────────────────────────────────────────────
  if (isAutoLogging) return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center">
          <Loader2 size={24} className="text-white animate-spin" />
        </div>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Loading...</p>
      </motion.div>
    </div>
  );

  // ── AUTH VIEW ─────────────────────────────────────────────────────────────
  if (!otpVerified) return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 flex items-center justify-center p-5">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm bg-white rounded-3xl shadow-lg border border-gray-100 p-7">

        <AnimatePresence mode="wait">

          {/* ══ IDLE — 3 buttons ══ */}
          {authStep === "idle" && (
            <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
              <div>
                <h2 className="text-2xl font-black text-gray-900">Welcome</h2>
                <p className="text-xs text-gray-400 mt-1">Choose how you want to continue</p>
              </div>

              {/* ① Auto Login */}
              <button onClick={handleAutoLogin} disabled={isLoading}
                className="w-full py-4 rounded-xl font-black text-sm bg-orange-500 text-white hover:bg-orange-600 transition-all active:scale-[0.97] flex items-center justify-center gap-2 shadow-md shadow-orange-100 disabled:opacity-60">
                {isLoading ? <Loader2 size={15} className="animate-spin" /> : <Zap size={16} />}
                Auto Login
              </button>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-gray-100" />
                <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">or</span>
                <div className="flex-1 h-px bg-gray-100" />
              </div>

              {/* ② Login OTP — auto sends to payment email, shows OTP boxes immediately */}
              <button onClick={handleLoginOtp} disabled={isLoading}
                className="w-full py-4 rounded-xl font-black text-sm bg-gray-900 text-white hover:bg-gray-700 transition-all active:scale-[0.97] flex items-center justify-center gap-2 disabled:opacity-60">
                {isLoading ? <Loader2 size={15} className="animate-spin" /> : <KeyRound size={16} />}
                Login with Login OTP
              </button>

              {/* ③ Email OTP — user types email */}
              <button onClick={() => { setError(""); setSuccess(""); setAuthStep("email_otp_email"); }}
                className="w-full py-4 rounded-xl font-black text-sm bg-white text-gray-900 border-2 border-gray-200 hover:border-orange-400 hover:bg-orange-50 transition-all active:scale-[0.97] flex items-center justify-center gap-2">
                <Mail size={16} /> Login with Email OTP
              </button>

              {error && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="flex items-center gap-2 px-3 py-2.5 bg-red-50 border border-red-100 rounded-xl text-red-500 text-[11px] font-bold">
                  <AlertCircle size={12} /> {error}
                </motion.p>
              )}
            </motion.div>
          )}

          {/* ══ LOGIN OTP VERIFY — OTP boxes, email auto-sent from payment record ══ */}
          {authStep === "login_otp_verify" && (
            <motion.div key="login_otp_verify" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <div>
                <button onClick={resetToIdle} className="text-[11px] font-bold text-gray-400 mb-3 flex items-center gap-1 hover:text-orange-500 transition-colors">← Back</button>
                <h2 className="text-2xl font-black text-gray-900">Enter OTP</h2>
                <p className="text-xs text-gray-400 mt-1">OTP sent to <span className="font-bold text-gray-700">{email}</span></p>
              </div>
              <AnimatePresence>
                {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex items-center gap-2 px-3 py-2.5 bg-red-50 border border-red-100 rounded-xl text-red-500 text-[11px] font-bold">
                  <AlertCircle size={12} /> {error}</motion.p>}
                {success && !error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex items-center gap-2 px-3 py-2.5 bg-green-50 border border-green-100 rounded-xl text-green-600 text-[11px] font-bold">
                  <CheckCircle size={12} /> {success}</motion.p>}
              </AnimatePresence>
              <OtpGrid />
              {isLoading && (
                <div className="flex items-center justify-center gap-2 text-orange-500 text-xs font-bold">
                  <Loader2 size={12} className="animate-spin" /> Verifying...
                </div>
              )}
              <button onClick={handleLoginOtp} disabled={isLoading}
                className="w-full py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-500 hover:bg-gray-50 transition-all">
                Resend OTP
              </button>
            </motion.div>
          )}

          {/* ══ EMAIL OTP — enter email manually ══ */}
          {authStep === "email_otp_email" && (
            <motion.div key="email_otp_email" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <div>
                <button onClick={resetToIdle} className="text-[11px] font-bold text-gray-400 mb-3 flex items-center gap-1 hover:text-orange-500 transition-colors">← Back</button>
                <h2 className="text-2xl font-black text-gray-900">Enter Your Email</h2>
                <p className="text-xs text-gray-400 mt-1">We'll send an OTP to your email</p>
              </div>
              <AnimatePresence>
                {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex items-center gap-2 px-3 py-2.5 bg-red-50 border border-red-100 rounded-xl text-red-500 text-[11px] font-bold">
                  <AlertCircle size={12} /> {error}</motion.p>}
              </AnimatePresence>
              <input type="email" placeholder="name@company.com" value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendEmailOtp()}
                className={inp} autoFocus />
              <button onClick={handleSendEmailOtp} disabled={isLoading || !email}
                className="w-full py-3.5 rounded-xl font-black text-sm bg-gray-900 text-white hover:bg-gray-700 disabled:opacity-40 transition-all active:scale-[0.97] flex items-center justify-center gap-2">
                {isLoading ? <><Loader2 size={14} className="animate-spin" /> Sending...</> : <><Mail size={15} /> Send OTP</>}
              </button>
            </motion.div>
          )}

          {/* ══ EMAIL OTP VERIFY ══ */}
          {authStep === "email_otp_verify" && (
            <motion.div key="email_otp_verify" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <div>
                <button onClick={() => { setAuthStep("email_otp_email"); setOtp(["","","","","",""]); setError(""); }}
                  className="text-[11px] font-bold text-gray-400 mb-3 flex items-center gap-1 hover:text-orange-500 transition-colors">← Back</button>
                <h2 className="text-2xl font-black text-gray-900">Enter OTP</h2>
                <p className="text-xs text-gray-400 mt-1">OTP sent to <span className="font-bold text-gray-700">{email}</span></p>
              </div>
              <AnimatePresence>
                {error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex items-center gap-2 px-3 py-2.5 bg-red-50 border border-red-100 rounded-xl text-red-500 text-[11px] font-bold">
                  <AlertCircle size={12} /> {error}</motion.p>}
                {success && !error && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex items-center gap-2 px-3 py-2.5 bg-green-50 border border-green-100 rounded-xl text-green-600 text-[11px] font-bold">
                  <CheckCircle size={12} /> {success}</motion.p>}
              </AnimatePresence>
              <OtpGrid />
              {isLoading && (
                <div className="flex items-center justify-center gap-2 text-orange-500 text-xs font-bold">
                  <Loader2 size={12} className="animate-spin" /> Verifying...
                </div>
              )}
              <button onClick={handleSendEmailOtp} disabled={isLoading}
                className="w-full py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-500 hover:bg-gray-50 transition-all">
                Resend OTP
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </motion.div>
    </div>
  );

  // ── BUSINESS FORM ─────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-16">
      <div className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-gray-100 px-4 py-3 flex justify-between items-center">
        <div>
          <h2 className="font-black text-gray-900 text-sm">Business Setup</h2>
          {email && <p className="text-[10px] text-gray-400">{email}</p>}
        </div>
        <div className="flex items-center gap-2">
          <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <motion.div className="h-full bg-orange-500 rounded-full" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} />
          </div>
          <span className="text-orange-600 font-black text-sm">{progress}%</span>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 pt-5">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className={`bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden ${completed ? "opacity-20 blur-md pointer-events-none" : ""}`}>

          <div className="bg-gray-900 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center">
                <Sparkles size={14} className="text-white" />
              </div>
              <p className="text-white font-black text-sm">Build Your Profile</p>
            </div>
            <span className="text-orange-400 font-black text-sm">{progress}%</span>
          </div>

          <div className="p-5 space-y-4">
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5 flex items-center gap-1"><Building2 size={10} /> Business Name</label>
              <input className={inp} value={form.business_name} onChange={(e) => updateForm("business_name", e.target.value)} placeholder="Acme Inc." />
            </div>
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5 flex items-center gap-1"><ShieldCheck size={10} /> Contact Person Name</label>
              <input className={inp} value={form.name} onChange={(e) => updateForm("name", e.target.value)} placeholder="Your full name" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5 flex items-center gap-1"><Phone size={10} /> Phone</label>
                <input className={inp} value={form.phone} onChange={(e) => updateForm("phone", e.target.value)} placeholder="+91 98765..." />
              </div>
              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5 flex items-center gap-1"><MessageCircle size={10} /> WhatsApp</label>
                <input className={inp} value={form.whatsapp} onChange={(e) => updateForm("whatsapp", e.target.value)} placeholder="+91 98765..." />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5 flex items-center gap-1"><Sparkles size={10} /> Services</label>
              <textarea className={`${inp} h-24 resize-none`} value={form.services} onChange={(e) => updateForm("services", e.target.value)} placeholder="Describe your services..." />
            </div>
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5 flex items-center gap-1"><Package size={10} /> Products</label>
              <textarea className={`${inp} h-24 resize-none`} value={form.products} onChange={(e) => updateForm("products", e.target.value)} placeholder="List your products..." />
            </div>
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5 flex items-center gap-1"><ImageIcon size={10} /> Logo URL</label>
              <input className={inp} value={form.logo_url} onChange={(e) => updateForm("logo_url", e.target.value)} placeholder="https://your-logo.com/logo.png" />
            </div>
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5 flex items-center gap-1"><MapPin size={10} /> Address</label>
              <input className={inp} value={form.address} onChange={(e) => updateForm("address", e.target.value)} placeholder="123 Street, City..." />
            </div>
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5 flex items-center gap-1"><Globe size={10} /> Reference Website</label>
              <input className={inp} value={form.reference_websites} onChange={(e) => updateForm("reference_websites", e.target.value)} placeholder="https://example.com" />
            </div>
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-wider mb-1.5 flex items-center gap-1"><Link2 size={10} /> Media / Images Link</label>
              <input className={inp} value={form.media_links} onChange={(e) => updateForm("media_links", e.target.value)} placeholder="Google Drive / Dropbox link" />
            </div>

            <button onClick={() => saveProfile(true)} disabled={saving}
              className="w-full py-4 mt-2 rounded-2xl font-black text-sm uppercase tracking-widest bg-gray-900 text-white hover:bg-orange-500 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
              {saving ? <><Loader2 size={15} className="animate-spin" /> Saving...</> : "✓ Finish & Save Profile"}
            </button>

            {lastSaved && <p className="text-[10px] text-gray-400 text-center">✓ Auto-saved at {lastSaved.toLocaleTimeString()}</p>}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {completed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="fixed inset-0 bg-white/95 flex items-center justify-center z-[100] backdrop-blur-xl text-center p-6">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-green-500" size={48} />
              </div>
              <h2 className="text-3xl font-black text-gray-900">All Set!</h2>
              <p className="text-gray-500 mt-2">Your business profile has been saved.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}