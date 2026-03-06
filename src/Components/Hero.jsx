"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Phone, Send, Loader2, CheckCircle2, Zap, CheckCircle } from "lucide-react";

const BOT_TOKEN = "8276240197:AAHelGiS4a412B1SKG_A12k96lIPkREZFEo";
const CHAT_ID = "8200133972";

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

const InputField = ({ label, placeholder, icon: Icon, name, value, onChange }) => {
  const [isFocused, setIsFocused] = useState(false);
  return (
    <div className="mb-4 relative w-full text-left">
      <label className="block mb-1.5 text-[9px] font-black uppercase tracking-[0.3em] text-slate-400">
        {label}
      </label>
      <div className={`flex items-center gap-3 px-3.5 py-2.5 bg-slate-50 rounded-xl border-2 border-orange-500 transition-all duration-300 relative overflow-hidden ${
        isFocused ? "shadow-[0_0_10px_rgba(249,115,22,0.35)]" : ""
      }`}>
        <Icon size={15} className="text-orange-500 shrink-0" />
        <input
          name={name}
          value={value}
          onChange={onChange}
          required
          placeholder={placeholder}
          className="w-full bg-transparent outline-none text-sm text-slate-900 font-bold placeholder:text-slate-300"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        <motion.span
          initial={{ width: 0 }}
          animate={{ width: isFocused ? "100%" : 0 }}
          transition={{ duration: 0.4 }}
          className="absolute bottom-0 left-0 h-[2px] bg-orange-500 rounded"
        />
      </div>
    </div>
  );
};

const FEATURES = [
  "1 Free Domain", "10 Page Hosting", "Business Email", "Live Chat",
  "Social Media", "Unlimited Bandwidth", "Responsive Website",
  "Payment Gateway", "24/7 Support", "Unlimited Media",
];

export default function HeroSection() {
  const [formData, setFormData] = useState({ fullName: "", phoneNumber: "" });
  const [status, setStatus] = useState("idle");
  const { hours, minutes, seconds } = useCountdown(12);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    const message = `🚀 *New Inquiry*\n\n👤 *Name:* ${formData.fullName}\n📞 *Phone:* ${formData.phoneNumber}`;
    try {
      const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: CHAT_ID, text: message, parse_mode: "Markdown" }),
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ fullName: "", phoneNumber: "" });
        setTimeout(() => setStatus("idle"), 4000);
      } else { setStatus("error"); setTimeout(() => setStatus("idle"), 4000); }
    } catch { setStatus("error"); setTimeout(() => setStatus("idle"), 4000); }
  };

  return (
    <div className="relative bg-[#FDFDFD] text-slate-900 font-sans overflow-hidden">
      <section className="pt-16 md:pt-20 pb-6 md:pb-10 px-4 md:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-4 md:gap-8 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-[2px] bg-orange-500 rounded-full" />
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-600">Innovation First</span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-none tracking-tighter text-slate-950 mb-3 uppercase">
              Building <br />
              <span className="text-orange-600 italic">Reliable</span> <br />
              Systems.
            </h1>

            {/* Tagline */}
            <p className="text-slate-600 text-xs md:text-sm max-w-sm border-l-4 border-orange-500/50 pl-4 mb-4">
              We design and build scalable software for organizations that prioritize{" "}
              <span className="text-slate-900 font-bold">stability</span>.
            </p>

            {/* COMPACT PACKAGE STRIP */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              {/* Price + Countdown */}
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

              {/* Feature chips */}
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

          {/* RIGHT — FORM CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-sm md:max-w-md">
              <div className="bg-white rounded-3xl p-6 md:p-8 shadow-[0_20px_60px_-10px_rgba(249,115,22,0.2)] border border-slate-100">
                <div className="mb-5">
                  <h3 className="text-xl md:text-2xl font-black tracking-tighter text-slate-950 uppercase italic">
                    Get in touch
                  </h3>
                  <div className="h-1 w-10 bg-orange-500 mt-1.5 rounded-full" />
                </div>

                <form onSubmit={handleSubmit}>
                  <InputField label="Full Name" name="fullName" placeholder="John Doe" icon={User} value={formData.fullName} onChange={handleChange} />
                  <InputField label="Phone Number" name="phoneNumber" placeholder="+1 (000) 000-0000" icon={Phone} value={formData.phoneNumber} onChange={handleChange} />

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className={`w-full py-3.5 rounded-xl text-white text-[10px] font-black tracking-[0.25em] uppercase flex items-center justify-center gap-2 transition-all mt-1 ${
                      status === "success" ? "bg-green-600" :
                      status === "error" ? "bg-red-600" :
                      "bg-slate-950 hover:bg-orange-600"
                    }`}
                  >
                    {status === "loading" ? <Loader2 className="animate-spin" size={16} /> :
                     status === "success" ? <><CheckCircle2 size={16} /> Sent!</> :
                     status === "error" ? "Try Again" :
                     <><Send size={14} /> Send Proposal</>}
                  </button>
                </form>
              </div>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}