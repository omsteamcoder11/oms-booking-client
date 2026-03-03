"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { X, ArrowRight, Phone, ArrowLeft, ShieldCheck, Lock, EyeOff, Server, QrCode, Database } from "lucide-react";
import logo from "../assets/logo_transparent.png";

export default function Privacy() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 150) setHidden(true);
    else setHidden(false);
  });

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => setStep(1), 300);
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased selection:bg-orange-100 overflow-x-hidden">
      
      {/* --- HEADER --- */}
      <motion.header 
        variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        className="fixed top-0 left-0 right-0 z-[10000] h-16 md:h-24 flex items-center justify-between px-4 md:px-16 bg-slate-950 border-b border-white/5 shadow-2xl"
      >
        <div className="flex items-center gap-2 md:gap-4 cursor-pointer" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
          <img src={logo} alt="Logo" className="w-8 h-8 md:w-12 md:h-12 object-contain" />
          <h1 className="uppercase italic font-black text-white text-[14px] md:text-[26px] tracking-tighter">
            ORANGE <span className="text-orange-500">MEGA</span> SOFTWARE
          </h1>
        </div>
        <button onClick={() => setIsOpen(true)} className="px-5 py-2 md:px-8 bg-orange-600 rounded-full text-white font-black text-[10px] md:text-[12px] uppercase tracking-widest shadow-lg shadow-orange-600/40">
          Book 
        </button>
      </motion.header>

      {/* --- CONTENT --- */}
      <main className="pt-28 md:pt-48 pb-40 px-5 md:px-20 max-w-7xl mx-auto">
        <button 
          onClick={() => window.history.back()} 
          className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 hover:text-orange-600 transition-colors mb-12"
        >
          <ArrowLeft size={14} /> Return to Systems
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-slate-950 leading-[0.85]">
                Privacy <br /> <span className="text-orange-600 italic">Security.</span>
            </h2>
            <div className="h-2 w-16 bg-orange-600 rounded-full" />
            <div className="space-y-1">
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">Protocol: OMS-DATA-SAFE</p>
              <p className="text-slate-900 text-[10px] font-black uppercase tracking-[0.3em]">Security Audit: Passed 2026</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-12">
            <p className="text-slate-500 text-lg leading-relaxed font-medium italic border-l-2 border-orange-500 pl-6 py-2">
               At Orange Mega, data privacy isn't just a policy—it's hard-coded into our architecture. We prioritize absolute anonymity and end-to-end encryption.
            </p>

            <PrivacySection 
              icon={<Lock size={20} className="text-orange-600" />}
              title="1. Encryption Standards"
              desc="All client data packets are processed via AES-256 military-grade encryption. Data is encrypted at rest and in transit across our global node network."
            />

            <PrivacySection 
              icon={<Database size={20} className="text-orange-600" />}
              title="2. Data Minimization"
              desc="We strictly collect only the telemetry required for system optimization. We do not sell, trade, or leak business metrics to third-party marketing entities."
            />

            <PrivacySection 
              icon={<Server size={20} className="text-orange-600" />}
              title="3. Global Node Sovereignty"
              desc="Depending on your region (US, UK, or Dubai), your data resides on localized servers to comply with regional sovereignty laws and GDPR/CCPA frameworks."
            />

            <PrivacySection 
              icon={<EyeOff size={20} className="text-orange-600" />}
              title="4. Zero-Knowledge Architecture"
              desc="Our 'Deep Discovery' metrics are handled via automated scripts, ensuring that even our engineering leads have limited exposure to sensitive internal business financial data."
            />

            <div className="p-6 rounded-2xl bg-orange-50 border border-orange-100 space-y-2">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-orange-600 flex items-center gap-2">
                  <ShieldCheck size={14} /> Secure Operation
                </h4>
                <p className="text-[11px] text-slate-600 leading-relaxed uppercase tracking-wider font-bold">
                  Your session is currently protected by OMS-Firewall. No unauthorized logging is permitted.
                </p>
            </div>
          </div>
        </div>
      </main>

      {/* --- COMPACT FOOTER --- */}
      <footer className="fixed bottom-0 left-0 right-0 z-[9999] bg-white/80 backdrop-blur-xl border-t border-slate-100 py-3 px-6">
        <div className="w-full max-w-7xl mx-auto">
          <motion.a
            href="tel:+919XXXXXXXXX"
            animate={{ boxShadow: ["0 0 0 rgba(0,0,0,0)", "0 0 15px rgba(15,23,42,0.25)", "0 0 0 rgba(0,0,0,0)"] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-2 w-fit px-6 h-10 md:h-12 rounded-lg bg-slate-950 text-white text-[10px] md:text-xs font-black uppercase tracking-[0.15em] shadow-lg"
          >
            <Phone size={14} fill="currentColor" />
            Call 
          </motion.a>
        </div>
      </footer>

      {/* --- MODAL --- */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[10001] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={handleClose} className="absolute inset-0 bg-black/98 backdrop-blur-xl" />
            <motion.div layoutId="modal" className="relative w-full max-w-[380px] bg-[#0d0e12] border border-white/10 rounded-[2rem] p-8 shadow-2xl">
               <button onClick={handleClose} className="absolute top-5 right-5 text-white/20 hover:text-white transition-colors"><X size={20}/></button>
               {step === 1 ? (
                 <div className="space-y-6 text-white">
                    <h2 className="text-xl font-black italic uppercase tracking-tight">Project <span className="text-orange-500">Inquiry</span></h2>
                    <div className="space-y-4">
                        <input type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 p-3.5 rounded-xl text-white outline-none focus:border-orange-500 transition-all text-sm placeholder:text-white/20" />
                        <input type="tel" placeholder="Contact Number" className="w-full bg-white/5 border border-white/10 p-3.5 rounded-xl text-white outline-none focus:border-orange-500 transition-all text-sm placeholder:text-white/20" />
                        <button onClick={() => setStep(2)} className="w-full py-3.5 bg-orange-600 text-white font-black uppercase text-[11px] rounded-xl flex items-center justify-center gap-2">Verify & Next <ArrowRight size={14}/></button>
                    </div>
                 </div>
               ) : (
                 <div className="text-center space-y-6">
                    <h2 className="text-lg font-black italic text-white uppercase tracking-tight">Secure <span className="text-orange-500">Scan</span></h2>
                    <div className="bg-white p-4 rounded-2xl inline-block relative shadow-2xl">
                        <QrCode size={120} />
                        <motion.div animate={{ top: ["5%", "90%"] }} transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse' }} className="absolute left-0 right-0 h-1 bg-orange-500 shadow-[0_0_10px_#f97316] mx-3" />
                    </div>
                    <p className="text-white/40 text-[9px] uppercase font-bold tracking-[0.2em]">Authenticating Node...</p>
                 </div>
               )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PrivacySection({ icon, title, desc }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        {icon}
        <h3 className="text-lg md:text-xl font-black uppercase text-slate-900 tracking-tight">{title}</h3>
      </div>
      <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base pl-8">
        {desc}
      </p>
    </div>
  );
}