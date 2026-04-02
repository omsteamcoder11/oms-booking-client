import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, Map, Code2, Rocket, Headphones } from "lucide-react";

/* ── Brand tokens ── */
const T = {
  orange:      "#e86c2c",
  orangeLight: "#fff4ed",
  orangeMid:   "#f4894e",
  cream:       "#f2efe8",
  ink:         "#1c1b19",
  inkSoft:     "#2a2825",
  muted:       "#6e6b63",
  border:      "#e0dbd0",
  white:       "#ffffff",
};

const steps = [
  {
    number: "01",
    title: "Discovery",
    desc: "We immerse in your business goals, users, and real constraints to build a shared understanding.",
    icon: Search,
  },
  {
    number: "02",
    title: "Planning",
    desc: "Architecture blueprint, technology stack selection, and clear milestone mapping.",
    icon: Map,
  },
  {
    number: "03",
    title: "Development",
    desc: "Clean, scalable engineering with continuous integration, code reviews, and security audits.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Launch",
    desc: "Comprehensive stress testing followed by a seamless, zero-downtime production deployment.",
    icon: Rocket,
  },
  {
    number: "05",
    title: "Support",
    desc: "Proactive 24/7 monitoring, iterative updates, and ongoing technical evolution.",
    icon: Headphones,
  },
];

const stats = [
  { value: "5",    label: "Phase process" },
  { value: "48h",  label: "Response time" },
  { value: "100%", label: "On-time delivery" },
  { value: "24/7", label: "Support" },
];

/* Scroll-driven orange line */
function AnimatedRule({ containerRef }) {
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const scaleX = useTransform(scrollYProgress, [0.05, 0.5], [0, 1]);
  return (
    <div style={{ position: "relative", height: 2, background: T.border, overflow: "hidden", borderRadius: 2 }}>
      <motion.div style={{
        position: "absolute", inset: 0, borderRadius: 2,
        background: `linear-gradient(90deg, ${T.orange}, ${T.orangeMid})`,
        scaleX, originX: 0,
      }} />
    </div>
  );
}

