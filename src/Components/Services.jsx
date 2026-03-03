"use client";

import React from "react";
import { Smartphone, Globe, ArrowUpRight, Cpu, Activity, Zap } from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

const services = [
  { 
    title: "Enterprise & MLM", 
    desc: "Scalable logic engines for global sync and extreme throughput.", 
    icon: Cpu, 
    features: ["CRM", "ERP"],
    accent: "from-orange-500 to-amber-500",
    shadow: "shadow-orange-500/20"
  },
  { 
    title: "Mobile App Dev", 
    desc: "Next-gen iOS & Android apps with neural-inspired UX motion.", 
    icon: Smartphone, 
    features: ["iOS", "Android"],
    accent: "from-purple-500 to-pink-500",
    shadow: "shadow-purple-500/20"
  },
  { 
    title: "Digital Growth", 
    desc: "Algorithmic SEO systems built for total market domination.", 
    icon: Activity, 
    features: ["SEO", "SMM"],
    accent: "from-blue-500 to-cyan-500",
    shadow: "shadow-blue-500/20"
  },
  { 
    title: "Web Tech", 
    desc: "Ultra-fast Next.js architectures with global edge computing.", 
    icon: Globe, 
    features: ["Next.js", "Edge"],
    accent: "from-emerald-500 to-teal-500",
    shadow: "shadow-emerald-500/20"
  },
];

const GlassCard = ({ item }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-100, 100], [5, -5]);
  const rotateY = useTransform(mouseXSpring, [-100, 100], [-5, 5]);

  return (
    <motion.div
      style={{ rotateX, rotateY, perspective: 1000 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - rect.left - rect.width / 2);
        y.set(e.clientY - rect.top - rect.height / 2);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      className="relative group h-full"
    >
      <div className={`absolute -inset-2 bg-gradient-to-b ${item.accent} opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-40`} />
      <div className="relative h-full rounded-[2rem] overflow-hidden flex flex-col transition-all duration-500 bg-gradient-to-br from-white/10 to-white/0 border border-t-white/20 border-l-white/20 border-b-black/20 border-r-black/20 backdrop-blur-xl shadow-2xl group-hover:border-white/30 group-hover:from-white/15 group-hover:to-white/5">
        <div className="relative z-10 flex flex-col h-full p-6 md:p-8">
          <div className="flex justify-between items-start mb-6 md:mb-8">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.accent} p-[1px] shadow-lg ${item.shadow}`}>
              <div className="w-full h-full rounded-2xl bg-black/50 backdrop-blur-md flex items-center justify-center text-white">
                <item.icon size={26} strokeWidth={1.5} />
              </div>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 group-hover:text-white transition-colors">
              <ArrowUpRight size={20} />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight mb-3">
            {item.title}
          </h3>
          <p className="text-slate-400 text-sm font-medium leading-relaxed mb-8 flex-grow">
            {item.desc}
          </p>
          <div className="mt-auto flex flex-wrap gap-2 pt-6 border-t border-white/5">
            {item.features.map((tag, i) => (
              <span key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-slate-300 text-[10px] font-bold uppercase tracking-widest">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function GlassPortal() {
  return (
    <section className="relative min-h-screen py-20 px-6 bg-[#020617] overflow-hidden flex items-center">
      
      {/* --- NEW HIGH-VIBRANCY BACKGROUND --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        
        {/* 1. The Main Color Wash - Top Right (Indigo/Purple) */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            opacity: [0.3, 0.5, 0.3] 
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] right-[-10%] w-[1000px] h-[1000px] bg-indigo-600/30 blur-[150px] rounded-full mix-blend-screen"
        />

        {/* 2. Brand Accent Wash - Bottom Left (Orange/Rose) */}
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            x: [0, -50, 0],
            opacity: [0.2, 0.4, 0.2] 
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] left-[-10%] w-[800px] h-[800px] bg-rose-500/25 blur-[130px] rounded-full mix-blend-screen"
        />

        {/* 3. Deep Center Glow (Cyan/Teal) */}
        <motion.div 
          animate={{ 
            opacity: [0.1, 0.3, 0.1] 
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[60vh] bg-cyan-500/10 blur-[180px] rounded-full mix-blend-overlay"
        />

        {/* 4. Subtle Mesh Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.1] bg-[radial-gradient(#ffffff10_1px,transparent_1px)] [background-size:40px_40px]" />
        
        {/* 5. Static Noise for Grainy Glass Feel */}
        <div className="absolute inset-0 opacity-[0.04] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>
      {/* --- END BACKGROUND --- */}

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <header className="text-center mb-16 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 mb-6 backdrop-blur-md shadow-2xl"
          >
            <Zap size={12} className="text-yellow-400 fill-yellow-400" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">System Core</span>
          </motion.div>
          
          <h2 className="text-5xl md:text-8xl font-black italic tracking-tighter text-white leading-none mb-6">
            ORANGE <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">MEGA.</span>
          </h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {services.map((s, i) => (
            <GlassCard key={i} item={s} />
          ))}
        </div>
      </div>
    </section>
  );
}