"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
import {
  ShieldCheck, Lock, EyeOff, Server,
  Database, CheckCircle2, Zap, ArrowLeft,
} from "lucide-react";

/* ─── Google Fonts ─── */
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300;1,9..40,400&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --orange: #f97316;
      --orange-dark: #ea6c0a;
      --orange-light: #fff7ed;
      --ink: #0a0a0b;
      --slate: #64748b;
      --slate-light: #f1f5f9;
      --white: #ffffff;
      --cream: #faf9f6;
    }
    html { scroll-behavior: smooth; }
    body { background: var(--cream); }
    ::selection { background: #fed7aa; }
  `}</style>
);

/* ─── Char-by-char reveal ─── */
function SplitText({ text, className, delay = 0 }) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.5,
            delay: delay + i * 0.028,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: ch === " " ? "inline" : "inline-block" }}
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </span>
  );
}

/* ─── Section data ─── */
const sections = [
  {
    id: "enc", icon: Lock, tag: "AES-256 · TLS 1.3", title: "Encryption Standards",
    desc: "All client data packets are processed via AES-256 military-grade encryption. Data is encrypted at rest and in transit across our global node network — no exceptions.",
  },
  {
    id: "min", icon: Database, tag: "Zero-sell policy", title: "Data Minimization",
    desc: "We strictly collect only the telemetry required for system optimization. We do not sell, trade, or leak business metrics to third-party marketing entities.",
  },
  {
    id: "srv", icon: Server, tag: "GDPR · CCPA · DPA", title: "Global Node Sovereignty",
    desc: "Depending on your region (US, UK, or Dubai), your data resides on localized servers to comply with regional sovereignty laws and international privacy frameworks.",
  },
  {
    id: "zk", icon: EyeOff, tag: "Zero-knowledge", title: "Zero-Knowledge Architecture",
    desc: "Our Deep Discovery metrics are handled via automated scripts, ensuring that even our engineering leads have limited exposure to sensitive internal business financial data.",
  },
];

const neverList = [
  "Sell your data to third parties",
  "Store passwords in plaintext",
  "Log sensitive financial metrics",
  "Share data cross-border without consent",
];

const badges = ["GDPR", "CCPA", "AES-256", "ISO 27001"];

/* ─── Privacy Card ─── */
function PrivacyCard({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "relative",
        display: "flex",
        gap: "1rem",
        padding: "1.25rem",
        borderRadius: "1.25rem",
        border: "1px solid #e2e8f0",
        background: "#fff",
        overflow: "hidden",
        cursor: "default",
        transition: "border-color 0.3s, box-shadow 0.3s",
      }}
      whileHover={{
        borderColor: "#fdba74",
        boxShadow: "0 12px 40px rgba(249,115,22,0.08)",
      }}
    >
      {/* Hover accent line */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        style={{
          position: "absolute", left: 0, top: "1.25rem", bottom: "1.25rem",
          width: 3, borderRadius: 9999, background: "var(--orange)",
        }}
      />

      {/* Icon */}
      <div style={{
        flexShrink: 0, width: 40, height: 40, borderRadius: "0.75rem",
        background: "#fff7ed", border: "1px solid #fed7aa",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <Icon size={15} color="var(--orange)" />
      </div>

      {/* Text */}
      <div style={{ minWidth: 0 }}>
        <span style={{
          display: "inline-block",
          fontSize: "0.55rem", fontWeight: 900, textTransform: "uppercase",
          letterSpacing: "0.18em", color: "var(--orange)",
          background: "#fff7ed", padding: "2px 8px", borderRadius: 999,
          border: "1px solid #fed7aa", marginBottom: "0.35rem",
          fontFamily: "'DM Sans', sans-serif",
        }}>
          {item.tag}
        </span>
        <h3 style={{
          fontSize: "0.8rem", fontWeight: 700, textTransform: "uppercase",
          letterSpacing: "-0.01em", color: "#0f172a", marginBottom: "0.35rem",
          fontFamily: "'DM Sans', sans-serif",
        }}>{item.title}</h3>
        <p style={{
          fontSize: "0.72rem", color: "#64748b", lineHeight: 1.65,
          fontFamily: "'DM Sans', sans-serif", fontWeight: 400,
        }}>{item.desc}</p>
      </div>
    </motion.div>
  );
}

/* ─── CTA Info strip (no button) ─── */
function CTAStrip() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const bullets = [
    "No commitment required",
    "Response within 24 hrs",
    "End-to-end encrypted call",
  ];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "relative", overflow: "hidden",
        borderRadius: "1.75rem", background: "var(--orange)",
        padding: "2rem", isolation: "isolate",
      }}
    >
      {/* Decorative orbs */}
      {[
        { w: 220, h: 220, top: "-45%", left: "-8%" },
        { w: 140, h: 140, top: "52%", left: "60%" },
        { w: 90,  h: 90,  top: "2%",  left: "84%" },
      ].map((o, i) => (
        <div key={i} aria-hidden="true" style={{
          position: "absolute", borderRadius: "50%", background: "#fff",
          width: o.w, height: o.h, top: o.top, left: o.left,
          opacity: 0.08, pointerEvents: "none",
        }} />
      ))}

      <div style={{ position: "relative", zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
          <Zap size={14} color="rgba(255,237,213,0.9)" fill="currentColor" />
          <span style={{
            fontSize: "0.55rem", fontWeight: 900, textTransform: "uppercase",
            letterSpacing: "0.25em", color: "rgba(255,237,213,0.9)",
            fontFamily: "'DM Sans', sans-serif",
          }}>Get in touch</span>
        </div>

        <h3 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(1.6rem, 4vw, 2.2rem)",
          color: "#fff", lineHeight: 1, marginBottom: "0.5rem",
        }}>
          Ready to get started?
        </h3>

        <p style={{
          color: "rgba(255,237,213,0.75)", fontSize: "0.7rem",
          fontFamily: "'DM Sans', sans-serif", marginBottom: "1rem",
        }}>
          Reach out to our team for a secure discovery session.
        </p>

        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
          {bullets.map((b, i) => (
            <motion.li key={b}
              initial={{ opacity: 0, x: -12 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.4 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <div style={{
                width: 5, height: 5, borderRadius: "50%",
                background: "rgba(255,200,150,0.8)", flexShrink: 0,
              }} />
              <span style={{
                fontSize: "0.6rem", fontWeight: 700, textTransform: "uppercase",
                letterSpacing: "0.1em", color: "rgba(255,237,213,0.7)",
                fontFamily: "'DM Sans', sans-serif",
              }}>{b}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

/* ════════════════════════════════════
   MAIN COMPONENT
════════════════════════════════════ */
export default function Privacy() {
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <>
      <FontLoader />

      <div style={{
        minHeight: "100vh", background: "var(--cream)",
        fontFamily: "'DM Sans', sans-serif", overflowX: "hidden",
      }}>
        {/* Scroll progress bar */}
        <motion.div style={{
          position: "fixed", top: 0, left: 0, height: 3,
          background: "var(--orange)", zIndex: 50,
          width: progressWidth, transformOrigin: "left",
        }} />

        <main style={{ maxWidth: "80rem", margin: "0 auto", padding: "4rem 2rem 6rem" }}>

          {/* ── Back button ── */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{ marginBottom: 40 }}
          >
            <button
              onClick={() => window.history.back()}
              style={{
                display: "inline-flex", alignItems: "center", gap: 7,
                fontSize: 10, fontWeight: 700, letterSpacing: "0.2em",
                textTransform: "uppercase", color: "#9e9b93",
                background: "none", border: "none", cursor: "pointer",
                padding: 0, fontFamily: "'DM Sans', sans-serif",
              }}
              onMouseEnter={e => e.currentTarget.style.color = "#f97316"}
              onMouseLeave={e => e.currentTarget.style.color = "#9e9b93"}
            >
              <ArrowLeft size={12} strokeWidth={2.5} />
              Return to Systems
            </button>
          </motion.div>

          {/* ── HERO SECTION ── */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
            gap: "3rem 4rem", marginBottom: "4rem",
          }}>

            {/* LEFT — sticky heading */}
            <div style={{ position: "sticky", top: "2rem", alignSelf: "start" }}>

              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.5rem",
                  padding: "0.4rem 0.85rem", borderRadius: 999,
                  border: "1px solid #fed7aa", background: "#fff",
                  marginBottom: "1.5rem",
                }}
              >
                <ShieldCheck size={11} color="var(--orange)" />
                <span style={{
                  fontSize: "0.55rem", fontWeight: 900, textTransform: "uppercase",
                  letterSpacing: "0.2em", color: "var(--orange)",
                }}>Security Audit: Passed 2026</span>
              </motion.div>

              {/* Giant heading */}
              <h1 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(4rem, 9vw, 7.5rem)",
                lineHeight: 0.88, color: "#0a0a0b",
                letterSpacing: "0.01em", marginBottom: "1.25rem",
              }}>
                <SplitText text="Privacy" delay={0.1} />
                <br />
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  style={{ color: "var(--orange)", fontStyle: "italic" }}
                >
                  <SplitText text="Security." delay={0.32} />
                </motion.span>
              </h1>

              {/* Rule */}
              <div style={{
                width: 48, height: 3, background: "var(--orange)",
                borderRadius: 999, marginBottom: "1rem",
              }} />

              {/* Protocol label */}
              <p style={{
                fontSize: "0.6rem", fontWeight: 900, textTransform: "uppercase",
                letterSpacing: "0.28em", color: "#94a3b8", marginBottom: "1.25rem",
              }}>Protocol: OMS-DATA-SAFE</p>

              {/* Cert badges */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.75rem" }}>
                {badges.map((b, i) => (
                  <motion.span key={b}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      padding: "0.25rem 0.65rem", fontSize: "0.58rem",
                      fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.12em",
                      color: "#475569", border: "1px solid #e2e8f0", borderRadius: "0.5rem",
                      background: "#fff",
                    }}
                  >{b}</motion.span>
                ))}
              </div>

              {/* Status card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.55 }}
                style={{
                  padding: "1.25rem", borderRadius: "1.25rem",
                  background: "#0a0a0b", display: "flex", flexDirection: "column", gap: "0.6rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <ShieldCheck size={14} color="var(--orange)" />
                  <span style={{
                    fontSize: "0.58rem", fontWeight: 900, textTransform: "uppercase",
                    letterSpacing: "0.15em", color: "var(--orange)",
                  }}>Secure Operation</span>
                </div>
                <p style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.65 }}>
                  Your session is protected by OMS-Firewall v4. No unauthorized logging is permitted across any node.
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <motion.div
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                    style={{ width: 7, height: 7, borderRadius: "50%", background: "#4ade80", flexShrink: 0 }}
                  />
                  <span style={{
                    fontSize: "0.58rem", fontWeight: 900, textTransform: "uppercase",
                    letterSpacing: "0.15em", color: "#4ade80",
                  }}>All systems nominal</span>
                </div>
              </motion.div>
            </div>

            {/* RIGHT — content */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>

              {/* Blockquote */}
              <motion.blockquote
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                style={{
                  borderLeft: "3px solid var(--orange)",
                  paddingLeft: "1.5rem", paddingTop: "0.25rem", paddingBottom: "0.25rem",
                }}
              >
                <p style={{
                  fontSize: "clamp(0.9rem, 1.8vw, 1.1rem)",
                  color: "#475569", lineHeight: 1.65, fontStyle: "italic", fontWeight: 400,
                }}>
                  "At Orange Mega, data privacy isn't just a policy — it's hard-coded into our architecture. We prioritize absolute anonymity and end-to-end encryption."
                </p>
              </motion.blockquote>

              {/* Divider */}
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
                <span style={{
                  fontSize: "0.58rem", fontWeight: 900, textTransform: "uppercase",
                  letterSpacing: "0.25em", color: "#94a3b8", whiteSpace: "nowrap",
                }}>Our Commitments</span>
                <div style={{ flex: 1, height: 1, background: "#e2e8f0" }} />
              </div>

              {/* Privacy cards */}
              <section style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {sections.map((item, i) => (
                  <PrivacyCard key={item.id} item={item} index={i} />
                ))}
              </section>

              {/* Never list */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                style={{
                  padding: "1.25rem", borderRadius: "1.25rem",
                  background: "#fff", border: "1px solid #f1f5f9",
                }}
              >
                <h4 style={{
                  fontSize: "0.6rem", fontWeight: 900, textTransform: "uppercase",
                  letterSpacing: "0.2em", color: "#94a3b8", marginBottom: "0.875rem",
                }}>What we never do</h4>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                  {neverList.map((item, i) => (
                    <motion.li key={item}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07, duration: 0.4 }}
                      style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
                    >
                      <CheckCircle2 size={14} color="#22c55e" style={{ flexShrink: 0 }} />
                      <span style={{ fontSize: "0.85rem", color: "#475569", fontWeight: 500 }}>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* CTA info strip — no button */}
              <CTAStrip />

            </div>
          </div>
        </main>
      </div>
    </>
  );
}