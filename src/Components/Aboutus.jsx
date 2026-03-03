import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { 
  ShieldCheck, Code2, Smartphone, Globe, Users, Rocket, 
  ArrowUpRight, Zap, Cpu, Layers 
} from "lucide-react";

// --- ADAPTIVE POWER CARD ---
const AdaptivePowerCard = ({ icon: Icon, title, text, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
    className="group relative h-full"
  >
    <div className="absolute -inset-[1px] rounded-[1.5rem] md:rounded-[2.5rem] bg-gradient-to-br from-orange-600/40 via-transparent to-orange-600/10 opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
    
    <div className="relative h-full bg-[#020617] backdrop-blur-3xl rounded-[1.4rem] md:rounded-[2.4rem] p-6 md:p-12 border border-white/5 flex flex-col items-start overflow-hidden">
      <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-orange-500 to-orange-700 rounded-xl md:rounded-2xl flex items-center justify-center mb-6 md:mb-10 shadow-2xl">
        <Icon className="text-white w-6 h-6 md:w-8 md:h-8" />
      </div>
      
      <h3 className="text-xl md:text-3xl font-black italic tracking-tighter text-white mb-3 md:mb-4 uppercase">
        {title}
      </h3>
      
      <p className="text-slate-400 text-xs md:text-lg leading-relaxed font-medium">
        {text}
      </p>
    </div>
  </motion.div>
);

export default function AboutOrangeMegaMobileOptimized() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const scaleImage = useTransform(smoothProgress, [0, 0.3], [1, 1.05]);

  return (
    <div ref={containerRef} className="bg-[#020617] text-white selection:bg-orange-600 selection:text-white font-sans overflow-x-hidden">
      
      {/* 1. FLUID HERO SECTION */}
      <section className="relative min-h-[80vh] md:min-h-screen flex items-center pt-12 md:pt-24 px-4 md:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 md:px-5 md:py-2 rounded-full mb-4 md:mb-8 backdrop-blur-md"
            >
              <Layers className="w-3 h-3 md:w-4 md:h-4 text-orange-500" />
              <span className="text-[8px] md:text-xs font-black uppercase tracking-[0.3em] md:tracking-[0.5em] text-orange-400">Enterprise Standards</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ fontSize: "clamp(2.5rem, 12vw, 8.5rem)" }}
              className="font-[1000] italic uppercase tracking-tighter leading-[0.9] md:leading-[0.85] mb-6 md:mb-10"
            >
              BUILDING <br />
              <span className="text-orange-600">RELIABLE</span> <br />
              SOFTWARE.
            </motion.h1>

            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ delay: 0.4 }}
              className="flex items-start gap-4 md:gap-6 border-l-2 md:border-l-4 border-orange-600 pl-4 md:pl-8"
            >
              <p className="text-base md:text-3xl text-slate-400 leading-snug font-medium max-w-xl">
                We engineering <span className="text-white">scalable systems</span> for organizations that prioritize operational stability and growth.
              </p>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <motion.div style={{ scale: scaleImage }} className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/10 p-1 md:p-2 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80" 
                className="w-full h-[300px] md:h-[650px] object-cover rounded-[1.8rem] md:rounded-[2.5rem]" 
                alt="Engineering" 
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CORE POWERS - Responsive Typography */}
      <section className="py-20 md:py-48 bg-white text-[#020617] rounded-t-[2.5rem] md:rounded-t-[8rem] mt-16 md:mt-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 md:mb-24 gap-6 md:gap-10">
            <h2 
              style={{ fontSize: "clamp(2.5rem, 15vw, 10rem)" }}
              className="font-[1000] italic uppercase tracking-tighter leading-none"
            >
              CORE <br /><span className="text-orange-600">POWERS</span>
            </h2>
            <div className="lg:text-right max-w-sm">
              <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-slate-400 mb-2 md:mb-4">Domain Logic</p>
              <p className="text-sm md:text-xl font-bold text-slate-600 leading-relaxed italic">
                Engineering sophisticated architectures that handle high-load environments with precision.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-12">
            {[
              { icon: Cpu, title: "Custom ERP", text: "Integrated automation modules tailored for industrial and commercial operations." },
              { icon: Smartphone, title: "Mobile Apps", text: "High-performance iOS and Android applications built on secure frameworks." },
              { icon: Globe, title: "Enterprise Web", text: "Secure, high-availability web platforms featuring real-time analytics." },
              { icon: ShieldCheck, title: "Security", text: "Hardened security protocols and encrypted architectures for data integrity." },
              { icon: Users, title: "Advisory", text: "Strategic consultation for digital transformation and technical roadmaps." },
              { icon: Rocket, title: "System Scaling", text: "Cloud-native deployments engineered to support rapid expansion." },
            ].map((item, i) => (
              <AdaptivePowerCard key={i} icon={item.icon} title={item.title} text={item.text} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. PERFORMANCE STATS - Clean Mobile Grid */}
      <section className="py-16 md:py-32 bg-[#020617] px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-12">
            {[
              { val: "200+", label: "Success" },
              { val: "99.9%", label: "Uptime" },
              { val: "24/7", label: "Support" },
              { val: "Elite", label: "Standard" }
            ].map((stat, i) => (
              <div key={i} className="p-6 md:p-10 border border-white/5 rounded-[1.5rem] md:rounded-[3rem] bg-white/5 text-center">
                <div className="text-2xl md:text-7xl font-[1000] text-orange-600 italic mb-1 md:mb-3 tracking-tighter">
                  {stat.val}
                </div>
                <div className="text-[8px] md:text-xs font-black uppercase tracking-widest text-slate-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 md:py-16 border-t border-white/5 text-center px-4">
        <p className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.5em] md:tracking-[1em] text-slate-600">
          Orange Mega Software Studio • Engineering Excellence
        </p>
      </footer>
    </div>
  );
}