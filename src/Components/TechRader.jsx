"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle2, 
  ArrowRight, 
  Rocket, 
  Target, 
  Zap, 
  Globe, 
  TrendingUp,
  ChevronRight,
  X,
  Calendar,
  Phone
} from "lucide-react";

export default function OrangeMegaStrategyContent() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    if (isFormOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isFormOpen]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-orange-100 antialiased overflow-x-hidden">
      
      {/* 1. BACKGROUND ORBS */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-5%] left-[-5%] w-[70%] md:w-[50%] h-[50%] bg-orange-200/20 blur-[80px] md:blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[70%] md:w-[50%] h-[50%] bg-blue-100/30 blur-[80px] md:blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 px-5 md:px-10">
        
        {/* 2. HERO SECTION */}
        <section className="pt-20 md:pt-32 pb-16 md:pb-24">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-orange-50 text-orange-600 rounded-full mb-6 border border-orange-100"
            >
              <TrendingUp size={12} />
              <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest">100/100 Results</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-slate-950 leading-[0.9] uppercase mb-8 md:mb-12"
            >
              Transform Your <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">Business.</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-sm md:text-xl text-slate-500 font-medium max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Finally, a proven system that drives real results for any business type. 
              We build the software that builds your empire.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="flex justify-center"
            >
              <button 
                onClick={() => setIsFormOpen(true)}
                className="group px-8 md:px-12 py-3.5 md:py-5 bg-orange-600 text-white rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs shadow-2xl shadow-orange-600/30 hover:bg-slate-950 transition-all flex items-center gap-3 active:scale-95"
              >
                Get Started <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </section>

        {/* 3. SERVICE CARDS */}
        <section className="py-12 md:py-32">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
              <ServiceCard 
                icon={<Rocket />} 
                title="Fast Launch" 
                desc="Deploy enterprise-grade systems in record time without compromising quality." 
              />
              <ServiceCard 
                icon={<Globe />} 
                title="Global Scale" 
                desc="Architectures designed to support millions of users across multiple regions." 
              />
              <ServiceCard 
                icon={<Target />} 
                title="Result Driven" 
                desc="We solve business bottlenecks and drive consistent revenue growth." 
              />
            </div>
          </div>
        </section>

        {/* 4. CHECKLIST SECTION */}
        <section className="my-10 md:my-32 bg-slate-950 rounded-[2rem] md:rounded-[4rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full md:w-[50%] h-[100%] bg-orange-600/10 blur-[80px] rounded-full" />
          
          <div className="max-w-7xl mx-auto px-6 md:px-16 py-16 md:py-32 relative z-10 flex flex-col lg:flex-row gap-12 md:gap-20 items-center">
            
            <div className="w-full lg:w-1/2 space-y-10">
              <h2 className="text-3xl md:text-7xl font-black text-white uppercase tracking-tighter leading-tight">
                Who Is This <br className="hidden md:block" /><span className="text-orange-500 italic">For?</span>
              </h2>
              <div className="space-y-4 md:space-y-6">
                {["Business Owners", "E-commerce Owners", "Consultants", "Real Estate", "Founders",  "Startup Founders",
                  "SaaS & Tech Companies",
                  "Agencies & Service Providers",
                  "Coaches & Course Creators",
                  "Local & Global Brands"].map(item => (
                  <CheckItem key={item} text={item} />
                ))}
              </div>
            </div>

            <div className="w-full lg:w-1/2 relative">
              <div className="relative aspect-square sm:aspect-video lg:aspect-square bg-slate-900 rounded-[2rem] md:rounded-[3.5rem] overflow-hidden border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop" 
                  className="w-full h-full object-cover opacity-80" 
                  alt="Strategy Session" 
                />
                <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8 p-6 md:p-8 bg-white rounded-2xl md:rounded-[2.5rem] shadow-2xl">
                  <p className="text-slate-900 font-bold text-xs md:text-lg leading-snug italic">
                    "Orange Mega built the backbone of my entire business strategy."
                  </p>
                  <p className="mt-3 text-[8px] md:text-[10px] font-black text-orange-600 uppercase tracking-widest">— Managing Director</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --- APPOINTMENT MODAL --- */}
      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFormOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-12 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.3)] max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setIsFormOpen(false)}
                className="absolute top-6 right-6 p-2 text-slate-400 hover:text-orange-600 transition-colors z-20"
              >
                <X size={24} strokeWidth={3} />
              </button>

              <div className="mb-8 md:mb-10 text-center relative">
                <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mx-auto mb-4">
                  <Calendar size={24} />
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-slate-950 uppercase tracking-tighter">Book Strategy</h3>
                <p className="text-slate-500 font-medium text-[10px] md:text-sm mt-2">Secure your session with our specialists.</p>
              </div>

              <form className="space-y-4 md:space-y-6" onSubmit={(e) => { e.preventDefault(); setIsFormOpen(false); }}>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block ml-1">Full Name</label>
                  <input required type="text" placeholder="John Doe" className="w-full px-5 py-3.5 md:py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-xs outline-none focus:ring-2 ring-orange-600/20 focus:border-orange-600 transition-all" />
                </div>
                
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block ml-1">Work Email</label>
                  <input required type="email" placeholder="john@company.com" className="w-full px-5 py-3.5 md:py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-xs outline-none focus:ring-2 ring-orange-600/20 focus:border-orange-600 transition-all" />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block ml-1">Preferred Date</label>
                  <input required type="date" className="w-full px-5 py-3.5 md:py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-xs outline-none focus:ring-2 ring-orange-600/20 focus:border-orange-600 transition-all text-slate-500" />
                </div>

                <button type="submit" className="w-full py-4 md:py-5 bg-orange-600 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] shadow-xl shadow-orange-600/20 hover:bg-slate-950 transition-all mt-4 md:mt-6 active:scale-95">
                  Request Appointment
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- UPDATED FOOTER WITH HIGHLIGHTED LINKS --- */}
      <footer className="py-24 text-center border-t border-slate-100 mt-20 px-5 pb-40">
        <div className="w-10 h-10 bg-slate-950 rounded-xl mx-auto mb-8 flex items-center justify-center shadow-lg">
          <Zap size={20} className="text-orange-500 fill-orange-500" />
        </div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] mb-12">Orange Mega Software Solutions</p>
        
        {/* HIGHLIGHTED LEGAL LINKS */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
          <FooterLink label="Terms & Conditions" href="/terms" />
          <FooterLink label="Refund Policy" href="/refund" />
          <FooterLink label="Privacy Policy" href="/privacy" />
        </div>
        
        <p className="mt-16 text-[9px] text-slate-300 font-medium uppercase tracking-[0.2em]">
          © 2026 Orange Mega. All rights reserved.
        </p>
      </footer>

     
    </div>
  );
}

