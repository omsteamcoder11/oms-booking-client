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

  const fieldClass = (name) =>
    `flex items-center gap-3 px-4 py-4 rounded-xl transition-all duration-200 ${
      focusedField === name
        ? "border-2 border-orange-500 shadow-[0_0_0_3px_rgba(249,115,22,0.3),0_4px_20px_rgba(0,0,0,0.4)]"
        : "border-2 border-transparent shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
    }`;

  const iconClass = (name) =>
    `shrink-0 transition-colors duration-200 ${
      focusedField === name ? "text-orange-500" : "text-slate-400"
    }`;

  return (
<div className="relative text-slate-900 font-sans overflow-hidden w-full" style={{ backgroundColor: "#ffffff", isolation: "isolate" }}>
      <section className="pt-16 md:pt-20 pb-6 md:pb-10 px-4 md:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-8 md:gap-12 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-[2px] bg-orange-500 rounded-full" />
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-600">Innovation First</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-none tracking-tighter text-slate-950 mb-3 uppercase">
              Building <br />
              <span className="text-orange-600 italic">Reliable</span> <br />
              Systems.
            </h1>

            <p className="text-slate-600 text-xs md:text-sm max-w-sm border-l-4 border-orange-500/50 pl-4 mb-4">
              We design and build scalable software for organizations that prioritize{" "}
              <span className="text-slate-900 font-bold">stability</span>.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <div className="flex items-center gap-2 flex-wrap mb-2.5">
                <div className="flex items-center gap-1.5 bg-slate-950 rounded-lg px-3 py-1.5">
                  <Zap size={10} className="text-orange-500" fill="currentColor" />
                  <span className="text-white font-black text-sm tracking-tight">₹7,800</span>
                  <span className="text-slate-500 text-[8px] font-bold uppercase">/ website</span>
                </div>
                <div className="flex items-center gap-1 bg-orange-600 rounded-lg px-3 py-1.5">
                  <span className="text-[8px] font-black uppercase tracking-wider text-white/80 mr-0.5">Ends in</span>
                  {[{ v: hours, l: "h" }, { v: minutes, l: "m" }, { v: seconds, l: "s" }].map(({ v, l }, i) => (
                    <React.Fragment key={l}>
                      {i > 0 && <span className="text-white/40 font-black text-xs">:</span>}
                      <span className="text-white font-black text-xs tabular-nums">
                        {String(v).padStart(2, "0")}<span className="text-[8px] text-white/70">{l}</span>
                      </span>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {FEATURES.map((f) => (
                  <div key={f} className="flex items-center gap-1 bg-slate-100 border border-slate-200 rounded-full px-2 py-0.5">
                    <CheckCircle size={8} className="text-orange-500 shrink-0" />
                    <span className="text-[8px] font-bold text-slate-600 uppercase tracking-wide">{f}</span>
                  </div>
                ))}
              </div>
              <p className="text-[8px] text-slate-400 font-semibold mt-1.5">
                GST 18% · Annual Renewal ₹3,000 · No hidden charges
              </p>
            </motion.div>
          </motion.div>

          {/* RIGHT — DARK FORM CARD */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex justify-center lg:justify-end"
            style={{ isolation: "isolate" }}
          >
            <div className="w-full max-w-sm md:max-w-md relative" style={{ zIndex: 10 }}>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-orange-500 text-white px-4 py-1.5 rounded-full shadow-lg shadow-orange-500/40"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                </span>
                <span className="text-[9px] font-black uppercase tracking-widest whitespace-nowrap">Limited Slots Available</span>
              </motion.div>

              {/* Main card */}
              <div
                className="relative rounded-3xl p-6 md:p-8"
                style={{
                  backgroundColor: "#000000",
                  border: "1.5px solid rgba(255,255,255,0.1)",
                  boxShadow: "0 32px 80px rgba(0,0,0,0.9)",
                  contain: "paint",
                  overflow: "hidden",
                  position: "relative",
                  zIndex: 2,
                }}
              >
                {/* Header */}
                <div className="relative mb-6">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-xl md:text-2xl font-black tracking-tighter text-white uppercase italic">
                      Get in Touch
                    </h3>
                    <div className="flex items-center gap-1 bg-orange-500/10 border border-orange-500/20 rounded-full px-2.5 py-1">
                      <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
                      <span className="text-[8px] font-black text-orange-400 uppercase tracking-wider">Free</span>
                    </div>
                  </div>
                  <div className="h-[2px] w-10 bg-orange-500 rounded-full" />
                  <p className="text-white/30 text-[10px] font-semibold mt-2 uppercase tracking-wider">
                    We'll reach out within 24 hours
                  </p>
                </div>

                {/* Form */}
                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-8 relative"
                    >
                      <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/20">
                        <CheckCircle2 className="text-green-400" size={32} />
                      </div>
                      <p className="text-white font-black uppercase text-base tracking-wide">We Got Your Details!</p>
                      <p className="text-white/40 text-xs mt-2">Our team will contact you shortly.</p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      className="relative space-y-4"
                    >
                      {/* Name field */}
                      <div>
                        <label className="block mb-1.5 text-[9px] font-black uppercase tracking-[0.3em] text-white/50">
                          Full Name
                        </label>
                        <div className={fieldClass("fullName")} style={{ backgroundColor: "#ffffff" }}>
                          <User size={15} className={iconClass("fullName")} />
                          <input
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                            placeholder="John Doe"
                            className="w-full bg-transparent outline-none text-sm text-slate-800 font-semibold placeholder:text-slate-500 placeholder:font-medium"
                            onFocus={() => setFocusedField("fullName")}
                            onBlur={() => setFocusedField(null)}
                          />
                        </div>
                      </div>

                      {/* Phone field */}
                      <div>
                        <label className="block mb-1.5 text-[9px] font-black uppercase tracking-[0.3em] text-white/50">
                          Phone Number
                        </label>
                        <div className={fieldClass("phoneNumber")} style={{ backgroundColor: "#ffffff" }}>
                          <Phone size={15} className={iconClass("phoneNumber")} />
                          <input
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            required
                            placeholder="+91 98765 43210"
                            className="w-full bg-transparent outline-none text-sm text-slate-800 font-semibold placeholder:text-slate-500 placeholder:font-medium"
                            onFocus={() => setFocusedField("phoneNumber")}
                            onBlur={() => setFocusedField(null)}
                          />
                        </div>
                      </div>

                      {/* Submit button */}
                      <motion.button
                        type="submit"
                        disabled={status === "loading"}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`relative w-full py-4 rounded-xl text-white text-[11px] font-black tracking-[0.25em] uppercase flex items-center justify-center gap-2 transition-all overflow-hidden mt-2 ${
                          status === "error" ? "bg-red-600" : "bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-500/30"
                        }`}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700" />
                        {status === "loading" ? (
                          <Loader2 className="animate-spin" size={16} />
                        ) : status === "error" ? (
                          "Try Again"
                        ) : (
                          <>
                            <Send size={14} />
                            Send Proposal
                            <ArrowRight size={14} className="ml-1" />
                          </>
                        )}
                      </motion.button>

                      <p className="text-center text-white/20 text-[9px] font-semibold uppercase tracking-wider">
                        🔒 Your info is 100% safe & private
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}