"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, ArrowUpRight, ShoppingCart, Utensils, Monitor,
  Stethoscope, Activity, Home, CheckCircle2, Lightbulb,
  Target, ExternalLink
} from "lucide-react";

const portfolioData = [
  {
    id: 1, title: "E-Comm Solution", category: "Web Development",
    description: "Complete e-commerce with payment integration and inventory management.",
    icon: <ShoppingCart size={16} />,
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop",
    details: { overview: "Digital storefront for a regional retail chain.", challenges: "Real-time inventory syncing across local branches.", solution: "Node.js middleware with automated stock alerts.", tech: ["React.js", "Node.js", "MongoDB", "Razorpay"] }
  },
  {
    id: 2, title: "Food Delivery App", category: "Mobile Apps",
    description: "Mobile application for food ordering and delivery tracking.",
    icon: <Utensils size={16} />,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format&fit=crop",
    details: { overview: "Localized food delivery network.", challenges: "GPS routing in semi-urban areas.", solution: "Custom landmark-based routing algorithm.", tech: ["Flutter", "Firebase", "Google Maps SDK"] }
  },
  {
    id: 3, title: "Financial CMS", category: "Enterprise",
    description: "Modern corporate website with custom CMS for financial data.",
    icon: <Monitor size={16} />,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    details: { overview: "Secure enterprise CMS for an investment firm.", challenges: "Data compliance and high-speed visualization.", solution: "AES-256 encryption and Canvas-based rendering.", tech: ["Next.js", "PostgreSQL", "Auth0", "Chart.js"] }
  },
  {
    id: 4, title: "HealthConnect", category: "AI Protocol",
    description: "Medical diagnostic interface and patient record management.",
    icon: <Stethoscope size={16} />,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop",
    details: { overview: "AI-assisted diagnostics for clinics.", challenges: "Simplified UI for medical terminology.", solution: "Icon-driven interface with automated reports.", tech: ["React Native", "Python", "FastAPI", "OpenAI"] }
  },
  {
    id: 5, title: "Wearable Sync", category: "Mobile Apps",
    description: "Smartwatch ecosystem for fitness tracking and analysis.",
    icon: <Activity size={16} />,
    image: "https://images.unsplash.com/photo-1510017803434-a899398421b3?q=80&w=1200&auto=format&fit=crop",
    details: { overview: "Fitness ecosystem syncing wearable biometric data.", challenges: "Battery optimization for BLE sync.", solution: "Low Energy Bluetooth (BLE) threading.", tech: ["Kotlin", "Swift", "Bluetooth LE", "SQLite"] }
  },
  {
    id: 6, title: "Real Estate Portal", category: "Web Development",
    description: "Property management with virtual tour modules.",
    icon: <Home size={16} />,
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop",
    details: { overview: "Luxury real estate portal for Southern India.", challenges: "Rendering 4K virtual tours on 3G networks.", solution: "Three.js with progressive loading.", tech: ["Three.js", "Strapi", "Cloudinary", "ElasticSearch"] }
  }
];

