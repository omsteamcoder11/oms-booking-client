"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowUpRight,
  ShoppingCart,
  Utensils,
  Monitor,
  Stethoscope,
  Activity,
  Home,
  CheckCircle2,
  Lightbulb,
  Target,
  ExternalLink
} from "lucide-react";

const portfolioData = [
  {
    id: 1,
    title: "E-Comm Solution",
    category: "Web Development",
    description: "Complete e-commerce with payment integration and inventory management.",
    icon: <ShoppingCart size={18} />,
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop",
    details: {
      overview: "Digital storefront for a regional retail chain.",
      challenges: "Real-time inventory syncing across local branches.",
      solution: "Node.js middleware with automated stock alerts.",
      tech: ["React.js", "Node.js", "MongoDB", "Razorpay"]
    }
  },
  {
    id: 2,
    title: "Food Delivery App",
    category: "Mobile Apps",
    description: "Mobile application for food ordering and delivery tracking.",
    icon: <Utensils size={18} />,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format&fit=crop",
    details: {
      overview: "Localized food delivery network.",
      challenges: "GPS routing in semi-urban areas.",
      solution: "Custom landmark-based routing algorithm.",
      tech: ["Flutter", "Firebase", "Google Maps SDK"]
    }
  },
  {
    id: 3,
    title: "Financial CMS",
    category: "Enterprise",
    description: "Modern corporate website with custom CMS for financial data.",
    icon: <Monitor size={18} />,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    details: {
      overview: "Secure enterprise CMS for an investment firm.",
      challenges: "Data compliance and high-speed visualization.",
      solution: "AES-256 encryption and Canvas-based rendering.",
      tech: ["Next.js", "PostgreSQL", "Auth0", "Chart.js"]
    }
  },
  {
    id: 4,
    title: "HealthConnect",
    category: "AI Protocol",
    description: "Medical diagnostic interface and patient record management.",
    icon: <Stethoscope size={18} />,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop",
    details: {
      overview: "AI-assisted diagnostics for clinics.",
      challenges: "Simplified UI for medical terminology.",
      solution: "Icon-driven interface with automated reports.",
      tech: ["React Native", "Python", "FastAPI", "OpenAI"]
    }
  },
  {
    id: 5,
    title: "Wearable Sync",
    category: "Mobile Apps",
    description: "Smartwatch ecosystem for fitness tracking and analysis.",
    icon: <Activity size={18} />,
    image: "https://images.unsplash.com/photo-1510017803434-a899398421b3?q=80&w=1200&auto=format&fit=crop",
    details: {
      overview: "Fitness ecosystem syncing wearable biometric data.",
      challenges: "Battery optimization for BLE sync.",
      solution: "Low Energy Bluetooth (BLE) threading.",
      tech: ["Kotlin", "Swift", "Bluetooth LE", "SQLite"]
    }
  },
  {
    id: 6,
    title: "Real Estate Portal",
    category: "Web Development",
    description: "Property management with virtual tour modules.",
    icon: <Home size={18} />,
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop",
    details: {
      overview: "Luxury real estate portal for Southern India.",
      challenges: "Rendering 4K virtual tours on 3G networks.",
      solution: "Three.js with progressive loading.",
      tech: ["Three.js", "Strapi", "Cloudinary", "ElasticSearch"]
    }
  }
];

