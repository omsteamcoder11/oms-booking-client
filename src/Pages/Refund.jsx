"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { X, ArrowRight, Phone, ArrowLeft, Cpu, ShieldAlert, QrCode, Globe, HardDrive } from "lucide-react";
import logo from "../assets/logo_transparent.png";

export default function OrangeMegaSoftware() {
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
        <button onClick={() => setIsOpen(true)} className="px-5 py-2 md:px-8 bg-orange-600 rounded-full text-white font-black text-[10px] md:text-[12px] uppercase tracking-widest">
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
                Refund <br /> <span className="text-orange-600 italic">Protocols.</span>
            </h2>
            <div className="h-2 w-16 bg-orange-600 rounded-full" />
            <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Version 4.2 // Enterprise Governance</p>
          </div>

          <div className="lg:col-span-7 space-y-12">
            {/* Section 1 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Cpu className="text-orange-600" size={20} />
                <h3 className="text-lg md:text-xl font-black uppercase text-slate-900 tracking-tight">1. Architectural Allocation</h3>
              </div>
              <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base">
                Upon project initiation, we deploy specific high-compute instances and developer modules. Once the discovery phase is complete and core engineering begins, resources are considered "locked" and non-refundable.
              </p>
            </div>

            {/* Section 2 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Globe className="text-orange-600" size={20} />
                <h3 className="text-lg md:text-xl font-black uppercase text-slate-900 tracking-tight">2. Third-Party Integrations</h3>
              </div>
              <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base">
                Fees paid for external API licenses, domain acquisitions, or specialized cloud storage are non-refundable as these are paid directly to global providers (AWS, Azure, Google Cloud).
              </p>
            </div>

            {/* Section 3 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <HardDrive className="text-orange-600" size={20} />
                <h3 className="text-lg md:text-xl font-black uppercase text-slate-900 tracking-tight">3. Data Integrity & Termination</h3>
              </div>
              <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base">
                In the event of a service termination, all partial codebases remain the intellectual property of Orange Mega Software until final settlement is cleared.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-4">
              <ShieldAlert className="text-orange-900 shrink-0" size={20} />
              <p className="text-xs text-slate-500 font-medium">
                <strong>Legal Note:</strong> Refunds are processed only via the original payment architecture. Processing may take 7–10 business days depending on global banking protocols.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* --- COMPACT STICKY FOOTER --- */}
      <footer className="fixed bottom-0 left-0 right-0 z-[9999] bg-white/80 backdrop-blur-xl border-t border-slate-100 py-3 px-6 flex justify-start">
        <div className="w-full max-w-7xl mx-auto">
          <motion.a
            href="tel:+919XXXXXXXXX"
            animate={{ 
              boxShadow: ["0 0 0 rgba(0,0,0,0)", "0 0 15px rgba(15,23,42,0.25)", "0 0 0 rgba(0,0,0,0)"] 
            }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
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
            <motion.div layoutId="modal" className="relative w-full max-w-[380px] bg-[#0d0e12] border border-white/10 rounded-[2rem] p-8 shadow-2xl overflow-hidden">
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