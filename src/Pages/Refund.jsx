"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Cpu, Globe, HardDrive, ShieldCheck, Clock, CreditCard } from "lucide-react";

/* ── Reusable fade-up animation ── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay },
});

/* ── Data ── */
const SECTIONS = [
  {
    icon: Cpu,
    number: "01",
    title: "Architectural Allocation",
    body: "Upon project initiation, we deploy specific high-compute instances and developer modules. Once the discovery phase is complete and core engineering begins, resources are considered locked and non-refundable.",
  },
  {
    icon: Globe,
    number: "02",
    title: "Third-Party Integrations",
    body: "Fees paid for external API licenses, domain acquisitions, or specialised cloud storage are non-refundable as these are settled directly with global providers such as AWS, Azure, and Google Cloud.",
  },
  {
    icon: HardDrive,
    number: "03",
    title: "Data Integrity & Termination",
    body: "In the event of a service termination, all partial codebases remain the intellectual property of Orange Mega Software until final settlement is cleared in full.",
  },
];

const BADGES = [
  { icon: ShieldCheck, label: "Secure Processing" },
  { icon: Clock,       label: "7–10 Business Days" },
  { icon: CreditCard,  label: "Original Method Only" },
];

/* ── Component ── */
export default function RefundPolicy() {
  return (
    <div style={{ minHeight: "100vh", background: "#f8f7f4", fontFamily: "Georgia, serif" }}>

      <style>{`
        .rp-back {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 10px; font-weight: 700; letter-spacing: 0.2em;
          text-transform: uppercase; color: #9e9b93;
          background: none; border: none; cursor: pointer; padding: 0;
          font-family: Georgia, serif; transition: color 0.2s;
        }
        .rp-back:hover { color: #e86c2c; }

        .rp-card {
          background: #ffffff;
          border: 1px solid #e8e4dc;
          border-radius: 16px;
          padding: 28px 24px;
          display: flex;
          gap: 18px;
          transition: border-color 0.2s ease, transform 0.2s ease;
        }
        .rp-card:hover {
          border-color: rgba(232,108,44,0.35);
          transform: translateY(-2px);
        }

        .rp-icon-wrap {
          width: 42px; height: 42px; border-radius: 10px;
          background: #fff4ed; border: 1px solid #f4c9ae;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; margin-top: 2px;
        }

        .rp-badge {
          display: inline-flex; align-items: center; gap: 7px;
          background: #ffffff; border: 1px solid #e0dbd0;
          border-radius: 999px; padding: 7px 14px;
          font-size: 11px; font-weight: 600; color: #4a4740;
          letter-spacing: 0.04em; white-space: nowrap;
          font-family: Georgia, serif;
        }

        @media (max-width: 820px) {
          .rp-layout { grid-template-columns: 1fr !important; gap: 40px !important; }
          .rp-sticky  { position: static !important; }
          .rp-title   { font-size: clamp(44px, 12vw, 72px) !important; }
          .rp-inner   { padding: 40px 20px 64px !important; }
          .rp-badges  { flex-wrap: wrap !important; }
          .rp-legal   { padding: 24px 20px !important; }
        }
      `}</style>

      <div className="rp-inner" style={{ maxWidth: 1060, margin: "0 auto", padding: "52px 40px 80px" }}>

        {/* ── Back ── */}
        <motion.div {...fadeUp(0)} style={{ marginBottom: 52 }}>
          <button className="rp-back" onClick={() => window.history.back()}>
            <ArrowLeft size={12} strokeWidth={2.5} />
            Return to Systems
          </button>
        </motion.div>

        {/* ── Two-column layout ── */}
        <div
          className="rp-layout"
          style={{ display: "grid", gridTemplateColumns: "380px 1fr", gap: 72, alignItems: "start", marginBottom: 56 }}
        >

          {/* Left — sticky hero */}
          <motion.div className="rp-sticky" {...fadeUp(0.05)} style={{ position: "sticky", top: 40 }}>

            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 22 }}>
              <span style={{ width: 22, height: 2, background: "#e86c2c", borderRadius: 2 }} />
              <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#e86c2c" }}>
                Policy Document
              </span>
            </div>

            <h1
              className="rp-title"
              style={{
                fontSize: "clamp(52px, 6vw, 76px)",
                fontWeight: 900,
                lineHeight: 0.9,
                letterSpacing: "-0.04em",
                color: "#1c1b19",
                margin: "0 0 22px",
              }}
            >
              Refund<br />
              <span style={{ color: "#e86c2c", fontStyle: "italic" }}>Protocols.</span>
            </h1>

            <div style={{ width: 44, height: 3, background: "#e86c2c", borderRadius: 2, marginBottom: 22 }} />

            <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#b0ada5", margin: "0 0 28px" }}>
              Version 4.2 &nbsp;·&nbsp; Enterprise Governance
            </p>

            <p style={{ fontSize: 13.5, color: "#6e6b63", lineHeight: 1.85, margin: 0 }}>
              Our refund framework protects both client investments and engineering commitments. Please review each clause carefully before initiating a project.
            </p>
          </motion.div>

          {/* Right — policy cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {SECTIONS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div key={s.number} {...fadeUp(0.1 + i * 0.09)} className="rp-card">
                  <div className="rp-icon-wrap">
                    <Icon size={17} strokeWidth={1.6} color="#e86c2c" />
                  </div>
                  <div>
                    <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", color: "#c0bdb5", margin: "0 0 4px", textTransform: "uppercase" }}>
                      {s.number}
                    </p>
                    <h3 style={{ fontSize: 15, fontWeight: 800, color: "#1c1b19", margin: "0 0 9px", letterSpacing: "-0.02em" }}>
                      {s.title}
                    </h3>
                    <p style={{ fontSize: 13.5, color: "#6e6b63", margin: 0, lineHeight: 1.75 }}>
                      {s.body}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── Legal footer block ── */}
        <motion.div
          {...fadeUp(0.38)}
          className="rp-legal"
          style={{
            background: "#1c1b19",
            borderRadius: 16,
            padding: "28px 32px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div className="rp-badges" style={{ display: "flex", gap: 8 }}>
            {BADGES.map(({ icon: Icon, label }) => (
              <div key={label} className="rp-badge">
                <Icon size={12} color="#e86c2c" strokeWidth={2} />
                {label}
              </div>
            ))}
          </div>

          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.42)", margin: 0, lineHeight: 1.8, maxWidth: 700 }}>
            <strong style={{ color: "rgba(255,255,255,0.72)", fontWeight: 600 }}>Legal Notice — </strong>
            Refunds are processed exclusively via the original payment method used at the time of purchase. Settlements may take 7–10 business days depending on international banking protocols. Disputes must be raised within 14 days of the invoice date.
          </p>
        </motion.div>

      </div>
    </div>
  );
}