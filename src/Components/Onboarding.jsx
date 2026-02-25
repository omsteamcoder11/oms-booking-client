import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mail, ArrowLeft, CheckCircle, AlertCircle, 
  Sparkles, ShieldCheck, Zap, Globe, MapPin, Phone, User, Building2,
  Wrench, Cloud, Package, MessageCircle, Link2, Image as ImageIcon 
} from "lucide-react";

export default function Onboarding({ email: propEmail }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    whatsapp: "",
    business_name: "",
    services: "",
    products: "",
    logo_url: "",
    address: "",
    reference_websites: "",
    media_links: "",
  });

  const [email, setEmail] = useState(propEmail || "");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [completed, setCompleted] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const totalSteps = Object.keys(form).length;
  const filledFields = Object.values(form).filter((v) => v && String(v).trim() !== "").length;
  const progress = totalSteps > 0 ? Math.round((filledFields / totalSteps) * 100) : 0;

  const updateForm = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp]; newOtp[index] = value; setOtp(newOtp);
    if (value !== "" && index < 5) {
      const next = document.getElementById(`otp-${index + 1}`);
      if (next) next.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prev = document.getElementById(`otp-${index - 1}`);
      if (prev) prev.focus();
    }
  };

  const handleSendOtp = async () => {
    if (!email) { setError("Please enter your email first"); return; }
    setIsLoading(true); setError("");
    try {
      const res = await fetch(`${API_URL}/api/auth/send-otp`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setOtpSent(true); setShowOtpInput(true);
        setSuccess("Code sent successfully");
      } else { setError("Failed to send code"); }
    } catch { setError("Network error"); }
    finally { setIsLoading(false); }
  };

  const handleVerifyOtp = async () => {
    const otpString = otp.join("");
    if (otpString.length !== 6) { setError("Enter full 6-digit code"); return; }
    setIsLoading(true); setError("");
    try {
      const res = await fetch(`${API_URL}/api/auth/verify-otp`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: otpString }),
      });
      const data = await res.json();
      if (res.ok && data.login) {
        localStorage.setItem("authToken", data.token);
        if (data.user) {
          setForm({
            name: data.user.name || "",
            phone: data.user.phone || "",
            whatsapp: data.user.whatsapp || "",
            business_name: data.user.business_name || "",
            services: data.user.services || "",
            products: data.user.products || "",
            logo_url: data.user.logo_url || "",
            address: data.user.address || "",
            reference_websites: data.user.reference_websites || "",
            media_links: data.user.media_links || "",
          });
        }
        setOtpVerified(true);
      } else {
        setError(data.error || "Invalid code");
        setOtp(["", "", "", "", "", ""]);
      }
    } catch { setError("Verification failed"); }
    finally { setIsLoading(false); }
  };

  const saveProfile = useCallback(async (finalize = false) => {
    if (!email || !otpVerified) return;
    try {
      setSaving(true);
      const token = localStorage.getItem("authToken");
      const res = await fetch(`${API_URL}/api/auth/update-profile`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ email, ...form }),
      });
      if (res.ok) setLastSaved(new Date());
      if (finalize) {
        setCompleted(true);
        setTimeout(() => { window.location.href = "/"; }, 2500);
      }
    } catch (err) { console.error(err); }
    finally { setSaving(false); }
  }, [form, email, otpVerified, API_URL]);

  useEffect(() => {
    if (!otpVerified || !email) return;
    const timer = setTimeout(() => saveProfile(false), 1500);
    return () => clearTimeout(timer);
  }, [form, otpVerified, email]);

  const inputClass = `
    w-full px-4 py-3 md:py-4 rounded-xl md:rounded-2xl bg-gray-50 border border-gray-200
    text-gray-900 placeholder-gray-400 focus:border-orange-500 
    focus:bg-white focus:ring-4 focus:ring-orange-500/10
    transition-all duration-300 outline-none text-sm md:text-base font-medium
  `;

  // --- AUTH VIEW ---
  if (!otpVerified) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-white flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }} 
          className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 bg-white/80 backdrop-blur-xl rounded-[2rem] md:rounded-[2.5rem] shadow-2xl shadow-orange-900/5 border border-white overflow-hidden"
        >
          {/* Left Branding Panel (Desktop Only) */}
          <div className="hidden lg:flex flex-col justify-between p-12 bg-gray-900 text-white relative">
            <div className="relative z-10">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck size={28} />
              </div>
              <h2 className="text-3xl font-black leading-tight text-white">Secure Business Onboarding.</h2>
              <p className="text-gray-400 mt-3">Start your digital transformation journey today.</p>
            </div>
            
            <div className="space-y-4 relative z-10">
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <Zap size={16} className="text-orange-500" /> Instant OTP Login
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <Cloud size={16} className="text-orange-500" /> Automated Sync
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="p-6 md:p-12 lg:p-16 flex flex-col justify-center">
            <div className="lg:hidden w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center mb-6 mx-auto">
                <ShieldCheck size={20} className="text-white" strokeWidth={1.5} />
            </div>

            <div className="text-center lg:text-left mb-8">
              <h3 className="text-2xl md:text-3xl font-black text-gray-900 leading-none">
                {!showOtpInput ? "Welcome" : "Verify It's You"}
              </h3>
              <p className="text-gray-400 text-xs md:text-sm mt-3">
                {!showOtpInput ? "Enter your email to get started" : `Check your inbox at ${email}`}
              </p>
            </div>

            <AnimatePresence mode="wait">
              {error && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-3 bg-red-50 text-red-600 rounded-xl flex items-center gap-2 text-[11px] font-bold border border-red-100">
                  <AlertCircle size={14} /> {error}
                </motion.div>
              )}
            </AnimatePresence>

            {!showOtpInput ? (
              <div className="space-y-4">
                <input type="email" placeholder="name@company.com" value={email} onChange={(e) => setEmail(e.target.value)} className={`${inputClass} !bg-white`} />
                <button onClick={handleSendOtp} disabled={isLoading || !email} className="w-full py-4 rounded-xl md:rounded-2xl font-black text-xs md:text-sm uppercase tracking-widest bg-gray-900 text-white hover:bg-orange-600 transition-all active:scale-[0.97]">
                  {isLoading ? "Sending..." : "Get Started"}
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex justify-between gap-2">
                  {otp.map((digit, i) => (
                    <input key={i} id={`otp-${i}`} type="text" maxLength={1} value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value.replace(/\D/g, ""))}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      className="w-full aspect-square text-center bg-white border-2 border-gray-100 rounded-xl text-lg font-black focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 transition-all outline-none" />
                  ))}
                </div>
                <div className="space-y-4">
                  <button onClick={handleVerifyOtp} disabled={isLoading || otp.join("").length !== 6} className="w-full py-4 rounded-xl md:rounded-2xl font-black text-xs md:text-sm uppercase tracking-widest bg-orange-500 text-white shadow-xl shadow-orange-100 transition-all active:scale-[0.97]">
                    {isLoading ? "Verifying..." : "Verify & Continue"}
                  </button>
                  <button onClick={() => setShowOtpInput(false)} className="w-full text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    Change Email
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  // --- MAIN FORM VIEW ---
  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-10">
      <div className="lg:hidden sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 p-4 flex justify-between items-center">
        <h2 className="font-bold text-gray-900">Business Setup</h2>
        <div className="flex items-center gap-2">
          <span className="text-orange-600 font-bold text-sm">{progress}%</span>
          <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-orange-500 transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 pt-4 md:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form Side */}
          <div className={`lg:col-span-7 bg-white rounded-3xl p-5 md:p-10 shadow-sm border border-gray-100 ${completed ? "opacity-20 blur-md pointer-events-none" : ""}`}>
            <div className="hidden lg:flex justify-between items-center mb-10">
              <h1 className="text-3xl font-black text-gray-900">Build Your Profile</h1>
              <div className="flex items-center gap-4 bg-gray-50 px-5 py-2 rounded-2xl border border-gray-100">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Progress</span>
                <span className="text-orange-600 font-black text-xl">{progress}%</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-1.5 ml-1 block">Legal Business Name</label>
                <div className="relative"><Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} strokeWidth={1.5} /><input className={`${inputClass} pl-11`} value={form.business_name} onChange={(e) => updateForm("business_name", e.target.value)} placeholder="Acme Inc." /></div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-1.5 ml-1 block">Contact Number</label>
                <div className="relative"><Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} strokeWidth={1.5} /><input className={`${inputClass} pl-11`} value={form.phone} onChange={(e) => updateForm("phone", e.target.value)} placeholder="+1 234..." /></div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-1.5 ml-1 block">WhatsApp Business</label>
                <div className="relative"><MessageCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} strokeWidth={1.5} /><input className={`${inputClass} pl-11`} value={form.whatsapp} onChange={(e) => updateForm("whatsapp", e.target.value)} placeholder="+1 234..." /></div>
              </div>

              <div className="md:col-span-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-1.5 ml-1 block">Service Offerings</label>
                <textarea className={`${inputClass} h-32 resize-none`} value={form.services} onChange={(e) => updateForm("services", e.target.value)} placeholder="What services do you provide?" />
              </div>

              <div className="md:col-span-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-1.5 ml-1 block">Physical Address</label>
                <div className="relative"><MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} strokeWidth={1.5} /><input className={`${inputClass} pl-11`} value={form.address} onChange={(e) => updateForm("address", e.target.value)} placeholder="123 Street, City..." /></div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-1.5 ml-1 block">Reference Web URL</label>
                <div className="relative"><Link2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} strokeWidth={1.5} /><input className={`${inputClass} pl-11`} value={form.reference_websites} onChange={(e) => updateForm("reference_websites", e.target.value)} placeholder="https://..." /></div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase mb-1.5 ml-1 block">Images Link (Cloud)</label>
                <div className="relative"><ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={16} strokeWidth={1.5} /><input className={`${inputClass} pl-11`} value={form.media_links} onChange={(e) => updateForm("media_links", e.target.value)} placeholder="Drive/Dropbox link" /></div>
              </div>
            </div>

            <button onClick={() => saveProfile(true)} disabled={saving} className="w-full py-5 mt-10 rounded-2xl font-black text-sm uppercase tracking-widest bg-gray-900 text-white hover:bg-orange-500 shadow-xl transition-all active:scale-[0.98]">
              {saving ? "Processing..." : "Finish & Save Profile"}
            </button>
            {lastSaved && <p className="text-[10px] text-gray-400 mt-4 text-center">Last synced: {lastSaved.toLocaleTimeString()}</p>}
          </div>

          {/* Desktop Preview Side */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="sticky top-10 space-y-4">
              <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600">
                    <Sparkles size={20} />
                  </div>
                  <h3 className="font-bold text-gray-900">Live Preview</h3>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-2xl flex items-center gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-xl font-black text-gray-300">
                      {form.business_name?.[0]?.toUpperCase() || "B"}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{form.business_name || "Business Name"}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase">{email}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-3 border border-gray-100 rounded-xl">
                      <p className="text-[9px] font-bold text-gray-400 mb-1 uppercase">Call</p>
                      <p className="text-xs font-bold text-gray-700 truncate">{form.phone || "---"}</p>
                    </div>
                    <div className="p-3 border border-gray-100 rounded-xl">
                      <p className="text-[9px] font-bold text-gray-400 mb-1 uppercase">WhatsApp</p>
                      <p className="text-xs font-bold text-green-600 truncate">{form.whatsapp || "---"}</p>
                    </div>
                  </div>

                  <div className="p-4 border border-dashed border-gray-200 rounded-2xl space-y-3">
                    <div>
                      <p className="text-[9px] font-bold text-gray-400 uppercase">Services</p>
                      <p className="text-xs text-gray-600 mt-1 line-clamp-2">{form.services || "Describe your services..."}</p>
                    </div>
                    <div className="pt-3 border-t border-gray-100">
                      <p className="text-[9px] font-bold text-gray-400 uppercase">Location</p>
                      <p className="text-xs text-gray-600 mt-1">{form.address || "Add business address..."}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {completed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-white/95 flex items-center justify-center z-[100] backdrop-blur-xl p-6 text-center">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
              <CheckCircle className="text-green-500 mx-auto mb-4" size={64} />
              <h2 className="text-3xl font-black text-gray-900">All Set!</h2>
              <p className="text-gray-500 mt-2">Your profile has been saved.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}