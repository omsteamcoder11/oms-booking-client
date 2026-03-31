"use client";

/**
 * GlassPortal — fully prop-driven, zero hardcoded content.
 *
 * Props:
 *   brand     { name: string, highlight: string }
 *   tagline   string
 *   badge     string
 *   stats     Array<{ label, value?, suffix?, display? }>
 *             - value+suffix  → animated counter
 *             - display       → static string (e.g. "99.9%")
 *   services  Array<{ id, title, desc, tags[], rgb, icon? }>
 *             - rgb: CSS RGB triple e.g. "249,115,22"
 *             - icon: any React node (defaults to a built-in icon)
 *
 * All props fall back to defaults — works out of the box.
 */

import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";

// ─── BUILT-IN ICON SET ────────────────────────────────────────────────────────

const ICONS = {
  grid: (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.2" stroke="currentColor" className="w-6 h-6">
      <path d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z"/>
      <path d="M8 12h8M12 8v8"/>
    </svg>
  ),
  mobile: (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.2" stroke="currentColor" className="w-6 h-6">
      <rect x="7" y="2" width="10" height="20" rx="2"/>
      <circle cx="12" cy="18" r="1" fill="currentColor"/>
    </svg>
  ),
  chart: (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.2" stroke="currentColor" className="w-6 h-6">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
      <polyline points="16 7 22 7 22 13"/>
    </svg>
  ),
  globe: (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.2" stroke="currentColor" className="w-6 h-6">
      <circle cx="12" cy="12" r="10"/>
      <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>
    </svg>
  ),
};

// ─── DEFAULTS ─────────────────────────────────────────────────────────────────

const DEFAULT_BRAND   = { name: "ORANGE MEGA", highlight: "SOFTWARE." };
const DEFAULT_TAGLINE = "Full-spectrum digital infrastructure for companies that refuse to slow down.";
const DEFAULT_BADGE   = "System Core · Live";

const DEFAULT_STATS = [
  { label: "Projects Shipped", value: 340, suffix: "+" },
  { label: "Uptime SLA",       display: "99.9%" },
  { label: "Countries Served", value: 47 },
  { label: "Avg. Load Time",   display: "0.8s" },
];

const DEFAULT_SERVICES = [
  {
    id: "01", title: "Enterprise & MLM",
    desc: "Scalable logic engines for global synchronisation and extreme throughput operations.",
    tags: ["CRM", "ERP", "Sync Engine"],
    rgb: "249,115,22", icon: ICONS.grid,
  },
  {
    id: "02", title: "Mobile Development",
    desc: "Next-gen iOS & Android experiences with fluid, physics-driven interface motion.",
    tags: ["iOS", "Android", "Flutter"],
    rgb: "168,85,247", icon: ICONS.mobile,
  },
  {
    id: "03", title: "Digital Growth",
    desc: "Algorithmic SEO systems and performance marketing built for total market capture.",
    tags: ["SEO", "SMM", "Analytics"],
    rgb: "59,130,246", icon: ICONS.chart,
  },
  {
    id: "04", title: "Web Technology",
    desc: "Ultra-fast Next.js architectures deployed across global edge compute networks.",
    tags: ["Next.js", "Edge", "CDN"],
    rgb: "16,185,129", icon: ICONS.globe,
  },
];

// ─── ANIMATED COUNTER ─────────────────────────────────────────────────────────

function Counter({ to = 0, suffix = "" }) {
  const [val, setVal]         = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || to === 0) return;
    let cur = 0;
    const step  = Math.max(1, Math.ceil(to / 60));
    const timer = setInterval(() => {
      cur = Math.min(cur + step, to);
      setVal(cur);
      if (cur >= to) clearInterval(timer);
    }, 18);
    return () => clearInterval(timer);
  }, [visible, to]);

  return <span ref={ref}>{val}{suffix}</span>;
}

// ─── TILT CARD ────────────────────────────────────────────────────────────────