export default function OrangePortfolio() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="bg-[#F8FAFC] text-slate-900 font-sans selection:bg-orange-100 antialiased">

      {/* BG Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 left-0 w-[40%] h-[40%] bg-orange-200/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[40%] h-[40%] bg-blue-100/30 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-10 pt-6 md:pt-10 pb-10 md:pb-16">

        {/* Header */}
        <header className="mb-6 md:mb-10">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 mb-2">
            <span className="h-[2px] w-6 bg-orange-600 rounded-full" />
            <span className="text-orange-600 text-[9px] font-black uppercase tracking-[0.3em]">Our Portfolio</span>
          </motion.div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-950 uppercase leading-none">
            ORANGE <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">MEGA.</span>
          </h1>
        </header>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {portfolioData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              onClick={() => setSelectedProject(item)}
              whileHover={{ y: -5 }}
              className="group cursor-pointer bg-white rounded-[1.5rem] flex flex-col overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-400"
            >
              {/* Image */}
              <div className="aspect-[16/9] relative overflow-hidden bg-slate-100">
                <img src={item.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={item.title} />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[7px] font-black uppercase tracking-widest border border-white/50">
                  {item.category}
                </div>
              </div>

              {/* Body */}
              <div className="p-4 md:p-5 flex flex-col flex-1">
                <div className="flex justify-between items-center mb-3">
                  <div className="p-2 bg-orange-50 text-orange-600 rounded-xl group-hover:bg-orange-600 group-hover:text-white transition-colors">
                    {item.icon}
                  </div>
                  <span className="text-[9px] font-bold text-slate-300 tracking-widest uppercase">#0{item.id}</span>
                </div>
                <h3 className="text-base md:text-lg font-black text-slate-900 mb-1 leading-tight">{item.title}</h3>
                <p className="text-slate-500 text-[11px] md:text-xs font-medium line-clamp-2">{item.description}</p>
                <div className="mt-auto pt-3 flex items-center justify-between text-orange-600">
                  <span className="text-[9px] font-black uppercase tracking-widest">View Details</span>
                  <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* DRAWER */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex justify-end">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 250 }}
              drag="x"
              dragConstraints={{ left: 0, right: 100 }}
              dragElastic={0.05}
              onDragEnd={(_, info) => { if (info.offset.x > 80) setSelectedProject(null); }}
              className="relative w-full md:w-[500px] lg:w-[580px] bg-white h-full overflow-y-auto no-scrollbar shadow-2xl flex flex-col touch-pan-y"
            >
              {/* Sticky header */}
              <div className="sticky top-0 z-30 px-4 py-3 md:px-6 md:py-4 bg-white/95 backdrop-blur-md border-b flex justify-between items-center shadow-sm">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-slate-950 text-white rounded-full text-[9px] font-black uppercase tracking-widest active:scale-95 transition-transform"
                >
                  <X size={12} /> Close
                </button>
                <div className="flex flex-col items-end">
                  <span className="text-orange-600 font-black text-[10px] uppercase italic tracking-tighter">Orange Mega</span>
                  <span className="text-slate-300 text-[7px] uppercase tracking-[0.2em] font-bold hidden md:block">Swipe right to close →</span>
                </div>
              </div>

              {/* Hero image */}
              <div className="relative w-full h-[200px] md:h-[280px] shrink-0">
                <img src={selectedProject.image} className="w-full h-full object-cover" alt="Hero" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 md:left-8 pr-5">
                  <h2 className="text-2xl md:text-4xl font-black tracking-tighter text-slate-950 leading-none uppercase">
                    {selectedProject.title}
                  </h2>
                </div>
              </div>

              {/* Content */}
              <div className="px-5 py-6 md:px-8 md:py-8 space-y-6 mb-10">
                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.details.tech.map(t => (
                    <span key={t} className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[9px] font-bold text-slate-500 uppercase tracking-wide">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="space-y-5">
                  <DetailSection icon={<Target />} title="The Mission" text={selectedProject.details.overview} />
                  <DetailSection icon={<Lightbulb />} title="The Challenge" text={selectedProject.details.challenges} />
                  <DetailSection icon={<CheckCircle2 />} title="The Solution" text={selectedProject.details.solution} />
                </div>

                <button className="w-full py-4 bg-orange-600 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-orange-200 flex items-center justify-center gap-2 hover:bg-slate-950 transition-colors">
                  Launch Live Project <ExternalLink size={14} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { scrollbar-width: none; }
      `}</style>
    </div>
  );
}

function DetailSection({ icon, title, text }) {
  return (
    <div className="flex gap-3 items-start">
      <div className="p-2.5 bg-orange-50 text-orange-600 rounded-xl shrink-0 border border-orange-100">
        {React.cloneElement(icon, { size: 16 })}
      </div>
      <div>
        <h4 className="text-[10px] font-black text-slate-950 uppercase mb-1 tracking-widest">{title}</h4>
        <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">{text}</p>
      </div>
    </div>
  );
}