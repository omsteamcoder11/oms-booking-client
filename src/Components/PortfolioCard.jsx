"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, ArrowUpRight, ShoppingCart, Utensils, Monitor,
  Activity, CheckCircle2, Lightbulb, Target, Globe,
  Code2, Layers, Cpu, BarChart2, Briefcase, Loader2
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;

const CATEGORY_ICONS = {
  "e-commerce": <ShoppingCart size={16} />,
  "ecommerce":  <ShoppingCart size={16} />,
  "shop":       <ShoppingCart size={16} />,
  "food":       <Utensils size={16} />,
  "restaurant": <Utensils size={16} />,
  "web development": <Monitor size={16} />,
  "web":        <Monitor size={16} />,
  "website":    <Monitor size={16} />,
  "app":        <Cpu size={16} />,
  "mobile":     <Cpu size={16} />,
  "analytics":  <BarChart2 size={16} />,
  "dashboard":  <BarChart2 size={16} />,
  "design":     <Layers size={16} />,
  "ui":         <Layers size={16} />,
  "api":        <Code2 size={16} />,
  "backend":    <Code2 size={16} />,
  "business":   <Briefcase size={16} />,
  "marketing":  <Activity size={16} />,
};

function getIcon(category = "") {
  const key = category.toLowerCase();
  for (const [keyword, icon] of Object.entries(CATEGORY_ICONS)) {
    if (key.includes(keyword)) return icon;
  }
  return <Globe size={16} />;
}

function parseTech(tech) {
  if (!tech) return [];
  if (Array.isArray(tech)) return tech;
  return tech.split(",").map((t) => t.trim()).filter(Boolean);
}