function TiltCard({ item, index }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 200, damping: 25 });
  const sy = useSpring(my, { stiffness: 200, damping: 25 });

  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6]);
  const glareX  = useTransform(sx, [-0.5, 0.5], ["0%", "100%"]);
  const glareY  = useTransform(sy, [-0.5, 0.5], ["0%", "100%"]);

  const onMove  = (e) => {
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width  - 0.5);
    my.set((e.clientY - r.top)  / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); setHovered(false); };
  const onClick = () => { setClicked(true); setTimeout(() => setClicked(false), 600); };

  const rgb = item.rgb ?? "99,102,241";

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1200 }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
      className="relative group cursor-pointer select-none"
      role="button"
      tabIndex={0}
      aria-label={`${item.title} service`}
    >
      {/* Hover outer glow */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="absolute -inset-px rounded-[26px] pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 50% 0%, rgba(${rgb},0.45) 0%, transparent 70%)` }}
      />

      {/* Card shell */}
      <div
        className="relative rounded-[26px] overflow-hidden flex flex-col h-full"
        style={{
          background: "linear-gradient(145deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02))",
          border: "1px solid rgba(255,255,255,0.10)",
          boxShadow: hovered
            ? `0 28px 70px rgba(0,0,0,0.55), 0 0 0 1px rgba(${rgb},0.28)`
            : "0 8px 28px rgba(0,0,0,0.4)",
          backdropFilter: "blur(24px)",
          transition: "box-shadow 0.4s ease",
        }}
      >
        {/* Mouse-tracked glare */}
        <motion.div
          className="absolute inset-0 pointer-events-none rounded-[26px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.07) 0%, transparent 60%)`,
          }}
        />

        {/* Click ripple */}
        <AnimatePresence>
          {clicked && (
            <motion.div
              key="ripple"
              initial={{ scale: 0, opacity: 0.5 }}
              animate={{ scale: 4, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="absolute inset-0 m-auto w-14 h-14 rounded-full pointer-events-none"
              style={{ background: `rgba(${rgb},0.22)` }}
            />
          )}
        </AnimatePresence>

        {/* Top accent stripe */}
        <div
          className="h-[2px] w-full shrink-0"
          style={{ background: `linear-gradient(90deg, transparent, rgba(${rgb},0.9) 50%, transparent)` }}
        />

        <div className="p-6 flex flex-col h-full gap-5">
          {/* Header row */}
          <div className="flex items-start justify-between">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{
                background: `rgba(${rgb},0.12)`,
                border: `1px solid rgba(${rgb},0.22)`,
                color: `rgb(${rgb})`,
                boxShadow: `0 4px 16px rgba(${rgb},0.18)`,
              }}
            >
              <motion.div
                animate={{ rotate: hovered ? 360 : 0 }}
                transition={{ duration: 0.55, ease: "easeInOut" }}
              >
                {item.icon ?? ICONS.grid}
              </motion.div>
            </div>
            <span
              className="font-mono text-[10px] font-bold tracking-[0.2em] pt-1"
              style={{ color: `rgba(${rgb},0.55)` }}
            >
              {item.id}
            </span>
          </div>

          {/* Body */}
          <div className="flex flex-col gap-2 flex-grow">
            <h3 className="text-[1.05rem] font-bold text-white leading-snug tracking-tight">
              {item.title}
            </h3>
            <p className="text-[0.76rem] leading-relaxed font-medium" style={{ color: "rgba(255,255,255,0.38)" }}>
              {item.desc}
            </p>
          </div>

          {/* Tags */}
          {item.tags?.length > 0 && (
            <div
              className="pt-4 flex flex-wrap gap-1.5"
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-[0.16em]"
                  style={{
                    background: `rgba(${rgb},0.08)`,
                    border: `1px solid rgba(${rgb},0.16)`,
                    color: `rgba(${rgb},0.85)`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ─── ORB CURSOR ───────────────────────────────────────────────────────────────

function OrbCursor() {
  const cx = useMotionValue(-200);
  const cy = useMotionValue(-200);
  const sx = useSpring(cx, { stiffness: 80, damping: 18 });
  const sy = useSpring(cy, { stiffness: 80, damping: 18 });

  useEffect(() => {
    const fn = (e) => { cx.set(e.clientX - 200); cy.set(e.clientY - 200); };
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, []);

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className="fixed top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none z-0 mix-blend-screen"
      aria-hidden="true"
    >
      <div className="w-full h-full rounded-full bg-indigo-500/10 blur-[90px]" />
    </motion.div>
  );
}

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────

export default function GlassPortal({
  brand    = DEFAULT_BRAND,
  tagline  = DEFAULT_TAGLINE,
  badge    = DEFAULT_BADGE,
  stats    = DEFAULT_STATS,
  services = DEFAULT_SERVICES,
}) {
  return (
    <section
      className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center py-10 px-6"
      style={{ background: "#04060f" }}
    >
      {/* ── Atmosphere ── */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <motion.div
          animate={{ scale: [1, 1.15, 1], x: [0, 80, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-15%] right-[-5%] w-[900px] h-[900px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)", filter: "blur(60px)" }}
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], x: [0, -40, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] left-[-5%] w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(249,115,22,0.16) 0%, transparent 70%)", filter: "blur(60px)" }}
        />
        <motion.div
          animate={{ opacity: [0.06, 0.18, 0.06] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[40vh] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(14,165,233,0.1) 0%, transparent 70%)", filter: "blur(80px)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)", backgroundSize: "36px 36px" }}
        />
        <motion.div
          animate={{ y: ["-100%", "200%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear", repeatDelay: 5 }}
          className="absolute inset-x-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.35), transparent)" }}
        />
      </div>

      <OrbCursor />

      <div className="relative z-10 w-full max-w-6xl mx-auto">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-5"
        >
          <div
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-[0.25em]"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.10)",
              color: "rgba(255,255,255,0.55)",
              backdropFilter: "blur(12px)",
            }}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
            </span>
            {badge}
          </div>
        </motion.div>

        {/* Headline */}
        <div className="text-center mb-4">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-black italic leading-none tracking-tighter select-none"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.75rem)", fontFamily: "'Georgia', serif" }}
          >
            <span className="text-white">{brand.name} </span>
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.32) 100%)" }}
            >
              {brand.highlight}
            </span>
          </motion.h1>

          {tagline && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm font-medium tracking-wide mt-3 max-w-sm mx-auto"
              style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'Georgia', serif" }}
            >
              {tagline}
            </motion.p>
          )}
        </div>

        {/* Stats strip */}
        {stats?.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            className="flex justify-center gap-8 md:gap-12 mb-8 md:mb-10 flex-wrap"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-xl md:text-2xl font-black text-white tracking-tight tabular-nums">
                  {stat.display
                    ? stat.display
                    : <Counter to={stat.value ?? 0} suffix={stat.suffix ?? ""} />}
                </div>
                <div
                  className="text-[9px] uppercase tracking-[0.2em] mt-1"
                  style={{ color: "rgba(255,255,255,0.28)" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Cards */}
        {services?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((item, i) => (
              <TiltCard key={item.id ?? i} item={item} index={i} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}