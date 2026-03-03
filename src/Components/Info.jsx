"use client";

import React, { useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Phone, Zap, CheckCircle2, Star } from "lucide-react";

export default function PremiumCompactCTA() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  // CONFIG: Put your WhatsApp number here (country code first, no +)
  const MY_WHATSAPP_NUMBER = "9677820979"; 

  /* Magnetic button physics */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const dx = useSpring(mouseX, { damping: 25, stiffness: 200 });
  const dy = useSpring(mouseY, { damping: 25, stiffness: 200 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - (rect.left + rect.width / 2)) * 0.35);
    mouseY.set((e.clientY - (rect.top + rect.height / 2)) * 0.35);
  };

  const resetMouse = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (phoneNumber.length > 5) {
      setIsSubmitted(true);
      
      // Construct WhatsApp URL with Phone only
      const message = encodeURIComponent(
        `Hi! I'd like to initiate a consultation. My contact is ${phoneNumber}.`
      );
      const whatsappUrl = `https://wa.me/${MY_WHATSAPP_NUMBER}?text=${message}`;
      
      // Open WhatsApp
      window.open(whatsappUrl, "_blank");

      // Reset after 4 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setPhoneNumber("");
      }, 4000);
    }
  };

  return (
    <section className="relative py-16 sm:py-24 md:py-32 px-4 overflow-hidden bg-[radial-gradient(circle_at_top,rgba(255,237,213,1),#ffffff_45%,#fff7ed)]">
      
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/5 via-transparent to-slate-950/10 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto">
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[90%] h-32 bg-black/20 blur-3xl rounded-full" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative bg-white/60 backdrop-blur-[24px] rounded-3xl border border-white/50 shadow-2xl p-8 sm:p-16 overflow-hidden text-center">
            
            <div className="flex justify-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                <Star size={10} className="text-orange-400 fill-orange-400" />
                Premium Engineering
              </div>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase italic tracking-tight text-slate-900 mb-6">
              Scale Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">Kingdom</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto mb-10 font-medium leading-relaxed">
              Ready to build high-performance software systems? 
              Enter your details below to start the consultation.
            </p>

            <form onSubmit={handleSubmit} className="max-w-md mx-auto relative z-10 space-y-4">
              
              {/* WhatsApp Input */}
              <div className="relative text-left">
                <Phone 
                  size={18} 
                  className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors duration-300 ${isFocused ? "text-orange-500" : "text-slate-400"}`} 
                />
                <input
                  type="tel"
                  required
                  value={phoneNumber}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Mobile Number"
                  className="w-full h-14 sm:h-16 pl-14 pr-6 rounded-2xl bg-white border border-slate-200 text-slate-900 font-bold text-lg outline-none focus:border-orange-500 shadow-sm transition-all"
                />
              </div>

              {/* Magnetic Submit Button */}
              <motion.div
                onMouseMove={handleMouseMove}
                onMouseLeave={resetMouse}
                style={{ x: dx, y: dy }}
                className="pt-4"
              >
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`h-14 sm:h-16 w-full rounded-2xl font-black uppercase tracking-widest text-[11px] flex items-center justify-center gap-3 shadow-xl transition-all duration-500 ${
                    isSubmitted ? "bg-green-600" : "bg-slate-900 hover:bg-orange-600"
                  } text-white`}
                >
                  {isSubmitted ? (
                    <>
                      <CheckCircle2 size={18} /> Request Received
                    </>
                  ) : (
                    <>
                      Initiate Consultation
                      <Zap size={16} className="text-orange-400 fill-orange-400" />
                    </>
                  )}
                </motion.button>
              </motion.div>
            </form>

            <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/40 pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}