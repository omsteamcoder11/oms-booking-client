import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  MessageSquare,
  FileSearch,
  Code2,
  Rocket,
  Headphones,
  ArrowRight,
} from "lucide-react";

export default function HowWeWork() {
  const containerRef = useRef(null);
  
  // Tracking scroll for the "Energy Path" line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const steps = [
    {
      icon: <MessageSquare size={32} />,
      title: "Understanding",
      text: "Deep immersion into your business goals, challenges, and user requirements.",
      color: "from-orange-400 to-orange-600",
    },
    {
      icon: <FileSearch size={32} />,
      title: "Strategic Planning",
      text: "Architecting the blueprint: technology stack selection and milestone mapping.",
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: <Code2 size={32} />,
      title: "Agile Development",
      text: "Clean, scalable engineering with continuous integration and security audits.",
      color: "from-emerald-400 to-emerald-600",
    },
    {
      icon: <Rocket size={32} />,
      title: "Rigorous Launch",
      text: "Comprehensive stress testing followed by a seamless production deployment.",
      color: "from-purple-400 to-purple-600",
    },
    {
      icon: <Headphones size={32} />,
      title: "Legacy Support",
      text: "24/7 proactive monitoring, iterative updates, and technical evolution.",
      color: "from-rose-400 to-rose-600",
    },
  ];

  return (
    <section 
      ref={containerRef}
      className="relative py-32 px-6 bg-[#020617] overflow-hidden"
    >
      {/* CYBERNETIC BACKGROUND ELEMENTS */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-600/10 blur-[150px] rounded-full animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 blur-[150px] rounded-full" />

      <div className="relative max-w-7xl mx-auto">
        
        {/* HEADER: INDUSTRIAL STYLE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-32"
        >
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            className="w-24 h-1 bg-orange-600 mx-auto mb-8"
          />
          <span className="text-orange-500 font-black uppercase tracking-[0.5em] text-xs block mb-4">
            Operational Blueprint
          </span>
          <h2 className="text-5xl md:text-8xl font-black italic uppercase text-white tracking-tighter leading-none">
            How We <span className="text-orange-600 drop-shadow-[0_0_15px_rgba(234,88,12,0.3)]">Work</span>
          </h2>
        </motion.div>

        {/* THE PROCESS FLOW */}
        <div className="relative">
          
          {/* SVG CONNECTION PATH (Desktop Only) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 -translate-y-1/2 z-0">
            <svg width="100%" height="2" fill="none" className="opacity-20">
              <line x1="0" y1="1" x2="100%" y2="1" stroke="white" strokeWidth="2" strokeDasharray="10 10" />
            </svg>
            <motion.div 
              style={{ scaleX: pathLength, originX: 0 }}
              className="absolute inset-0 bg-gradient-to-r from-orange-600 via-blue-500 to-emerald-500 h-1 shadow-[0_0_15px_rgba(234,88,12,0.5)]"
            />
          </div>

          {/* STEPS GRID */}
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="group relative"
              >
                {/* Step Number Backdrop */}
                <div className="absolute -top-10 -left-4 text-9xl font-black text-white/[0.03] italic pointer-events-none group-hover:text-orange-600/10 transition-colors">
                  0{i + 1}
                </div>

                <div className="relative h-full bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 hover:bg-white/[0.07] hover:border-orange-500/50 transition-all duration-500 overflow-hidden">
                  
                  {/* Decorative Glow */}
                  <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-20 blur-3xl transition-opacity`} />

                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8, ease: "circOut" }}
                    className={`w-20 h-20 flex items-center justify-center rounded-[1.5rem] bg-gradient-to-br ${step.color} text-white mb-8 shadow-xl group-hover:shadow-[0_0_30px_rgba(234,88,12,0.3)]`}
                  >
                    {step.icon}
                  </motion.div>

                  <h3 className="text-xl font-black uppercase italic mb-4 text-white tracking-tight flex items-center gap-2">
                    {step.title}
                    <ArrowRight size={18} className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-orange-500" />
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed font-medium">
                    {step.text}
                  </p>

                  {/* Mobile Indicator (Only visible on small screens) */}
                  <div className="lg:hidden absolute bottom-4 right-8 w-1 h-8 bg-gradient-to-b from-orange-600 to-transparent rounded-full mt-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}