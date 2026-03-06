"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle2, ArrowRight, Rocket, Target, Zap, Globe, 
  TrendingUp, ChevronRight, X, Calendar
} from "lucide-react";

export default function OrangeMegaStrategyContent() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isFormOpen ? "hidden" : "unset";
  }, [isFormOpen]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-orange-100 antialiased overflow-x-hidden">

      {/* BG ORBS */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-[50%] h-[40%] bg-orange-200/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[50%] h-[40%] bg-blue-100/30 blur-[100px] rounded-full" />
      </div>

      <main className="relative z-10 px-4 md:px-10">

        {/* 1. HERO */}
        <section className="pt-16 md:pt-24 pb-8 md:pb-12">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 text-orange-600 rounded-full mb-4 border border-orange-100"
            >
              <TrendingUp size={11} />
              <span className="text-[8px] font-black uppercase tracking-widest">100/100 Results</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-slate-950 leading-[0.9] uppercase mb-4 md:mb-6"
            >
              Transform Your <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">Business.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-sm md:text-lg text-slate-500 font-medium max-w-xl mx-auto mb-6 leading-relaxed"
            >
              Finally, a proven system that drives real results for any business type.
              We build the software that builds your empire.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <button
                onClick={() => setIsFormOpen(true)}
                className="group px-8 py-3 md:py-4 bg-orange-600 text-white rounded-xl font-black uppercase tracking-widest text-[10px] shadow-xl shadow-orange-600/25 hover:bg-slate-950 transition-all inline-flex items-center gap-3 active:scale-95"
              >
                Get Started <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </section>

        {/* 2. SERVICE CARDS */}
        <section className="py-8 md:py-14">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              <ServiceCard icon={<Rocket />} title="Fast Launch" desc="Deploy enterprise-grade systems in record time without compromising quality." />
              <ServiceCard icon={<Globe />} title="Global Scale" desc="Architectures designed to support millions of users across multiple regions." />
              <ServiceCard icon={<Target />} title="Result Driven" desc="We solve business bottlenecks and drive consistent revenue growth." />
            </div>
          </div>
        </section>

        {/* 3. CHECKLIST SECTION */}
        <section className="my-6 md:my-10 bg-slate-950 rounded-[2rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[50%] h-full bg-orange-600/10 blur-[80px] rounded-full" />
          <div className="max-w-6xl mx-auto px-5 md:px-12 py-10 md:py-16 relative z-10 flex flex-col lg:flex-row gap-8 md:gap-14 items-center">

            <div className="w-full lg:w-1/2 space-y-6">
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-tight">
                Who Is This <br /><span className="text-orange-500 italic">For?</span>
              </h2>
              <div className="space-y-3">
                {[
                  "Business Owners", "E-commerce Owners", "Consultants",
                  "Real Estate", "Founders", "Startup Founders",
                  "SaaS & Tech Companies", "Agencies & Service Providers",
                  "Coaches & Course Creators", "Local & Global Brands"
                ].map(item => (
                  <CheckItem key={item} text={item} />
                ))}
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <div className="relative aspect-video lg:aspect-square bg-slate-900 rounded-[1.5rem] overflow-hidden border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop"
                  className="w-full h-full object-cover opacity-80"
                  alt="Strategy Session"
                />
                <div className="absolute bottom-3 left-3 right-3 md:bottom-5 md:left-5 md:right-5 p-4 md:p-6 bg-white rounded-xl md:rounded-2xl shadow-xl">
                  <p className="text-slate-900 font-bold text-xs md:text-sm leading-snug italic">
                    "Orange Mega built the backbone of my entire business strategy."
                  </p>
                  <p className="mt-2 text-[8px] font-black text-orange-600 uppercase tracking-widest">— Managing Director</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* MODAL */}
      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFormOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md bg-white rounded-[2rem] p-6 md:p-10 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsFormOpen(false)}
                className="absolute top-5 right-5 p-1.5 text-slate-400 hover:text-orange-600 transition-colors"
              >
                <X size={20} strokeWidth={3} />
              </button>

              <div className="mb-6 text-center">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mx-auto mb-3">
                  <Calendar size={20} />
                </div>
                <h3 className="text-xl md:text-2xl font-black text-slate-950 uppercase tracking-tighter">Book Strategy</h3>
                <p className="text-slate-500 text-[10px] font-medium mt-1">Secure your session with our specialists.</p>
              </div>

              <form className="space-y-3 md:space-y-4" onSubmit={(e) => { e.preventDefault(); setIsFormOpen(false); }}>
                {[
                  { label: "Full Name", type: "text", placeholder: "John Doe" },
                  { label: "Work Email", type: "email", placeholder: "john@company.com" },
                  { label: "Preferred Date", type: "date", placeholder: "" },
                ].map(({ label, type, placeholder }) => (
                  <div key={label} className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 block ml-1">{label}</label>
                    <input
                      required
                      type={type}
                      placeholder={placeholder}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl font-bold text-xs outline-none focus:ring-2 ring-orange-600/20 focus:border-orange-600 transition-all text-slate-500"
                    />
                  </div>
                ))}
                <button
                  type="submit"
                  className="w-full py-3.5 bg-orange-600 text-white rounded-xl font-black uppercase tracking-[0.2em] text-[10px] shadow-lg shadow-orange-600/20 hover:bg-slate-950 transition-all mt-2 active:scale-95"
                >
                  Request Appointment
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="py-10 md:py-14 text-center border-t border-slate-100 mt-6 px-4">
        <div className="w-9 h-9 bg-slate-950 rounded-xl mx-auto mb-4 flex items-center justify-center shadow-lg">
          <Zap size={18} className="text-orange-500 fill-orange-500" />
        </div>
        <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.4em] mb-6">Orange Mega Software Solutions</p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-10">
          <FooterLink label="Terms & Conditions" href="/terms" />
          <FooterLink label="Refund Policy" href="/refund" />
          <FooterLink label="Privacy Policy" href="/privacy" />
        </div>
        <p className="mt-6 text-[8px] text-slate-300 font-medium uppercase tracking-[0.2em]">
          © 2026 Orange Mega. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

