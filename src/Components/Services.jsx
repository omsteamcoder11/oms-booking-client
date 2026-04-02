import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Monitor,
  Smartphone,
  Layers,
  ShoppingCart,
  BarChart2,
  Shield,
  ArrowUpRight,
} from "lucide-react";

/* ─────────────────────────────────────────────
   DESIGN TOKENS
───────────────────────────────────────────── */
const tokens = {
  bg: "#f5f4f0",
  surface: "#ffffff",
  border: "#ebe9e4",
  borderHover: "#d4d0c8",
  text: {
    primary: "#111111",
    secondary: "#888888",
    muted: "#bbbbbb",
  },
  radius: {
    card: "20px",
    icon: "14px",
    tag: "40px",
  },
  shadow: {
    card: "0 2px 8px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)",
    cardHover: "0 20px 48px rgba(0,0,0,0.13)",
  },
  font: {
    display: "'Syne', sans-serif",
    body: "'DM Sans', sans-serif",
    mono: "'DM Mono', monospace",
  },
};

/* ─────────────────────────────────────────────
   SERVICE DATA
───────────────────────────────────────────── */
const services = [
  {
    id: "web-development",
    route: "/services/web-development",
    num: "01",
    icon: Monitor,
    name: "Web Development",
    tag: "Full-Stack",
    desc: "Custom web apps built with modern frameworks — performant, secure, and architected to grow with your product.",
    accent: "#ff4d00",
    accentBg: "#fff3ee",
    accentBgHover: "#ffe4d6",
  },
  {
    id: "mobile-development",
    route: "/services/mobile-development",
    num: "02",
    icon: Smartphone,
    name: "Mobile Development",
    tag: "iOS & Android",
    desc: "Native and cross-platform apps with smooth UX, offline support, and a tight design-to-code feedback loop.",
    accent: "#0057ff",
    accentBg: "#eef3ff",
    accentBgHover: "#dce8ff",
  },
  {
    id: "ui-ux-design",
    route: "/services/ui-ux-design",
    num: "03",
    icon: Layers,
    name: "UI / UX Design",
    tag: "Design Systems",
    desc: "Component-driven systems grounded in user research. Every pixel justified, every interaction purposeful.",
    accent: "#7c3aed",
    accentBg: "#f3eeff",
    accentBgHover: "#e7dcff",
  },
  {
    id: "ecommerce",
    route: "/services/ecommerce",
    num: "04",
    icon: ShoppingCart,
    name: "E-commerce",
    tag: "Shopify / Custom",
    desc: "End-to-end commerce: checkout flows, inventory sync, multi-currency, and a powerful merchant dashboard.",
    accent: "#00935c",
    accentBg: "#edfaf3",
    accentBgHover: "#d5f5e4",
  },
  {
    id: "digital-marketing",
    route: "/services/digital-marketing",
    num: "05",
    icon: BarChart2,
    name: "Digital Marketing",
    tag: "SEO & Growth",
    desc: "Data-informed SEO and paid acquisition that compound over time and convert at the bottom of the funnel.",
    accent: "#d97706",
    accentBg: "#fffbeb",
    accentBgHover: "#fef3c7",
  },
  {
    id: "cybersecurity",
    route: "/services/cybersecurity",
    num: "06",
    icon: Shield,
    name: "Cybersecurity",
    tag: "Audits & Hardening",
    desc: "Threat modelling, penetration testing, and infra hardening aligned with ISO 27001 and OWASP top ten.",
    accent: "#e11d48",
    accentBg: "#fff1f4",
    accentBgHover: "#ffd6df",
  },
];

/* ─────────────────────────────────────────────
   ANIMATION VARIANTS
───────────────────────────────────────────── */
const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ─────────────────────────────────────────────
   SERVICE CARD
