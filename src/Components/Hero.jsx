"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Phone, Send, Loader2, CheckCircle2, Zap, CheckCircle, ArrowRight } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;
if (!API_URL) throw new Error("VITE_API_URL is not defined");

function useCountdown(targetHours = 12) {
  const [time, setTime] = useState(() => {
    const stored = localStorage.getItem("countdown_end");
    if (stored) return Math.max(0, parseInt(stored) - Date.now());
    const end = Date.now() + targetHours * 60 * 60 * 1000;
    localStorage.setItem("countdown_end", end.toString());
    return targetHours * 60 * 60 * 1000;
  });
  useEffect(() => {
    const interval = setInterval(() => {
      const stored = localStorage.getItem("countdown_end");
      setTime(Math.max(0, parseInt(stored) - Date.now()));
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return {
    hours: Math.floor(time / (1000 * 60 * 60)),
    minutes: Math.floor((time % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((time % (1000 * 60)) / 1000),
  };
}

const FEATURES = [
  "1 Free Domain", "10 Page Hosting", "Business Email", "Live Chat",
  "Social Media", "Unlimited Bandwidth", "Responsive Website",
  "Payment Gateway", "24/7 Support", "Unlimited Media",
];

export default function HeroSection() {
  const [formData, setFormData] = useState({ fullName: "", phoneNumber: "" });
  const [status, setStatus] = useState("idle");
  const [focusedField, setFocusedField] = useState(null);
  const { hours, minutes, seconds } = useCountdown(12);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch(`${API_URL}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ fullName: "", phoneNumber: "" });
        setTimeout(() => setStatus("idle"), 4000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <div style={{ backgroundColor: "#fff", minHeight: "calc(100dvh - 80px)", display: "flex", flexDirection: "column", justifyContent: "center" }}>

      <style>{`
        @keyframes ping {
          75%, 100% { transform: scale(2); opacity: 0; }
        }

        .hs-section {
          width: 100%;
          box-sizing: border-box;
          padding: 32px 16px 40px;
        }

        .hs-grid {
          display: flex;
          flex-direction: column;
          gap: 32px;
          max-width: 1200px;
          margin: 0 auto;
        }
        @media (min-width: 1024px) {
          .hs-section { padding: 40px 48px; }
          .hs-grid {
            display: grid !important;
            grid-template-columns: 1fr 1fr;
            gap: 48px;
            align-items: center;
          }
        }

        .hs-features {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
          margin-bottom: 6px;
        }

        .hs-input-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #fff;
          border-radius: 10px;
          padding: 12px 14px;
          transition: border-color 0.2s;
          width: 100%;
          box-sizing: border-box;
        }
        .hs-input {
          width: 100%;
          background: transparent;
          outline: none;
          border: none;
          font-size: 14px;
          font-weight: 600;
          color: #1e293b;
        }
        .hs-input::placeholder { color: #94a3b8; }

        .hs-btn {
          width: 100%;
          padding: 13px 24px;
          border-radius: 10px;
          color: #fff;
          font-size: 12px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-sizing: border-box;
        }
        .hs-btn:disabled { opacity: 0.7; cursor: not-allowed; }

        .hs-card {
          background: #000;
          border: 1.5px solid #2a2a2a;
          border-bottom: 4px solid #ea580c;
          border-radius: 18px;
          padding: 20px 18px 16px;
          width: 100%;
          box-sizing: border-box;
        }

        .hs-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
      `}</style>

      <section className="hs-section">
        <div className="hs-grid">

          {/* ══ LEFT — CONTENT ══ */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 8 }}>
              <span style={{ width: 18, height: 2, background: "#ea580c", borderRadius: 2, display: "block" }} />
              <span style={{ fontSize: 9, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.3em", color: "#ea580c" }}>
                Innovation First
              </span>
            </div>

            <h1 style={{
              fontSize: "clamp(32px, 7vw, 58px)",
              fontWeight: 900,
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
              textTransform: "uppercase",
              color: "#020617",
              marginBottom: 12,
            }}>
              Building <br />
              <span style={{ color: "#ea580c", fontStyle: "italic" }}>Reliable</span> <br />
              Systems.
            </h1>

            <p style={{
              fontSize: "clamp(11px, 1.5vw, 13px)",
              color: "#475569",
              borderLeft: "3px solid rgba(234,88,12,0.45)",
              paddingLeft: 10,
              marginBottom: 12,
              maxWidth: 340,
              lineHeight: 1.6,
            }}>
              We design and build scalable software for organizations that prioritize{" "}
              <strong style={{ color: "#0f172a" }}>stability</strong>.
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#0f172a", borderRadius: 8, padding: "6px 12px" }}>
                <Zap size={11} color="#ea580c" fill="#ea580c" />
                <span style={{ color: "#fff", fontWeight: 900, fontSize: 14, letterSpacing: "-0.02em" }}>₹7,800</span>
                <span style={{ color: "#64748b", fontSize: 9, fontWeight: 700, textTransform: "uppercase" }}>/website</span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 3, background: "#ea580c", borderRadius: 8, padding: "6px 11px" }}>
                <span style={{ fontSize: 9, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(255,255,255,0.8)", marginRight: 3 }}>Ends in</span>
                {[{ v: hours, l: "h" }, { v: minutes, l: "m" }, { v: seconds, l: "s" }].map(({ v, l }, i) => (
                  <React.Fragment key={l}>
                    {i > 0 && <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: 900, fontSize: 11 }}>:</span>}
                    <span style={{ color: "#fff", fontWeight: 900, fontSize: 12, fontVariantNumeric: "tabular-nums" }}>
                      {String(v).padStart(2, "0")}<span style={{ fontSize: 9, color: "rgba(255,255,255,0.65)" }}>{l}</span>
                    </span>
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="hs-features">
              {FEATURES.map((f) => (
                <div key={f} style={{
                  display: "flex", alignItems: "center", gap: 4,
                  background: "#f1f5f9", border: "1px solid #e2e8f0",
                  borderRadius: 999, padding: "3px 8px",
                }}>
                  <CheckCircle size={8} color="#ea580c" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 8, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                    {f}
                  </span>
                </div>
              ))}
            </div>

            <p style={{ fontSize: 9, color: "#94a3b8", fontWeight: 600, marginTop: 4 }}>
              GST 18% · Annual Renewal ₹3,000 · No hidden charges
            </p>
          </motion.div>

          {/* ══ RIGHT — FORM ══ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            style={{ width: "100%", position: "relative" }}
          >
            {/* Limited slots badge */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)",
                zIndex: 20, display: "flex", alignItems: "center", gap: 5,
                background: "#ea580c", padding: "4px 12px", borderRadius: 999, whiteSpace: "nowrap",
              }}
            >
              <span style={{ position: "relative", display: "flex", width: 6, height: 6 }}>
                <span style={{
                  position: "absolute", inset: 0, borderRadius: "50%", background: "#fff",
                  opacity: 0.75, animation: "ping 1.2s cubic-bezier(0,0,0.2,1) infinite",
                }} />
                <span style={{ position: "relative", width: 6, height: 6, borderRadius: "50%", background: "#fff" }} />
              </span>
              <span style={{ fontSize: 9, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.14em", color: "#fff" }}>
                Limited Slots
              </span>
            </motion.div>

            {/* Card */}
            <div className="hs-card">
              <div style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <h3 style={{ fontSize: 18, fontWeight: 900, letterSpacing: "-0.03em", color: "#fff", textTransform: "uppercase", fontStyle: "italic", margin: 0 }}>
                    Get in Touch
                  </h3>
                  <span style={{
                    fontSize: 9, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em",
                    background: "#ea580c", color: "#fff", padding: "4px 10px", borderRadius: 999,
                  }}>
                    Free
                  </span>
                </div>
                <div style={{ width: 28, height: 2, background: "#ea580c", borderRadius: 2, marginTop: 6 }} />
                <p style={{ fontSize: 9, color: "rgba(255,255,255,0.38)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.14em", marginTop: 4 }}>
                  Reply within 24 hours
                </p>
              </div>

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    style={{ textAlign: "center", padding: "20px 0" }}
                  >
                    <div style={{
                      width: 48, height: 48, borderRadius: "50%",
                      background: "#0f2a1a", border: "1px solid #1a4a2a",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      margin: "0 auto 10px",
                    }}>
                      <CheckCircle2 color="#4ade80" size={22} />
                    </div>
                    <p style={{ color: "#fff", fontWeight: 900, textTransform: "uppercase", fontSize: 14 }}>Got Your Details!</p>
                    <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, marginTop: 4 }}>We'll contact you shortly.</p>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} className="hs-form">

                    {/* Name */}
                    <div>
                      <label style={{ display: "block", fontSize: 9, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.25em", color: "rgba(255,255,255,0.45)", marginBottom: 6 }}>
                        Full Name
                      </label>
                      <div className="hs-input-wrap" style={{ border: focusedField === "fullName" ? "1.5px solid #ea580c" : "1.5px solid #e2e8f0" }}>
                        <User size={14} color={focusedField === "fullName" ? "#ea580c" : "#94a3b8"} style={{ flexShrink: 0 }} />
                        <input
                          className="hs-input"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          required
                          placeholder="John Doe"
                          onFocus={() => setFocusedField("fullName")}
                          onBlur={() => setFocusedField(null)}
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label style={{ display: "block", fontSize: 9, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.25em", color: "rgba(255,255,255,0.45)", marginBottom: 6 }}>
                        Phone Number
                      </label>
                      <div className="hs-input-wrap" style={{ border: focusedField === "phoneNumber" ? "1.5px solid #ea580c" : "1.5px solid #e2e8f0" }}>
                        <Phone size={14} color={focusedField === "phoneNumber" ? "#ea580c" : "#94a3b8"} style={{ flexShrink: 0 }} />
                        <input
                          className="hs-input"
                          name="phoneNumber"
                          value={formData.phoneNumber}
                          onChange={handleChange}
                          required
                          placeholder="+91 98765 43210"
                          onFocus={() => setFocusedField("phoneNumber")}
                          onBlur={() => setFocusedField(null)}
                        />
                      </div>
                    </div>

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      disabled={status === "loading"}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="hs-btn"
                      style={{ background: status === "error" ? "#dc2626" : "#ea580c" }}
                    >
                      {status === "loading" ? (
                        <Loader2 className="animate-spin" size={14} />
                      ) : status === "error" ? (
                        "Try Again"
                      ) : (
                        <>
                          <Send size={12} />
                          Send 
                          <ArrowRight size={12} />
                        </>
                      )}
                    </motion.button>

                    <p style={{ textAlign: "center", fontSize: 9, color: "rgba(255,255,255,0.28)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      🔒 100% safe & private
                    </p>

                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}