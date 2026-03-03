"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, Database, Layers, Activity, ShieldCheck, 
  Globe, Terminal, Code2, Zap, Workflow, Fingerprint 
} from 'lucide-react';

const CodeBackground = () => {
  const codeSnippets = ["const payout = calc();", "db.encrypt();", "deploy.AWS();", "auth.verify();"];
  return (
    <div className="absolute inset-0 z-0 overflow-hidden opacity-[0.03] pointer-events-none font-mono text-[10px]">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -100, x: (i * 20) + "%" }}
          animate={{ y: 1000 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute whitespace-nowrap text-orange-500 flex flex-col gap-20"
        >
          {codeSnippets.map((s, j) => <span key={j} className="rotate-90">{s}</span>)}
        </motion.div>
      ))}
    </div>
  );
};

const TechStackUpgrade = () => {
  const [isTesting, setIsTesting] = useState(false);
  const [activeLayer, setActiveLayer] = useState(null);

  const runSystemTest = () => {
    setIsTesting(true);
    setTimeout(() => setIsTesting(false), 3000);
  };

  const layers = [
    { id: 'L6', level: "Layer 06", tech: "Next.js 14", desc: "Hardware-accelerated interfaces with sub-100ms response times.", icon: <Layers />, status: "Optimized" },
    { id: 'L5', level: "Layer 05", tech: "Node / Go", desc: "High-concurrency engines built for real-time binary payouts.", icon: <Cpu />, status: "Performance" },
    { id: 'L4', level: "Layer 04", tech: "PostgreSQL", desc: "Distributed database clusters ensuring 99.99% uptime.", icon: <Database />, status: "Encrypted" },
    { id: 'L3', level: "Layer 03", tech: "Cloudflare", desc: "Global CDN nodes for the Kanyakumari business hub.", icon: <Globe />, status: "Global" },
    { id: 'L2', level: "Layer 02", tech: "OAuth 2.0", desc: "Military-grade 256-bit encryption protocols.", icon: <ShieldCheck />, status: "Hardened" },
    { id: 'L1', level: "Layer 01", tech: "Python AI", desc: "Intelligent bots handling automated inventory reconciliations.", icon: <Workflow />, status: "Automated" }
  ];

  return (
    <section className="min-h-screen bg-[#020408] py-12 md:py-24 px-4 sm:px-6 relative overflow-hidden flex justify-center items-start md:items-center">
      <CodeBackground />
      
      {/* 1. TIGHTER CONTAINER - Control Max Width for Desktop */}
      <div className="max-w-5xl w-full mx-auto relative z-10">
        
        {/* 2. CENTERED HEADER AREA - Reduced Mobile Padding */}
        <div className="text-center mb-10 md:mb-20 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 md:gap-3 text-orange-500 mb-4 md:mb-6"
          >
            <Activity size={12} className={isTesting ? "animate-spin" : "animate-pulse"} />
            <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em]">Orange Mega Infrastructure</span>
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white italic uppercase tracking-tighter leading-[0.9] mb-8">
            Full <span className="text-orange-600">Stack</span> <br className="md:hidden" /> Mastery.
          </h2>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={runSystemTest}
            className="flex items-center gap-3 px-6 md:px-8 py-3 md:py-4 bg-white/5 border border-white/10 rounded-full text-white text-[9px] md:text-[10px] font-bold uppercase tracking-widest hover:bg-orange-600 transition-all shadow-2xl"
          >
            <Terminal size={14} /> {isTesting ? "Diagnosing..." : "Run System Audit"}
          </motion.button>
        </div>

        {/* 3. RESPONSIVE GRID - Mobile uses 'gap-4' to stay compact, Desktop uses 'gap-6' */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {layers.map((layer, i) => (
            <motion.div 
              key={layer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onMouseEnter={() => setActiveLayer(layer.id)}
              onMouseLeave={() => setActiveLayer(null)}
              className={`relative p-6 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border transition-all duration-300 overflow-hidden group 
                ${activeLayer === layer.id ? 'bg-orange-600 border-orange-400' : 'bg-white/5 border-white/10'}`}
            >
              <AnimatePresence>
                {isTesting && (
                  <motion.div 
                    initial={{ y: "100%" }} animate={{ y: "-100%" }} exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-gradient-to-t from-orange-400/20 to-transparent pointer-events-none"
                  />
                )}
              </AnimatePresence>

              <div className="relative z-10 flex flex-col items-start text-left h-full">
                <div className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 transition-all
                  ${activeLayer === layer.id ? 'bg-white text-orange-600 shadow-xl' : 'bg-orange-600/20 text-orange-50'}`}>
                  {React.cloneElement(layer.icon, { size: 24, className: "md:w-7 md:h-7" })}
                </div>
                
                <h4 className={`text-[8px] md:text-[10px] font-black uppercase tracking-widest mb-1 md:mb-2 ${activeLayer === layer.id ? 'text-white/70' : 'text-orange-500'}`}>
                  {layer.level}
                </h4>
                
                <h3 className="text-lg md:text-2xl font-black uppercase italic text-white mb-2 md:mb-3">
                  {layer.tech}
                </h3>
                
                <p className={`text-[11px] md:text-sm leading-relaxed mb-4 md:mb-6 flex-grow ${activeLayer === layer.id ? 'text-white/90' : 'text-slate-400'}`}>
                  {layer.desc}
                </p>

                <div className="w-full flex items-center justify-between pt-3 md:pt-4 border-t border-white/10">
                  <span className={`text-[8px] md:text-[9px] font-black uppercase tracking-widest ${activeLayer === layer.id ? 'text-white' : 'text-slate-500'}`}>
                    {layer.status}
                  </span>
                  <div className={`w-1.5 h-1.5 rounded-full ${activeLayer === layer.id ? 'bg-white shadow-[0_0_8px_white]' : 'bg-orange-500'}`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 4. TIGHT FOOTER - Stacks on mobile, inline on desktop */}
        {/* <div className="mt-8 md:mt-16 flex flex-col sm:flex-row justify-center gap-6 sm:gap-12 md:gap-16 bg-white/5 border border-white/10 rounded-[1.5rem] md:rounded-[3rem] p-6 md:p-8">
            {[
              { label: "Location", val: "Marthandam" },
              { label: "Ping", val: "0.04ms Latency" },
              { label: "Core", val: "Mega-Orange" }
            ].map((item, idx) => (
              <div key={idx} className="text-center sm:text-left flex sm:flex-col justify-between items-center sm:items-start">
                <p className="text-[8px] md:text-[10px] text-slate-500 uppercase font-black tracking-widest">{item.label}</p>
                <p className="text-sm md:text-lg text-white font-black uppercase italic tracking-tighter">{item.val}</p>
              </div>
            ))}
        </div> */}
      </div>
    </section>
  );
};

export default TechStackUpgrade;