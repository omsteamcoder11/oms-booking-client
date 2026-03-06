import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { 
  ShieldCheck, Smartphone, Globe, Users, Rocket, 
  Layers, Cpu
} from "lucide-react";

const AdaptivePowerCard = ({ icon: Icon, title, text, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="group relative h-full"
  >
    <div className="absolute -inset-[1px] rounded-[1.2rem] bg-gradient-to-br from-orange-600/40 via-transparent to-orange-600/10 opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative h-full bg-[#020617] rounded-[1.1rem] p-4 md:p-6 border border-white/5 flex flex-col items-start overflow-hidden">
      <div className="w-9 h-9 md:w-11 md:h-11 bg-gradient-to-br from-orange-500 to-orange-700 rounded-xl flex items-center justify-center mb-3 md:mb-4 shadow-lg">
        <Icon className="text-white w-4 h-4 md:w-5 md:h-5" />
      </div>
      <h3 className="text-sm md:text-base font-black italic tracking-tighter text-white mb-1.5 uppercase">
        {title}
      </h3>
      <p className="text-slate-400 text-[11px] md:text-xs leading-relaxed font-medium">
        {text}
      </p>
    </div>
  </motion.div>
);

export default function AboutOrangeMegaMobileOptimized() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const scaleImage = useTransform(smoothProgress, [0, 0.3], [1, 1.05]);

  return (
    <div ref={containerRef} className="bg-[#020617] text-white selection:bg-orange-600 selection:text-white font-sans overflow-x-hidden">

      {/* 1. HERO */}
      <section className="relative pt-16 md:pt-24 pb-8 md:pb-12 px-4 md:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-12 items-center">

          {/* Left */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full mb-4 backdrop-blur-md"
            >
              <Layers className="w-3 h-3 text-orange-500" />
              <span className="text-[8px] font-black uppercase tracking-[0.3em] text-orange-400">Enterprise Standards</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-[1000] italic uppercase tracking-tighter leading-[0.9] mb-4 md:mb-6"
            >
              BUILDING <br />
              <span className="text-orange-600">RELIABLE</span> <br />
              SOFTWARE.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-start border-l-2 border-orange-600 pl-4"
            >
              <p className="text-sm md:text-base text-slate-400 leading-snug font-medium max-w-md">
                We engineer <span className="text-white">scalable systems</span> for organizations that prioritize operational stability and growth.
              </p>
            </motion.div>
          </div>

          {/* Right image */}
          <div className="lg:col-span-5 mt-4 lg:mt-0">
            <motion.div style={{ scale: scaleImage }} className="relative rounded-[1.5rem] overflow-hidden border border-white/10 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80"
                className="w-full h-[220px] sm:h-[280px] md:h-[380px] object-cover"
                alt="Engineering"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CORE POWERS */}
      <section className="py-10 md:py-16 bg-white text-[#020617] rounded-t-[2rem] md:rounded-t-[3rem] mt-6 md:mt-10">
        <div className="max-w-6xl mx-auto px-4 md:px-6">

          {/* Section heading */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-8 md:mb-12 gap-4">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-[1000] italic uppercase tracking-tighter leading-none">
              CORE <br /><span className="text-orange-600">POWERS</span>
            </h2>
            <div className="max-w-xs">
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">Domain Logic</p>
              <p className="text-xs md:text-sm font-bold text-slate-500 leading-relaxed italic">
                Engineering sophisticated architectures that handle high-load environments with precision.
              </p>
            </div>
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
            {[
              { icon: Cpu, title: "Custom ERP", text: "Integrated automation modules tailored for industrial and commercial operations." },
              { icon: Smartphone, title: "Mobile Apps", text: "High-performance iOS and Android applications built on secure frameworks." },
              { icon: Globe, title: "Enterprise Web", text: "Secure, high-availability web platforms featuring real-time analytics." },
              { icon: ShieldCheck, title: "Security", text: "Hardened security protocols and encrypted architectures for data integrity." },
              { icon: Users, title: "Advisory", text: "Strategic consultation for digital transformation and technical roadmaps." },
              { icon: Rocket, title: "System Scaling", text: "Cloud-native deployments engineered to support rapid expansion." },
            ].map((item, i) => (
              <AdaptivePowerCard key={i} icon={item.icon} title={item.title} text={item.text} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. STATS */}
      <section className="py-8 md:py-14 bg-[#020617] px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            {[
              { val: "200+", label: "Success" },
              { val: "99.9%", label: "Uptime" },
              { val: "24/7", label: "Support" },
              { val: "Elite", label: "Standard" },
            ].map((stat, i) => (
              <div key={i} className="p-5 md:p-7 border border-white/5 rounded-[1rem] md:rounded-[1.5rem] bg-white/5 text-center">
                <div className="text-2xl md:text-4xl font-[1000] text-orange-600 italic mb-1 tracking-tighter">
                  {stat.val}
                </div>
                <div className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-slate-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-6 md:py-8 border-t border-white/5 text-center px-4">
        <p className="text-[8px] font-black uppercase tracking-[0.4em] text-slate-600">
          Orange Mega Software Studio • Engineering Excellence
        </p>
      </footer>
    </div>
  );
}