export default function OrangePortfolio() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-orange-100 antialiased">
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-5%] left-[-5%] w-[50%] h-[50%] bg-orange-200/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[50%] h-[50%] bg-blue-100/30 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 py-10 md:px-12 md:py-20">
        
        {/* Header */}
        <header className="mb-12 md:mb-16">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 mb-4">
            <span className="h-[2px] w-8 bg-orange-600 rounded-full" />
            <span className="text-orange-600 text-[10px] font-black uppercase tracking-[0.3em]">Our Portfolio</span>
          </motion.div>
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-black tracking-tight text-slate-950 uppercase leading-none">
            ORANGE <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">MEGA.</span>
          </h1>
        </header>

        {/* 6 Card Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {portfolioData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedProject(item)}
              whileHover={{ y: -8 }}
              className="group cursor-pointer bg-white rounded-[2.5rem] flex flex-col h-full overflow-hidden 
                         border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-500 
                         w-full max-w-[400px] mx-auto md:mx-0"
            >
              <div className="aspect-[16/10] relative overflow-hidden bg-slate-100">
                <img src={item.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={item.title} />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border border-white/50">
                  {item.category}
                </div>
              </div>

              <div className="p-7 flex flex-col flex-1">
                <div className="flex justify-between items-center mb-4">
                  <div className="p-3 bg-orange-50 text-orange-600 rounded-2xl group-hover:bg-orange-600 group-hover:text-white transition-colors">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-bold text-slate-300 tracking-widest uppercase">#0{item.id}</span>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2 leading-tight">{item.title}</h3>
                <p className="text-slate-500 text-sm font-medium line-clamp-2">{item.description}</p>
                <div className="mt-auto pt-6 flex items-center justify-between text-orange-600">
                  <span className="text-[10px] font-black uppercase tracking-widest">View Details</span>
                  <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* DRAWER WITH SWIPE-TO-CLOSE FIX */}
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
              onDragEnd={(_, info) => {
                if (info.offset.x > 80) setSelectedProject(null);
              }}
              // FIXED: Added pt-16 (mobile) and pt-20 (desktop) to clear your site header
              className="relative w-full md:w-[550px] lg:w-[650px] bg-white h-full overflow-y-auto no-scrollbar shadow-2xl flex flex-col touch-pan-y pt-16 md:pt-20"
            >
              {/* STICKY DRAWER HEADER */}
              <div className="sticky top-0 z-30 p-4 bg-white/95 backdrop-blur-md border-b flex justify-between items-center md:p-6 shadow-sm">
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-slate-950 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl active:scale-95 transition-transform"
                >
                  <X size={14} /> Close
                </button>
                <div className="flex flex-col items-end">
                  <span className="text-orange-600 font-black text-[10px] uppercase italic tracking-tighter leading-none">Orange Mega</span>
                  <span className="text-slate-300 text-[8px] uppercase tracking-[0.2em] mt-1 font-bold hidden md:block">Swipe right to close →</span>
                </div>
              </div>

              {/* Detail Content Hero Section */}
              <div className="relative w-full h-[250px] md:h-[400px] shrink-0">
                <img src={selectedProject.image} className="w-full h-full object-cover" alt="Hero" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 md:left-10 pr-6">
                   <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter text-slate-950 leading-none uppercase">
                     {selectedProject.title}
                   </h2>
                </div>
              </div>

              {/* Scrollable Detail Body */}
              <div className="px-6 py-10 md:px-12 md:py-16 space-y-12 mb-20">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.details.tech.map(t => (
                    <span key={t} className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="space-y-12">
                   <DetailSection icon={<Target />} title="The Mission" text={selectedProject.details.overview} />
                   <DetailSection icon={<Lightbulb />} title="The Challenge" text={selectedProject.details.challenges} />
                   <DetailSection icon={<CheckCircle2 />} title="The Solution" text={selectedProject.details.solution} />
                </div>

                <button className="w-full py-6 bg-orange-600 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-orange-200 flex items-center justify-center gap-2 hover:bg-slate-950 transition-colors">
                  Launch Live Project <ExternalLink size={16} />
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
    <div className="flex gap-5 items-start">
      <div className="p-4 bg-orange-50 text-orange-600 rounded-2xl shrink-0 border border-orange-100 shadow-sm">
        {React.cloneElement(icon, { size: 22 })}
      </div>
      <div>
        <h4 className="text-sm font-black text-slate-950 uppercase mb-2 tracking-widest">{title}</h4>
        <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">{text}</p>
      </div>
    </div>
  );
}