───────────────────────────────────────────── */
function ServiceCard({ service }) {
  const navigate = useNavigate();
  const Icon = service.icon;

  const handleNavigate = () => navigate(service.route);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleNavigate();
    }
  };

  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      onClick={handleNavigate}
      onKeyDown={handleKeyDown}
      role="link"
      tabIndex={0}
      aria-label={`Learn about ${service.name}`}
      className="service-card"
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        background: tokens.surface,
        borderRadius: tokens.radius.card,
        border: `1.5px solid #e0ddd7`,
        padding: "36px 32px",
        cursor: "pointer",
        outline: "none",
        boxShadow: tokens.shadow.card,
        transition: "box-shadow 0.22s ease, border-color 0.22s ease",
        height: "100%",
        boxSizing: "border-box",
        "--ac": service.accent,
        "--ac-bg": service.accentBg,
        "--ac-bg-h": service.accentBgHover,
      }}
    >
      {/* Top accent strip */}
      <span
        aria-hidden="true"
        className="card-strip"
        style={{
          position: "absolute",
          top: 0,
          left: 28,
          right: 28,
          height: 3,
          borderRadius: "0 0 6px 6px",
          background: service.accent,
          opacity: 0,
          transition: "opacity 0.25s ease",
        }}
      />

      {/* Card number */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 32,
          right: 32,
          fontFamily: tokens.font.mono,
          fontSize: 10,
          letterSpacing: "0.1em",
          color: tokens.text.muted,
        }}
      >
        {service.num}
      </span>

      {/* Icon */}
      <div
        aria-hidden="true"
        className="card-icon"
        style={{
          width: 52,
          height: 52,
          borderRadius: tokens.radius.icon,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: service.accentBg,
          marginBottom: 28,
          transition: "background 0.25s ease",
          flexShrink: 0,
        }}
      >
        <Icon size={22} strokeWidth={1.8} style={{ color: service.accent }} />
      </div>

      {/* Name */}
      <h3
        style={{
          fontFamily: tokens.font.display,
          fontSize: 20,
          fontWeight: 700,
          color: tokens.text.primary,
          marginBottom: 12,
          lineHeight: 1.2,
          letterSpacing: "-0.02em",
        }}
      >
        {service.name}
      </h3>

      {/* Description */}
      <p
        style={{
          fontFamily: tokens.font.body,
          fontSize: 13.5,
          color: tokens.text.secondary,
          lineHeight: 1.75,
          flex: 1,
          marginBottom: 32,
        }}
      >
        {service.desc}
      </p>

      {/* Footer */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Tag pill */}
        <span
          style={{
            fontFamily: tokens.font.mono,
            fontSize: 10,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            padding: "5px 12px",
            borderRadius: tokens.radius.tag,
            background: service.accentBg,
            color: service.accent,
          }}
        >
          {service.tag}
        </span>

        {/* Arrow */}
        <div
          aria-hidden="true"
          className="card-arrow"
          style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            border: `1.5px solid ${tokens.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition:
              "background 0.2s ease, border-color 0.2s ease, transform 0.2s ease",
            flexShrink: 0,
            position: "relative",
          }}
        >
          <ArrowUpRight
            size={13}
            strokeWidth={2}
            style={{
              color: tokens.text.muted,
              position: "absolute",
              transition: "opacity 0.2s",
            }}
            className="arrow-default"
          />
          <ArrowUpRight
            size={13}
            strokeWidth={2}
            style={{
              color: "#fff",
              position: "absolute",
              opacity: 0,
              transition: "opacity 0.2s",
            }}
            className="arrow-hover"
          />
        </div>
      </div>
    </motion.article>
  );
}

/* ─────────────────────────────────────────────
   MAIN SECTION
───────────────────────────────────────────── */
export default function ServicesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500&family=DM+Mono:wght@400&display=swap');

        /* ── Hover states ── */
        .service-card:hover .card-strip   { opacity: 1 !important; }
        .service-card:hover .card-icon    { background: var(--ac-bg-h) !important; }
        .service-card:hover               { box-shadow: 0 20px 48px rgba(0,0,0,0.13) !important; border-color: #c8c4bc !important; }
        .service-card:hover .card-arrow   { background: var(--ac) !important; border-color: var(--ac) !important; transform: translate(2px,-2px); }
        .service-card:hover .arrow-default { opacity: 0 !important; }
        .service-card:hover .arrow-hover   { opacity: 1 !important; }
        .service-card:focus-visible        { box-shadow: 0 0 0 3px var(--ac), 0 20px 48px rgba(0,0,0,0.13) !important; }

        /* ── Responsive grid ── */
        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        /* Tablet: 2 columns */
        @media (max-width: 900px) {
          .services-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        /* Mobile: 1 column */
        @media (max-width: 560px) {
          .services-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }
        }

        /* ── Responsive section padding ── */
        .services-section {
          padding: 80px 40px 100px;
        }

        @media (max-width: 768px) {
          .services-section {
            padding: 60px 24px 72px;
          }
        }

        @media (max-width: 480px) {
          .services-section {
            padding: 48px 16px 60px;
          }
        }

        /* ── Responsive header layout ── */
        .services-header {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 32px;
          margin-bottom: 56px;
        }

        @media (max-width: 640px) {
          .services-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
            margin-bottom: 40px;
          }
          .services-subtext {
            max-width: 100% !important;
            align-self: auto !important;
          }
        }

        /* ── Responsive card padding ── */
        @media (max-width: 480px) {
          .service-card {
            padding: 28px 24px !important;
          }
        }
      `}</style>

      <section
        ref={ref}
        aria-labelledby="services-heading"
        className="services-section"
        style={{ background: tokens.bg }}
      >
        <div style={{ maxWidth: 1140, margin: "0 auto" }}>

          {/* ── Header ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="services-header"
          >
            <div>
              {/* Eyebrow */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 18,
                }}
              >
                <span
                  style={{
                    width: 22,
                    height: 1,
                    background: tokens.text.muted,
                    display: "block",
                  }}
                />
                <span
                  style={{
                    fontFamily: tokens.font.mono,
                    fontSize: 11,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: tokens.text.muted,
                  }}
                >
                  What we build
                </span>
              </div>

              {/* Heading */}
              <h2
                id="services-heading"
                style={{
                  fontFamily: tokens.font.display,
                  fontSize: "clamp(32px, 4.5vw, 58px)",
                  fontWeight: 800,
                  lineHeight: 1.06,
                  letterSpacing: "-0.04em",
                  color: tokens.text.primary,
                  margin: 0,
                }}
              >
                Services built
                <br />
                for{" "}
                <em style={{ fontStyle: "italic", fontWeight: 600 }}>
                  real impact
                </em>
              </h2>
            </div>

            {/* Subtext */}
            <p
              className="services-subtext"
              style={{
                fontFamily: tokens.font.body,
                fontSize: 14,
                color: tokens.text.secondary,
                lineHeight: 1.75,
                maxWidth: 280,
                alignSelf: "flex-end",
                margin: 0,
              }}
            >
              End-to-end digital engineering for businesses that need to move
              fast and scale with confidence.
            </p>
          </motion.div>

          {/* ── Grid ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            role="list"
            aria-label="Our services"
            className="services-grid"
          >
            {services.map((service) => (
              <div key={service.id} role="listitem" style={{ display: "flex" }}>
                <ServiceCard service={service} />
              </div>
            ))}
          </motion.div>

          {/* ── Footer count ── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            style={{ marginTop: 36 }}
          >
            <span
              style={{
                fontFamily: tokens.font.mono,
                fontSize: 11,
                letterSpacing: "0.1em",
                color: tokens.text.muted,
              }}
            >
              — 06 core capabilities
            </span>
          </motion.div>

        </div>
      </section>
    </>
  );
}