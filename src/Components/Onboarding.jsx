import React, { useState, useRef, useCallback, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2, MapPin, Globe, Phone, Check,
  CheckCircle2, Zap, Star, ArrowRight, ArrowDown,
  Sparkles, Shield, Rocket, Package, Loader2,
  Cloud, Mail, Image,
  BadgeCheck, Flame, Trophy
} from "lucide-react";

// ── CONFIG ────────────────────────────────────────────────────
const API_BASE = "http://localhost:3000/api/auth/onboarding";
const API_URL  = "http://localhost:3000";

// ── ICON / COLOR MAPS for DB packages ────────────────────────
const iconMap  = {
  "Startup Pack":  <Rocket size={22} />,
  "Growth Pro":    <Flame  size={22} />,
  "Elite Digital": <Trophy size={22} />,
};
const colorMap = {
  "Startup Pack":  "#38bdf8",
  "Growth Pro":    "#f97316",
  "Elite Digital": "#a78bfa",
};
const badgeMap = {
  "Growth Pro":    "MOST POPULAR",
  "Elite Digital": "BEST VALUE",
};

function getSessionId() {
  let sid = sessionStorage.getItem("oms_sid");
  if (!sid) {
    sid = "sid_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
    sessionStorage.setItem("oms_sid", sid);
  }
  return sid;
}

// ── DEFAULT EXPORT ────────────────────────────────────────────
export default function Onboarding() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const emailFromUrl = searchParams.get("email") || "";

  const [profile, setProfile] = useState({
    business_name: "", address: "", whatsapp: "", email: emailFromUrl,
    logo_url: "", reference_sites: "", products_services: "",
  });

  // ✅ Packages loaded from DB (not hardcoded)
  const [packages, setPackages] = useState([]);
  const [packagesLoading, setPackagesLoading] = useState(true);

  const [activePlan, setActivePlan] = useState(null);
  const [hoveredPlan, setHoveredPlan] = useState(null);
  const [saveStatus, setSaveStatus] = useState("idle");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [step, setStep] = useState(1);
  const packagesRef = useRef(null);
  const debounceRef = useRef(null);
  const sessionId = useRef(getSessionId());

  // ── Redirect if no email ──
  useEffect(() => {
    if (!emailFromUrl) navigate("/login");
  }, [emailFromUrl, navigate]);

  // ✅ Fetch packages from DB on load
  useEffect(() => {
    fetch(`${API_URL}/api/products`)
      .then(res => res.json())
      .then(data => {
        const formatted = data.map(p => ({
          id: p.id,
          name: p.name,
          tagline: p.description || "",
          price: Number(p.price),
          original_price: Number(p.original_price),
          category: p.category,
          badge: badgeMap[p.name] || null,
          color: colorMap[p.name] || "#f97316",
          dark: "#0c4a6e",
          icon: iconMap[p.name] || <Rocket size={22} />,
          features: Array.isArray(p.features)
            ? p.features
            : (p.features || "").split(",").map(f => f.trim()).filter(Boolean),
        }));
        // Sort by price ascending
        formatted.sort((a, b) => a.price - b.price);
        setPackages(formatted);
      })
      .catch(() => {})
      .finally(() => setPackagesLoading(false));
  }, []);

  // ── Auto Save ──
  const autoSave = useCallback(async (profileData, planData) => {
    if (!emailFromUrl) return;
    setSaveStatus("saving");
    try {
      const res = await fetch(`${API_BASE}/save`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          session_id: sessionId.current, email: emailFromUrl, ...profileData,
          selected_plan: planData?.name || null,
          plan_price: planData?.price || null,
          plan_category: planData?.category || null,
        }),
      });
      if (res.ok) {
        setSaveStatus("saved");
        setTimeout(() => setSaveStatus("idle"), 2500);
      } else {
        setSaveStatus("idle");
      }
    } catch {
      setSaveStatus("idle");
    }
  }, [emailFromUrl]);