export default function HowWeWork() {
  const sectionRef = useRef(null);

  return (
    <section ref={sectionRef} style={{ background: T.cream, fontFamily: "inherit", overflow: "hidden" }}>

      <style>{`
        /* ── Layout ── */
        .hww-inner   { max-width: 1100px; margin: 0 auto; padding: clamp(64px,8vw,112px) clamp(20px,5vw,64px); }
        .hww-header  { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-bottom: 36px; }
        .hww-rule    { margin-bottom: 48px; }
        .hww-grid    { display: grid; grid-template-columns: repeat(5,1fr); gap: 10px; margin-bottom: 10px; }
        .hww-stats   { display: grid; grid-template-columns: repeat(4,1fr); border-radius: 14px; overflow: hidden; }

        /* ── Card base ── */
        .hww-card {
          background: ${T.white};
          border: 1px solid ${T.border};
          border-radius: 14px;
          padding: 22px 18px 24px;
          display: flex; flex-direction: column;
          position: relative; overflow: hidden;
          transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease;
          cursor: default;
        }
        .hww-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(0,0,0,0.10);
          border-color: #ccc9c0;
          z-index: 2;
        }
        /* Orange sweep bottom */
        .hww-card::after {
          content: '';
          position: absolute; bottom: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, ${T.orange}, ${T.orangeMid});
          transform: scaleX(0); transform-origin: left;
          transition: transform .28s ease;
        }
        .hww-card:hover::after { transform: scaleX(1); }

        /* ── Icon ring ── */
        .hww-ring {
          width: 42px; height: 42px; border-radius: 10px;
          border: 1px solid ${T.border}; background: ${T.cream};
          display: flex; align-items: center; justify-content: center;
          color: ${T.muted}; margin-bottom: 22px;
          transition: background .2s, border-color .2s, color .2s;
        }
        .hww-card:hover .hww-ring {
          background: ${T.orangeLight};
          border-color: ${T.orange}55;
          color: ${T.orange};
        }

        /* ── Step number ── */
        .hww-num {
          font-size: 10px; font-weight: 700; letter-spacing: .12em;
          color: #c0bdb5; margin: 0 0 6px;
          transition: color .2s;
        }
        .hww-card:hover .hww-num { color: ${T.orange}; }

        /* ── Card title turns orange on hover ── */
        .hww-title {
          font-size: 15px; font-weight: 700;
          color: ${T.ink};
          margin: 0 0 9px;
          letter-spacing: -0.025em;
          line-height: 1.2;
          transition: color .2s ease;
        }
        .hww-card:hover .hww-title { color: ${T.orange}; }

        /* ── Stat cell ── */
        .hww-stat {
          background: ${T.ink};
          padding: 28px 20px;
          text-align: center;
          border-right: 1px solid rgba(255,255,255,0.07);
          position: relative;
          transition: background .22s;
        }
        .hww-stat:last-child { border-right: none; }
        .hww-stat:hover { background: ${T.inkSoft}; }
        /* Orange top accent on stat hover */
        .hww-stat::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0; height: 2px;
          background: linear-gradient(90deg, ${T.orange}, ${T.orangeMid});
          transform: scaleX(0); transform-origin: left;
          transition: transform .25s ease;
        }
        .hww-stat:hover::before { transform: scaleX(1); }

        /* ── Heading word highlight ── */
        .hww-highlight {
          position: relative; display: inline-block;
          color: ${T.orange};
        }
        .hww-highlight::after {
          content: '';
          position: absolute; left: 0; bottom: 2px; right: 0;
          height: 3px; border-radius: 2px;
          background: linear-gradient(90deg, ${T.orange}55, transparent);
        }

        /* ═══════ RESPONSIVE ═══════ */
        @media (max-width: 900px) {
          .hww-grid  { grid-template-columns: repeat(2,1fr) !important; gap: 10px; }
          .hww-stats { grid-template-columns: repeat(2,1fr) !important; }
          .hww-stat  { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.07); }
          .hww-stat:nth-child(odd)  { border-right: 1px solid rgba(255,255,255,0.07); }
          .hww-stat:last-child, .hww-stat:nth-last-child(2):nth-child(odd) { border-bottom: none; }
          .hww-header { flex-direction: column; align-items: flex-start; }
          .hww-header p { text-align: left !important; max-width: 100% !important; }
        }

        @media (max-width: 700px) {
          .hww-grid > *:last-child { grid-column: 1 / -1; }
        }

        @media (max-width: 480px) {
          .hww-grid  { grid-template-columns: 1fr !important; }
          .hww-grid > *:last-child { grid-column: auto; }
          .hww-stats { grid-template-columns: repeat(2,1fr) !important; }
          .hww-stat:nth-child(odd) { border-right: 1px solid rgba(255,255,255,0.07); }
          .hww-stat:nth-child(3), .hww-stat:nth-child(4) { border-top: 1px solid rgba(255,255,255,0.07); }
          .hww-stat { border-bottom: none; }
          .hww-card { padding: 18px 16px 20px; }
        }
      `}</style>

      <div className="hww-inner">

        {/* ── HEADER ── */}
        <motion.div
          className="hww-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <span style={{ width: 20, height: 2, background: T.orange, borderRadius: 2, display: "block" }} />
              <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: T.orange, margin: 0 }}>
                Our process
              </p>
            </div>
            <h2 style={{
              fontSize: "clamp(32px, 5vw, 56px)",
              fontWeight: 800,
              color: T.ink,
              margin: 0,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
            }}>
              How we{" "}
              <span className="hww-highlight">work</span>
            </h2>
          </div>

          <p style={{ fontSize: 14, color: T.muted, margin: 0, maxWidth: 280, lineHeight: 1.75, textAlign: "right" }}>
            A five-phase framework that takes your vision to production —{" "}
            <strong style={{ color: T.ink, fontWeight: 600 }}>reliably, every time.</strong>
          </p>
        </motion.div>

        {/* ── ANIMATED RULE ── */}
        <div className="hww-rule">
          <AnimatedRule containerRef={sectionRef} />
        </div>

        {/* ── STEP CARDS ── */}
        <div className="hww-grid">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                className="hww-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Icon */}
                <div className="hww-ring">
                  <Icon size={16} strokeWidth={1.6} />
                </div>

                {/* Step number */}
                <p className="hww-num">{step.number}</p>

                {/* ── Title — turns orange on hover via .hww-title ── */}
                <p className="hww-title">{step.title}</p>

                {/* Description — stays muted for readability */}
                <p style={{ fontSize: 12.5, color: T.muted, margin: 0, lineHeight: 1.7, flexGrow: 1 }}>
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* ── STATS BLOCK ── */}
        <motion.div
          className="hww-stats"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.18, duration: 0.5 }}
        >
          {stats.map((stat, i) => (
            <div key={stat.label} className="hww-stat">
              <div style={{
                position: "absolute", top: 16, left: 16,
                width: 5, height: 5, borderRadius: "50%",
                background: i === 0 ? T.orange : "rgba(255,255,255,0.15)",
              }} />
              <p style={{
                fontSize: "clamp(28px, 3.5vw, 42px)",
                fontWeight: 800,
                color: T.white,
                margin: "0 0 5px",
                letterSpacing: "-0.045em",
                lineHeight: 1,
              }}>
                {stat.value}
              </p>
              <p style={{ fontSize: 11.5, color: "rgba(255,255,255,0.38)", margin: 0, fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}