// --- SUB-COMPONENTS ---

// New Link component for the highlight effect
function FooterLink({ label, href }) {
  return (
    <motion.a 
      href={href}
      whileHover={{ x: 5 }}
      className="cursor-pointer group flex items-center gap-3"
    >
      <div className="w-0 group-hover:w-6 h-[2px] bg-orange-500 transition-all duration-300 rounded-full" />
      <span className="text-[11px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-950 transition-colors">
        {label}
      </span>
    </motion.a>
  );
}

function ServiceCard({ icon, title, desc }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group relative p-8 md:p-12 bg-white rounded-[2.5rem] md:rounded-[3.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] hover:shadow-[0_40px_80px_rgba(234,88,12,0.12)] border border-white hover:border-orange-100 transition-all duration-500"
    >
      <div className="relative w-16 h-16 md:w-20 md:h-20 mb-8 md:mb-12">
        <div className="absolute inset-0 bg-orange-600 rounded-[1.5rem] md:rounded-[2rem] rotate-6 group-hover:rotate-12 transition-transform shadow-lg shadow-orange-600/20" />
        <div className="absolute inset-0 bg-slate-950 rounded-[1.5rem] md:rounded-[2rem] group-hover:rotate-0 transition-transform flex items-center justify-center text-white">
          {React.cloneElement(icon, { size: 28, strokeWidth: 2.5 })}
        </div>
      </div>
      <h4 className="text-2xl md:text-4xl font-black text-slate-950 uppercase mb-3 md:mb-4 tracking-tighter group-hover:text-orange-600 transition-colors">{title}</h4>
      <p className="text-sm md:text-lg text-slate-500 font-medium leading-relaxed mb-6 md:mb-8">{desc}</p>
      <div className="flex items-center gap-2 text-orange-600 font-black text-[9px] md:text-[11px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500">
        Learn More <ChevronRight size={14} />
      </div>
    </motion.div>
  );
}

function CheckItem({ text }) {
  return (
    <div className="flex gap-4 md:gap-6 items-center group">
      <div className="w-7 h-7 md:w-9 md:h-9 rounded-full bg-orange-600 flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform shadow-lg shadow-orange-600/30">
        <CheckCircle2 size={16} strokeWidth={4} />
      </div>
      <p className="text-white font-bold text-lg md:text-3xl tracking-tight group-hover:text-orange-500 transition-colors">{text}</p>
    </div>
  );
}