// Helper to calculate Completed / Pending status
const getCompletionStatus = (profile) => {
  const requiredFields = [
    'business_name',
    'logo_url',
    'products_services',
    'address',
    'whatsapp',
    'reference_sites',
  ];

  return requiredFields.every(f => {
    const val = profile[f];
    if (!val) return false;
    if (typeof val === 'string') return val.trim() !== '';
    if (Array.isArray(val)) return val.length > 0;
    return true;
  }) ? 'completed' : 'pending';
};

  // ── Update Profile (saves every keystroke after 500ms) ──
  // ── Update Profile (saves every keystroke after 500ms) ──
const updateProfile = (key, value) => {
  const updated = { ...profile, [key]: value };
  setProfile(updated);
  clearTimeout(debounceRef.current);
  debounceRef.current = setTimeout(() => autoSave(updated, activePlan), 500);
};

  const handleSelectPlan = (plan) => {
    setActivePlan(plan);
    autoSave(profile, plan);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToPackages = () => {
    setStep(2);
    setTimeout(() => packagesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
  };

  // ── Submit ──
  const handleSubmit = async () => {
    if (!profile.business_name) {
      setSubmitError("Please enter your business name.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (!activePlan) {
      setSubmitError("Please select a plan below before submitting.");
      scrollToPackages();
      return;
    }
    setSubmitError("");
    setSubmitting(true);
    try {
      await fetch(`${API_BASE}/save`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          session_id: sessionId.current, email: emailFromUrl, ...profile,
          selected_plan: activePlan.name, plan_price: activePlan.price,
          plan_category: activePlan.category, submitted: true,
        }),
      });
    } catch { }
    setSubmitting(false);
    setSubmitted(true);
  };

  const pct = Math.round((1 - (activePlan?.price || 0) / (activePlan?.original_price || 1)) * 100);

  if (!emailFromUrl) return null;

  // ── THANK YOU SCREEN ──────────────────────────────────────────
  if (submitted) {
    return (
      <div style={{ minHeight: "100vh", background: "#060b14", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;700&display=swap');
          * { font-family: 'DM Sans', sans-serif; }
          .syne { font-family: 'Syne', sans-serif; }
        `}</style>
        <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "10%", left: "50%", transform: "translateX(-50%)", width: "60vw", height: "60vw", borderRadius: "50%", background: "radial-gradient(circle,rgba(249,115,22,0.08) 0%,transparent 65%)" }} />
          <div style={{ position: "absolute", bottom: "-20%", right: "-10%", width: "50vw", height: "50vw", borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 65%)" }} />
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
          style={{ textAlign: "center", maxWidth: 560, position: "relative", zIndex: 10, color: "#e2e8f0" }}>

          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring", stiffness: 180 }}
            style={{ width: 96, height: 96, borderRadius: "50%", background: "rgba(34,197,94,0.1)", border: "2px solid rgba(34,197,94,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 28px" }}>
            <CheckCircle2 size={48} style={{ color: "#22c55e" }} />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
           {/* const status = getCompletionStatus(profile); */}

<div style={{
  display: "inline-flex",
  alignItems: "center",
  gap: 5,
  marginTop: 8,
  background: status === 'completed' ? "rgba(34,197,94,0.1)" : "rgba(250,204,21,0.1)",
  border: `1px solid ${status === 'completed' ? "#16a34a" : "#f59e0b"}`,
  padding: "3px 10px",
  borderRadius: 999
}}>
  <BadgeCheck size={10} style={{ color: status === 'completed' ? "#4ade80" : "#f59e0b" }} />
  <span style={{
    fontSize: 9,
    fontWeight: 700,
    color: status === 'completed' ? "#4ade80" : "#f59e0b",
    textTransform: "uppercase",
    letterSpacing: "0.15em"
  }}>
    {status === 'completed' ? "Completed" : "Pending"}
  </span>
</div>

            <h1 className="syne" style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 800, color: "#fff", lineHeight: 1.1, letterSpacing: "-0.03em", marginBottom: 16 }}>
              You're All Set,<br />
              <span style={{ background: "linear-gradient(135deg,#f97316,#fb923c,#fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                {profile.business_name || "Welcome"}!
              </span>
            </h1>

            <p style={{ color: "#64748b", fontSize: 15, lineHeight: 1.8, maxWidth: 420, margin: "0 auto 32px" }}>
              Our team has received your details and will reach out on{" "}
              <strong style={{ color: "#fb923c" }}>{profile.whatsapp || emailFromUrl}</strong>{" "}
              within <strong style={{ color: "#fff" }}>24 hours</strong> to get started.
            </p>
          </motion.div>

          {activePlan && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${activePlan.color}40`, borderRadius: 24, padding: "20px 28px", marginBottom: 28, textAlign: "left" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                <div>
                  <p style={{ fontSize: 9, color: "#64748b", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 4 }}>Selected Plan</p>
                  <p style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 800, color: activePlan.color }}>{activePlan.name}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontFamily: "'Syne',sans-serif", fontSize: 28, fontWeight: 800, color: "#fff" }}>₹{activePlan.price.toLocaleString()}</p>
                  <p style={{ fontSize: 11, color: "#64748b", textDecoration: "line-through" }}>₹{activePlan.original_price.toLocaleString()}</p>
                </div>
              </div>
            </motion.div>
          )}

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <button onClick={() => navigate("/")}
              style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 28px", borderRadius: 14, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
              ← Back to Home
            </button>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  // ── MAIN PAGE ─────────────────────────────────────────────────
  return (
    <div className="min-h-screen font-sans" style={{ background: "#060b14", color: "#e2e8f0" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;700&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        h1,h2,h3,.syne { font-family: 'Syne', sans-serif; }
        .glass { background: rgba(255,255,255,0.03); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.06); }
        .glow-orange { box-shadow: 0 0 40px rgba(249,115,22,0.15); }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #060b14; } ::-webkit-scrollbar-thumb { background: #f97316; border-radius: 4px; }
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
      `}</style>

      {/* Background */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-20%", left: "-10%", width: "60vw", height: "60vw", borderRadius: "50%", background: "radial-gradient(circle, rgba(249,115,22,0.07) 0%, transparent 65%)" }} />
        <div style={{ position: "absolute", bottom: "-20%", right: "-10%", width: "50vw", height: "50vw", borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 65%)" }} />
      </div>

      {/* Save Toast */}
      <AnimatePresence>
        {saveStatus === "saved" && (
          <motion.div initial={{ opacity: 0, y: -20, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }} exit={{ opacity: 0, y: -20, x: "-50%" }}
            style={{ position: "fixed", top: 20, left: "50%", zIndex: 100, display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", borderRadius: 999, fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", background: "#052e16", border: "1px solid #16a34a", color: "#4ade80" }}>
            <Cloud size={12} /> Auto-saved to Admin
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 sm:px-6 md:px-10">

        {/* TOP NAV */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#f97316", boxShadow: "0 0 12px #f97316" }} />
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.25em", color: "#64748b", textTransform: "uppercase" }}>OMS Client Portal</span>
          </div>
          {emailFromUrl && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.2)", padding: "6px 14px", borderRadius: 999 }}>
              <Mail size={11} style={{ color: "#f97316" }} />
              <span style={{ fontSize: 10, fontWeight: 700, color: "#fb923c", letterSpacing: "0.1em" }}>{emailFromUrl}</span>
            </div>
          )}
        </motion.div>

        {/* HERO */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }} className="text-center mb-16">
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.2)", padding: "6px 18px", borderRadius: 999, marginBottom: 20 }}>
            <Sparkles size={11} style={{ color: "#f97316" }} />
            <span style={{ fontSize: 9, fontWeight: 800, color: "#fb923c", letterSpacing: "0.3em", textTransform: "uppercase" }}>Welcome — Let's Build Something Great</span>
          </div>
          <h1 className="syne" style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 800, color: "#fff", lineHeight: 1.1, letterSpacing: "-0.03em", marginBottom: 16 }}>
            Tell Us About<br />
            <span style={{ background: "linear-gradient(135deg,#f97316,#fb923c,#fbbf24)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Your Business
            </span>
          </h1>
          <p style={{ color: "#64748b", fontSize: 14, maxWidth: 480, margin: "0 auto" }}>
            Fill in your details below. Everything saves automatically — then submit when ready.
          </p>
        </motion.div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-20">

          {/* LEFT — FORM */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-5 glass rounded-[2rem] p-6 sm:p-8">

            <div className="mb-8">
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(249,115,22,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: "#f97316" }}>01</span>
                </div>
                <span style={{ fontSize: 10, fontWeight: 700, color: "#f97316", letterSpacing: "0.2em", textTransform: "uppercase" }}>Business Details</span>
              </div>
              <h2 className="syne" style={{ fontSize: 22, fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>Your Profile Setup</h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <GInput label="Business Name *" icon={<Building2 />} value={profile.business_name} onChange={v => updateProfile("business_name", v)} />
              <GInput label="WhatsApp / Call" icon={<Phone />} value={profile.whatsapp} onChange={v => updateProfile("whatsapp", v)} />
              <GInput label="Full Address" icon={<MapPin />} value={profile.address} onChange={v => updateProfile("address", v)} />
              <GInput label="Reference Website" icon={<Globe />} value={profile.reference_sites} onChange={v => updateProfile("reference_sites", v)} />

              {/* ── Logo Upload ── */}
              <div>
                <label style={{ display: "block", fontSize: 9, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 8 }}>Logo / Image</label>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: "12px 16px" }}>
                    <span style={{ color: "#f97316", flexShrink: 0, display: "flex" }}><Image size={16} /></span>
                    <input
                      type="file"
                      accept="image/*"
                      style={{ background: "transparent", flex: 1, color: "#fff", fontWeight: 500, fontSize: 13, outline: "none", border: "none", cursor: "pointer" }}
                      onChange={e => {
                        const file = e.target.files[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => updateProfile("logo_url", reader.result);
                        reader.readAsDataURL(file);
                      }}
                    />
                  </div>
                  {profile.logo_url && profile.logo_url.startsWith("data:") && (
                    <img src={profile.logo_url} alt="preview" style={{ width: 60, height: 60, borderRadius: 12, objectFit: "cover", border: "2px solid rgba(249,115,22,0.4)" }} />
                  )}
                  <input
                    placeholder="Or paste image URL..."
                    value={profile.logo_url.startsWith("data:") ? "" : profile.logo_url}
                    onChange={e => updateProfile("logo_url", e.target.value)}
                    style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: "12px 16px", color: "#fff", fontSize: 13, outline: "none" }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: 9, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 8 }}>
                  Products &amp; Services
                </label>
                <textarea
                  style={{ width: "100%", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 16, padding: "14px 16px", color: "#fff", fontSize: 13, fontWeight: 500, outline: "none", resize: "none", height: 96, transition: "border-color 0.2s", boxSizing: "border-box" }}
                  placeholder="Describe your core offerings, products, and services..."
                  value={profile.products_services}
                  onChange={e => updateProfile("products_services", e.target.value)}
                  onFocus={e => e.target.style.borderColor = "rgba(249,115,22,0.5)"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.06)"}
                />
              </div>
            </div>

            <motion.button whileTap={{ scale: 0.97 }} onClick={scrollToPackages}
              style={{ width: "100%", marginTop: 24, padding: "16px 24px", borderRadius: 16, fontWeight: 800, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.15em", background: "linear-gradient(135deg,#f97316,#ea580c)", color: "#fff", boxShadow: "0 12px 40px rgba(249,115,22,0.35)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, minHeight: 54 }}>
              <ArrowDown size={16} /> Step 02 — Choose Your Plan
            </motion.button>
          </motion.div>

          {/* RIGHT — LIVE PREVIEW */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-5">

            {/* Profile Card */}
            <div className="glass rounded-[2rem] p-6 sm:p-7 relative overflow-hidden">
              <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, borderRadius: "50%", background: "radial-gradient(circle,rgba(249,115,22,0.12) 0%,transparent 70%)" }} />
              <div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 16, flexWrap: "wrap", position: "relative", zIndex: 1 }}>
                <div style={{ position: "relative", flexShrink: 0 }}>
                  {profile.logo_url ? (
                    <img src={profile.logo_url} alt="logo"
                      style={{ width: 72, height: 72, borderRadius: 18, objectFit: "cover", border: "2px solid rgba(249,115,22,0.5)", padding: 3, background: "#0f172a" }}
                      onError={e => { e.target.style.display = "none"; }} />
                  ) : (
                    <div style={{ width: 72, height: 72, borderRadius: 18, background: "rgba(249,115,22,0.1)", border: "2px solid rgba(249,115,22,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Building2 size={28} style={{ color: "rgba(249,115,22,0.5)" }} />
                    </div>
                  )}
                  <div style={{ position: "absolute", bottom: -3, right: -3, width: 16, height: 16, borderRadius: "50%", background: "#22c55e", border: "3px solid #060b14" }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 className="syne" style={{ fontSize: 22, fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {profile.business_name || "Your Business Name"}
                  </h3>
                  <p style={{ fontSize: 12, color: "#64748b", display: "flex", alignItems: "center", gap: 6, marginTop: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    <MapPin size={11} style={{ color: "#f97316", flexShrink: 0 }} />
                    {profile.address || "Address will appear here"}
                  </p>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 5, marginTop: 8, background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)", padding: "3px 10px", borderRadius: 999 }}>
                    <BadgeCheck size={10} style={{ color: "#4ade80" }} />
                    <span style={{ fontSize: 9, fontWeight: 700, color: "#4ade80", textTransform: "uppercase", letterSpacing: "0.15em" }}>Active Profile</span>
                  </div>
                </div>
                {activePlan && (
                  <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: "right", flexShrink: 0 }}>
                    <p style={{ fontSize: 9, color: "#64748b", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em" }}>Selected Plan</p>
                    <p style={{ fontWeight: 800, fontSize: 15, color: activePlan.color, fontFamily: "Syne,sans-serif" }}>{activePlan.name}</p>
                    <p style={{ fontSize: 20, fontWeight: 800, color: "#fff", fontFamily: "Syne,sans-serif" }}>₹{activePlan.price.toLocaleString()}</p>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Contact + Services row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass rounded-[1.5rem] p-5">
                <p style={{ fontSize: 9, fontWeight: 700, color: "#f97316", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 14 }}>Contact Info</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <InfoRow icon={<Phone size={13} />} label="WhatsApp" value={profile.whatsapp} />
                  <InfoRow icon={<Globe size={13} />} label="Website" value={profile.reference_sites} />
                  <InfoRow icon={<MapPin size={13} />} label="Address" value={profile.address} />
                  <InfoRow icon={<Mail size={13} />} label="Email" value={emailFromUrl} />
                </div>
              </div>

              <div className="glass rounded-[1.5rem] p-5">
                <p style={{ fontSize: 9, fontWeight: 700, color: "#f97316", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 14 }}>Products &amp; Services</p>
                {profile.products_services ? (
                  <p style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.7, borderLeft: "2px solid rgba(249,115,22,0.3)", paddingLeft: 12 }}>
                    {profile.products_services}
                  </p>
                ) : (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#334155" }}>
                    <Package size={15} />
                    <p style={{ fontSize: 11, fontStyle: "italic" }}>Fill in the form to see your services here</p>
                  </div>
                )}
              </div>
            </div>

            {/* Selected Plan Detail */}
            <AnimatePresence>
              {activePlan ? (
                <motion.div key="plan" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
                  style={{ borderRadius: "1.8rem", overflow: "hidden", border: `1px solid ${activePlan.color}40`, background: "rgba(0,0,0,0.4)", boxShadow: `0 0 60px ${activePlan.color}20` }}>
                  <div style={{ height: 3, background: `linear-gradient(90deg,${activePlan.color},${activePlan.color}88)` }} />
                  <div style={{ padding: "24px 28px" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
                      <div>
                        <p style={{ fontSize: 9, fontWeight: 700, color: activePlan.color, textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 4 }}>✦ Your Selected Plan</p>
                        <h3 className="syne" style={{ fontSize: 22, fontWeight: 800, color: "#fff" }}>{activePlan.name}</h3>
                      </div>
                      <div style={{ width: 48, height: 48, borderRadius: 14, background: `${activePlan.color}18`, display: "flex", alignItems: "center", justifyContent: "center", color: activePlan.color }}>{activePlan.icon}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
                      <span className="syne" style={{ fontSize: 36, fontWeight: 800, color: "#fff", letterSpacing: "-0.04em" }}>₹{activePlan.price.toLocaleString()}</span>
                      <span style={{ color: "#475569", fontSize: 13, textDecoration: "line-through", marginBottom: 6 }}>₹{activePlan.original_price.toLocaleString()}</span>
                      <span style={{ fontSize: 12, fontWeight: 800, color: activePlan.color, marginBottom: 6 }}>{pct}% OFF</span>
                    </div>
                    <div style={{ height: 1, background: "rgba(255,255,255,0.05)", marginBottom: 16 }} />
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                      {activePlan.features.map(f => (
                        <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(0,0,0,0.3)", padding: "10px 14px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.04)" }}>
                          <div style={{ width: 18, height: 18, borderRadius: "50%", background: `${activePlan.color}20`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <Check size={10} style={{ color: activePlan.color }} />
                          </div>
                          <span style={{ fontSize: 12, color: "#cbd5e1", fontWeight: 500 }}>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="noplan" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  onClick={scrollToPackages}
                  style={{ border: "1.5px dashed rgba(249,115,22,0.2)", borderRadius: "1.8rem", padding: 32, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, cursor: "pointer", transition: "border-color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(249,115,22,0.5)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(249,115,22,0.2)"}
                >
                  <div style={{ width: 52, height: 52, borderRadius: 16, background: "rgba(249,115,22,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#f97316" }}><Package size={24} /></div>
                  <p className="syne" style={{ color: "#fff", fontWeight: 700, fontSize: 14, textTransform: "uppercase", letterSpacing: "0.1em" }}>No Plan Selected Yet</p>
                  <p style={{ color: "#475569", fontSize: 12 }}>Scroll down to pick your perfect package</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#f97316", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", marginTop: 4 }}>
                    View Packages <ArrowDown size={13} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error */}
            <AnimatePresence>
              {submitError && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 14, padding: "14px 18px", color: "#f87171", fontSize: 13, fontWeight: 600, textAlign: "center" }}>
                  ⚠️ {submitError}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <motion.button whileTap={{ scale: 0.97 }} onClick={handleSubmit} disabled={submitting}
              style={{ width: "100%", padding: "18px 24px", borderRadius: 18, fontWeight: 800, fontSize: 15, textTransform: "uppercase", letterSpacing: "0.15em", background: "linear-gradient(135deg,#22c55e,#16a34a)", color: "#fff", boxShadow: "0 16px 48px rgba(34,197,94,0.3)", border: "none", cursor: submitting ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, minHeight: 62, opacity: submitting ? 0.75 : 1, fontFamily: "'Syne',sans-serif" }}>
              {submitting
                ? <><Loader2 size={20} style={{ animation: "spin 1s linear infinite" }} /> Submitting...</>
                : <><CheckCircle2 size={20} /> Submit My Details</>
              }
            </motion.button>
            <p style={{ textAlign: "center", fontSize: 11, color: "#374151", marginTop: -8 }}>
              Our team will contact you within 24 hours after submission
            </p>

          </motion.div>
        </div>

        {/* ══ PACKAGES SECTION ══ */}
        <div ref={packagesRef} style={{ scrollMarginTop: 24 }}>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.2)", padding: "6px 18px", borderRadius: 999, marginBottom: 16 }}>
              <span style={{ fontSize: 9, fontWeight: 800, color: "#fb923c", letterSpacing: "0.3em", textTransform: "uppercase" }}>Step 02 — Select Your Plan</span>
            </div>
            <h2 className="syne" style={{ fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 12 }}>
              Choose Your<br />
              <span style={{ background: "linear-gradient(135deg,#f97316,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Power Plan
              </span>
            </h2>
            <p style={{ color: "#64748b", fontSize: 13, maxWidth: 400, margin: "0 auto" }}>
              Every plan is built for results. Pick the one that matches your ambition.
            </p>
          </motion.div>

          {/* ✅ Package Cards — loaded from DB */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24, alignItems: "stretch" }}>
            {packagesLoading ? (
              <div style={{ gridColumn: "1/-1", textAlign: "center", padding: 60, color: "#64748b" }}>
                <Loader2 size={32} style={{ animation: "spin 1s linear infinite", margin: "0 auto 12px", display: "block" }} />
                <p style={{ fontSize: 13 }}>Loading packages...</p>
              </div>
            ) : packages.map((plan, i) => {
              const isSel = activePlan?.id === plan.id;
              const isHov = hoveredPlan === plan.id;
              const disc = Math.round((1 - plan.price / plan.original_price) * 100);
              return (
                <motion.div key={plan.id}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
                  onHoverStart={() => setHoveredPlan(plan.id)} onHoverEnd={() => setHoveredPlan(null)}
                  style={{ position: "relative", display: "flex", flexDirection: "column" }}
                >
                  {plan.badge && (
                    <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", zIndex: 20 }}>
                      <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 2.5 }}
                        style={{ background: plan.color, color: "#000", fontSize: 8, fontWeight: 900, letterSpacing: "0.2em", padding: "4px 16px", borderRadius: 999, whiteSpace: "nowrap", boxShadow: `0 0 20px ${plan.color}70`, fontFamily: "Syne,sans-serif" }}>
                        ✦ {plan.badge}
                      </motion.div>
                    </div>
                  )}

                  <motion.div
                    animate={{
                      boxShadow: isSel ? `0 0 0 2px ${plan.color}, 0 30px 80px ${plan.color}30`
                        : isHov ? `0 0 0 1px ${plan.color}60, 0 20px 60px ${plan.color}15`
                          : "0 0 0 1px rgba(255,255,255,0.06), 0 4px 24px rgba(0,0,0,0.4)"
                    }}
                    transition={{ duration: 0.3 }}
                    style={{ flex: 1, display: "flex", flexDirection: "column", borderRadius: "1.8rem", overflow: "hidden", background: "rgba(255,255,255,0.02)", backdropFilter: "blur(20px)", cursor: "pointer", position: "relative" }}
                    onClick={() => handleSelectPlan(plan)}
                  >
                    <div style={{ height: 3, background: `linear-gradient(90deg,${plan.color},${plan.color}66)` }} />
                    <motion.div animate={{ opacity: isSel || isHov ? 1 : 0 }} transition={{ duration: 0.4 }}
                      style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 70% 35% at 50% 0%, ${plan.color}12 0%, transparent 70%)`, pointerEvents: "none" }} />

                    <div style={{ padding: "24px 26px", display: "flex", flexDirection: "column", flex: 1, position: "relative", zIndex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                        <div style={{ width: 46, height: 46, borderRadius: 14, background: `${plan.color}18`, display: "flex", alignItems: "center", justifyContent: "center", color: plan.color }}>{plan.icon}</div>
                        <span style={{ fontSize: 8, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.2em", padding: "4px 12px", borderRadius: 999, background: `${plan.color}15`, color: plan.color }}>{plan.category}</span>
                      </div>

                      <h3 className="syne" style={{ fontSize: 22, fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", lineHeight: 1.1 }}>{plan.name}</h3>
                      <p style={{ fontSize: 11, color: "#64748b", marginTop: 4, marginBottom: 20 }}>{plan.tagline}</p>

                      <div style={{ marginBottom: 16 }}>
                        <div style={{ display: "flex", alignItems: "flex-end", gap: 10, flexWrap: "wrap" }}>
                          <span className="syne" style={{ fontSize: 38, fontWeight: 800, color: "#fff", letterSpacing: "-0.04em", lineHeight: 1 }}>
                            ₹{plan.price.toLocaleString()}
                          </span>
                          <div style={{ marginBottom: 4 }}>
                            <span style={{ color: "#374151", fontSize: 12, textDecoration: "line-through", display: "block" }}>₹{plan.original_price.toLocaleString()}</span>
                            <span style={{ fontSize: 10, fontWeight: 800, color: plan.color, textTransform: "uppercase" }}>{disc}% OFF</span>
                          </div>
                        </div>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 10, padding: "4px 12px", borderRadius: 999, background: `${plan.color}10`, border: `1px solid ${plan.color}25`, color: plan.color, fontSize: 9, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                          <Shield size={9} /> Save ₹{(plan.original_price - plan.price).toLocaleString()}
                        </div>
                      </div>

                      <div style={{ height: 1, background: "rgba(255,255,255,0.05)", marginBottom: 16 }} />

                      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10, flex: 1, marginBottom: 20 }}>
                        {plan.features.map((f, fi) => (
                          <motion.li key={f} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 + fi * 0.08 }}
                            style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "#94a3b8" }}>
                            <div style={{ width: 18, height: 18, borderRadius: "50%", background: `${plan.color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                              <Check size={10} style={{ color: plan.color }} />
                            </div>
                            {f}
                          </motion.li>
                        ))}
                      </ul>

                      <motion.button whileTap={{ scale: 0.97 }}
                        style={{
                          width: "100%", padding: "14px 20px", borderRadius: 14, fontWeight: 800, fontSize: 12, textTransform: "uppercase",
                          letterSpacing: "0.15em", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                          gap: 8, minHeight: 50, transition: "all 0.3s", fontFamily: "Syne,sans-serif",
                          ...(isSel
                            ? { background: plan.color, color: "#000", boxShadow: `0 10px 40px ${plan.color}50` }
                            : { background: `${plan.color}12`, color: plan.color, border: `1.5px solid ${plan.color}30` })
                        }}>
                        <AnimatePresence mode="wait">
                          {isSel
                            ? <motion.span key="s" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} style={{ display: "flex", alignItems: "center", gap: 8 }}><CheckCircle2 size={16} /> Selected ↑</motion.span>
                            : <motion.span key="g" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} style={{ display: "flex", alignItems: "center", gap: 8 }}>Get Started <ArrowRight size={15} /></motion.span>
                          }
                        </AnimatePresence>
                      </motion.button>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Trust Strip */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
            style={{ marginTop: 48, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 32 }}>
            {[
              { icon: <Shield size={13} />, t: "Secure & Transparent" },
              { icon: <Zap size={13} />, t: "Fast Delivery" },
              { icon: <Star size={13} />, t: "100% Satisfaction" },
              { icon: <CheckCircle2 size={13} />, t: "No Hidden Costs" }
            ].map(x => (
              <div key={x.t} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", color: "#374151" }}>
                <span style={{ color: "#f97316" }}>{x.icon}</span>{x.t}
              </div>
            ))}
          </motion.div>

          {/* Bottom Submit */}
          <div style={{ marginTop: 56, textAlign: "center" }}>
            <motion.button whileTap={{ scale: 0.97 }} onClick={handleSubmit} disabled={submitting}
              style={{ padding: "18px 56px", borderRadius: 18, fontWeight: 800, fontSize: 15, textTransform: "uppercase", letterSpacing: "0.15em", background: "linear-gradient(135deg,#22c55e,#16a34a)", color: "#fff", boxShadow: "0 16px 48px rgba(34,197,94,0.3)", border: "none", cursor: submitting ? "not-allowed" : "pointer", display: "inline-flex", alignItems: "center", gap: 10, opacity: submitting ? 0.75 : 1, fontFamily: "'Syne',sans-serif" }}>
              {submitting
                ? <><Loader2 size={18} style={{ animation: "spin 1s linear infinite" }} /> Submitting...</>
                : <><CheckCircle2 size={18} /> Submit &amp; Get Started</>
              }
            </motion.button>
            <p style={{ fontSize: 11, color: "#374151", marginTop: 12 }}>Our team will contact you within 24 hours</p>
          </div>

        </div>
      </div>
    </div>
  );
}

// ── SHARED SUB COMPONENTS ─────────────────────────────────────
function GInput({ label, icon, value, onChange }) {
  return (
    <div>
      <label style={{ display: "block", fontSize: 9, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 8 }}>{label}</label>
      <div style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: "12px 16px", transition: "border-color 0.2s" }}
        onFocusCapture={e => e.currentTarget.style.borderColor = "rgba(249,115,22,0.4)"}
        onBlurCapture={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"}>
        <span style={{ color: "#f97316", flexShrink: 0, display: "flex" }}>
          {React.isValidElement(icon) ? React.cloneElement(icon, { size: 16 }) : icon}
        </span>
        <input style={{ background: "transparent", flex: 1, color: "#fff", fontWeight: 500, fontSize: 13, outline: "none", border: "none", minWidth: 0 }}
          placeholder={`Enter ${label}...`} value={value} onChange={e => onChange(e.target.value)} />
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", background: "rgba(0,0,0,0.2)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.04)" }}>
      <span style={{ color: "#f97316", flexShrink: 0, display: "flex" }}>{icon}</span>
      <div style={{ minWidth: 0 }}>
        <p style={{ fontSize: 8, fontWeight: 700, color: "#374151", textTransform: "uppercase", letterSpacing: "0.15em" }}>{label}</p>
        <p style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{value || "Not provided"}</p>
      </div>
    </div>
  );
}