function FooterLink({ label, href }) {
  return (
    <motion.a
      href={href}
      whileHover={{ x: 4 }}
      className="cursor-pointer group flex items-center gap-2"
    >
      <div className="w-0 group-hover:w-5 h-[2px] bg-orange-500 transition-all duration-300 rounded-full" />
      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-950 transition-colors">
        {label}
      </span>
    </motion.a>
  );
}

function ServiceCard({ icon, title, desc }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group relative p-6 md:p-8 bg-white rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(234,88,12,0.1)] border border-white hover:border-orange-100 transition-all duration-500"
    >
      <div className="relative w-12 h-12 md:w-14 md:h-14 mb-5 md:mb-6">
        <div className="absolute inset-0 bg-orange-600 rounded-[1rem] rotate-6 group-hover:rotate-12 transition-transform shadow-md shadow-orange-600/20" />
        <div className="absolute inset-0 bg-slate-950 rounded-[1rem] flex items-center justify-center text-white">
          {React.cloneElement(icon, { size: 22, strokeWidth: 2.5 })}
        </div>
      </div>
      <h4 className="text-xl md:text-2xl font-black text-slate-950 uppercase mb-2 tracking-tighter group-hover:text-orange-600 transition-colors">{title}</h4>
      <p className="text-sm text-slate-500 font-medium leading-relaxed mb-4">{desc}</p>
      <div className="flex items-center gap-2 text-orange-600 font-black text-[9px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500">
        Learn More <ChevronRight size={12} />
      </div>
    </motion.div>
  );
}

function CheckItem({ text }) {
  return (
    <div className="flex gap-3 items-center group">
      <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-orange-600 flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform shadow-md shadow-orange-600/30">
        <CheckCircle2 size={13} strokeWidth={4} />
      </div>
      <p className="text-white font-bold text-base md:text-xl tracking-tight group-hover:text-orange-500 transition-colors">{text}</p>
    </div>
  );
}