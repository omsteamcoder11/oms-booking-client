"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Phone, Send, Loader2, CheckCircle2 } from "lucide-react";

/* ================= TELEGRAM CONFIG ================= */
const BOT_TOKEN = "8276240197:AAHelGiS4a412B1SKG_A12k96lIPkREZFEo";
const CHAT_ID = "8200133972";

/* ================= INPUT COMPONENT ================= */
const InputField = ({ label, placeholder, icon: Icon, name, value, onChange }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="mb-6 relative w-full text-left">
      <label className="block mb-2 text-[10px] md:text-[12px] font-black uppercase tracking-[0.3em] text-slate-400">
        {label}
      </label>
      <div
        className={`flex items-center gap-3 md:gap-4 px-4 md:px-5 py-3 md:py-4 bg-slate-50 rounded-2xl
          border-2 border-orange-500 transition-all duration-300 relative overflow-hidden
          ${isFocused ? "shadow-[0_0_12px_rgba(249,115,22,0.4)]" : ""}`}
      >
        <Icon size={18} className="text-orange-500" />
        <input
          name={name}
          value={value}
          onChange={onChange}
          required
          placeholder={placeholder}
          className="w-full bg-transparent outline-none text-sm md:text-base text-slate-900 font-bold placeholder:text-slate-300"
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

/* ================= HERO SECTION ================= */
export default function HeroSection() {
  const [formData, setFormData] = useState({ fullName: "", phoneNumber: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    const message = `🚀 *New Inquiry*\n\n👤 *Name:* ${formData.fullName}\n📞 *Phone:* ${formData.phoneNumber}`;

    try {
      const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: "Markdown",
        }),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ fullName: "", phoneNumber: "" });
        setTimeout(() => setStatus("idle"), 4000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch (err) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <div className="relative bg-[#FDFDFD] text-slate-900 font-sans overflow-hidden min-h-screen">
      {/* FIX: Increased pt-24 (mobile) and pt-32 (desktop) to ensure content 
        clears a sticky or fixed header without being hidden.
      */}
      <section className="relative pt-24 md:pt-32 pb-12 md:pb-20 flex items-start justify-center min-h-screen">
        <div className="container relative mx-auto px-4 md:px-6 lg:px-12">
          
          {/* Changed items-center to items-start to keep elements at the top of the viewport */}
          <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-8 md:gap-16 items-start">
            
            {/* LEFT CONTENT */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.8 }}
              className="lg:pt-6" 
            >
              <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
                <span className="w-6 md:w-8 h-[2px] bg-orange-500 rounded-full" />
                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-orange-600">Innovation First</span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] font-black leading-none tracking-tighter text-slate-950 mb-6 uppercase">
                Building <br /> <span className="text-orange-600 italic">Reliable</span> <br /> Systems.
              </h1>
              <p className="text-slate-700 text-base md:text-lg max-w-md border-l-4 border-orange-500/50 pl-6 md:pl-8">
                We design and build scalable software for organizations that prioritize <span className="text-slate-900 font-bold">stability</span>.
              </p>
            </motion.div>

            {/* RIGHT FORM CARD */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.3, duration: 0.8 }} 
              className="flex justify-center lg:justify-end mt-4 lg:mt-0 relative z-30" 
            >
              <div className="relative w-full max-w-[90%] sm:max-w-[380px] md:max-w-[480px]">
                {/* The card will now sit high but clearly below the header 
                  thanks to the 'pt-32' on the section above.
                */}
                <div className="relative z-20 bg-white rounded-[2.5rem] md:rounded-[3rem] p-4 sm:p-6 md:p-12 shadow-[0_40px_120px_-20px_rgba(249,115,22,0.2)]">
                  <div className="mb-6 md:mb-10">
                    <h3 className="text-xl md:text-3xl font-black tracking-tighter text-slate-950 uppercase italic">Get in touch</h3>
                    <div className="h-1.5 w-12 bg-orange-500 mt-2 rounded-full" />
                  </div>

                  <form onSubmit={handleSubmit}>
                    <InputField 
                      label="Full Name" 
                      name="fullName"
                      placeholder="John Doe" 
                      icon={User} 
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                    <InputField 
                      label="Phone Number" 
                      name="phoneNumber"
                      placeholder="+1 (000) 000-0000" 
                      icon={Phone} 
                      value={formData.phoneNumber}
                      onChange={handleChange}
                    />

                    <button 
                      type="submit"
                      disabled={status === "loading"}
                      className={`w-full py-3 md:py-5 rounded-2xl text-white text-[11px] md:text-[12px] font-black tracking-[0.3em] uppercase flex items-center justify-center gap-3 transition-all ${
                        status === "success" ? "bg-green-600" : status === "error" ? "bg-red-600" : "bg-slate-950 hover:bg-orange-600"
                      }`}
                    >
                      {status === "loading" ? <Loader2 className="animate-spin" /> : 
                       status === "success" ? <CheckCircle2 size={18} /> : 
                       status === "error" ? "Try Again" : "Send Proposal"}
                      {status === "idle" && <Send size={18} />}
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}