// ── Skeleton Card ──────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="bg-white rounded-[1.5rem] overflow-hidden border border-slate-200">
      <div className="aspect-[16/9] bg-slate-200 animate-pulse" />
      <div className="p-5 space-y-3">
        <div className="flex justify-between items-center">
          <div className="w-9 h-9 rounded-xl bg-slate-200 animate-pulse" />
          <div className="w-8 h-3 rounded bg-slate-200 animate-pulse" />
        </div>
        <div className="h-4 bg-slate-200 rounded animate-pulse w-2/3" />
        <div className="h-3 bg-slate-200 rounded animate-pulse w-full" />
        <div className="h-3 bg-slate-200 rounded animate-pulse w-4/5" />
        <div className="pt-2 flex justify-between items-center">
          <div className="h-3 w-16 bg-slate-200 rounded animate-pulse" />
          <div className="h-4 w-4 bg-slate-200 rounded animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export default function OrangePortfolio() {
  const [projects, setProjects]               = useState([]);
  const [loading, setLoading]                 = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeCategory, setActiveCategory]   = useState("All");
  const [categories, setCategories]           = useState(["All"]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res  = await fetch(`${API_URL}/api/portfolio`);
        const data = await res.json();
        setProjects(data);
        const unique = ["All", ...new Set(data.map((p) => p.category).filter(Boolean))];
        setCategories(unique);
      } catch (err) {
        console.error("Failed to fetch portfolio:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  useEffect(() => {
    if (!categories.includes(activeCategory)) setActiveCategory("All");
  }, [categories]);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  // Count per category
  const countFor = (cat) =>
    cat === "All"
      ? projects.length
      : projects.filter((p) => p.category === cat).length;

  return (
    <div style={{ backgroundColor: "#F8FAFC" }} className="text-slate-900 font-sans selection:bg-orange-100 antialiased min-h-screen">
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-10 pt-6 md:pt-10 pb-10 md:pb-16">

        <header className="mb-6 md:mb-8">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 mb-2">
            <span className="h-[2px] w-6 bg-orange-600 rounded-full" />
            <span className="text-orange-600 text-[9px] font-black uppercase tracking-[0.3em]">Our Portfolio</span>
          </motion.div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-950 uppercase leading-none mb-6">
            ORANGE <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">MEGA.</span>
          </h1>

          {/* Filter buttons with count */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-orange-600 text-white border-orange-600"
                    : "bg-white text-slate-500 border-slate-200 hover:border-orange-300 hover:text-orange-600"
                }`}
              >
                {cat}
                <span className={`px-1.5 py-0.5 rounded-full text-[8px] font-black ${
                  activeCategory === cat
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-400"
                }`}>
                  {countFor(cat)}
                </span>
              </button>
            ))}
          </div>
        </header>

        {/* Skeleton loading */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {!loading && (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            <AnimatePresence>
              {filtered.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.06 }}
                  onClick={() => setSelectedProject(item)}
                  whileHover={{ y: -5 }}
                  className="group cursor-pointer bg-white rounded-[1.5rem] flex flex-col overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-400"
                >
                  <div className="aspect-[16/9] relative overflow-hidden bg-slate-100">
                    {item.image ? (
                      <img
                        src={item.image}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        alt={item.title}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-orange-50 text-orange-200">
                        <Globe size={48} />
                      </div>
                    )}
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[7px] font-black uppercase tracking-widest border border-slate-200 text-slate-700">
                      {item.category}
                    </div>
                  </div>

                  <div className="p-4 md:p-5 flex flex-col flex-1">
                    <div className="flex justify-between items-center mb-3">
                      <div className="p-2 bg-orange-50 text-orange-600 rounded-xl group-hover:bg-orange-600 group-hover:text-white transition-colors">
                        {getIcon(item.category)}
                      </div>
                      <span className="text-[9px] font-bold text-slate-300 tracking-widest uppercase">
                        #{String(item.id).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="text-base md:text-lg font-black text-slate-900 mb-1 leading-tight">{item.title}</h3>
                    {item.description && (
                      <p className="text-slate-500 text-[11px] md:text-xs font-medium line-clamp-2">{item.description}</p>
                    )}
                    <div className="mt-auto pt-3 flex items-center justify-between text-orange-600">
                      <span className="text-[9px] font-black uppercase tracking-widest">View Details</span>
                      <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-slate-300">
            <span className="text-5xl mb-3">📂</span>
            <p className="text-sm font-bold uppercase tracking-widest">No projects in this category</p>
          </div>
        )}
      </div>

      {/* Detail Drawer */}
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
              style={{ backgroundColor: "#ffffff" }}
              className="relative w-full md:w-[500px] lg:w-[580px] h-full overflow-y-auto no-scrollbar shadow-2xl flex flex-col touch-pan-y"
            >
              <div
                style={{ backgroundColor: "rgba(255,255,255,0.95)" }}
                className="sticky top-0 z-30 px-4 py-3 md:px-6 md:py-4 backdrop-blur-md border-b border-slate-200 flex justify-between items-center shadow-sm"
              >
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

              <div className="relative w-full h-[200px] md:h-[280px] shrink-0">
                {selectedProject.image ? (
                  <img src={selectedProject.image} className="w-full h-full object-cover" alt="Hero" />
                ) : (
                  <div className="w-full h-full bg-orange-50 flex items-center justify-center text-orange-200">
                    <Globe size={64} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 md:left-8 pr-5">
                  <h2 className="text-2xl md:text-4xl font-black tracking-tighter text-slate-950 leading-none uppercase">
                    {selectedProject.title}
                  </h2>
                </div>
              </div>

              <div className="px-5 py-6 md:px-8 md:py-8 space-y-6 mb-10">
                {parseTech(selectedProject.tech).length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {parseTech(selectedProject.tech).map((t) => (
                      <span key={t} className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[9px] font-bold text-slate-500 uppercase tracking-wide">
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <div className="space-y-5">
                  {selectedProject.overview && (
                    <DetailSection icon={<Target />} title="The Mission" text={selectedProject.overview} />
                  )}
                  {selectedProject.challenges && (
                    <DetailSection icon={<Lightbulb />} title="The Challenge" text={selectedProject.challenges} />
                  )}
                  {selectedProject.solution && (
                    <DetailSection icon={<CheckCircle2 />} title="The Solution" text={selectedProject.solution} />
                  )}
                </div>

                {selectedProject.url && (
                  
                    <a href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 transition-all"
                  >
                    🔗 View Live Website
                  </a>
                )}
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