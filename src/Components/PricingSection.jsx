import { useState, useEffect, useRef } from "react";

const PLANS = [
  {
    id: "silver",
    name: "Silver",
    tagline: "Perfect for startups",
    price: "₹8,000",
    priceNote: "one-time / project",
    badge: null,
    featured: false,
    btnLabel: "Get Started",
    features: [
      "1 Free Domain Name",
      "5 Pages — Basic Design",
      "Unlimited Product Listing",
      "Business Email (Webmail)",
      "Unlimited Images & Videos",
      "Unlimited Bandwidth / Space",
      "100% Responsive Website",
      "Social Media Integration",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    tagline: "Most popular choice",
    price: "₹12,000",
    priceNote: "one-time / project",
    badge: "Best Value",
    featured: true,
    btnLabel: "Get Started",
    features: [
      "1 Free Domain Name",
      "10 Pages — Dynamic Design",
      "Unlimited Product Listing",
      "Unlimited Email (Webmail)",
      "Unlimited Images & Videos",
      "Unlimited Bandwidth / Space",
      "100% Responsive Website",
      "Social Media Integration",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "Tailored to your vision",
    price: "Custom",
    priceNote: "contact us for pricing",
    badge: null,
    featured: false,
    btnLabel: "Get a Quote",
    features: [
      "Fully Custom Architecture",
      "Unlimited Pages & Features",
      "Android App Integration",
      "Custom CMS Development",
      "Priority Support 24/7",
      "Dedicated Project Manager",
      "Advanced Security Suite",
      "Scalable Cloud Hosting",
    ],
  },
];

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      style={{ flexShrink: 0, marginTop: "2px" }}
    >
      <circle
        cx="8" cy="8" r="7.5"
        fill="rgba(234,88,12,0.12)"
        stroke="rgba(234,88,12,0.35)"
        strokeWidth="0.5"
      />
      <path
        d="M5 8.5L7 10.5L11 6"
        stroke="#ea580c"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PricingCard({ plan, index, isHovered, onHover, onLeave, visible }) {
  const isCustom = plan.price === "Custom";

  const cardStyle = {
    borderRadius: "16px",
    border: plan.featured
      ? "1px solid rgba(234,88,12,0.45)"
      : isHovered
      ? "1px solid rgba(234,88,12,0.35)"
      : "1px solid rgba(255,255,255,0.07)",
    background: "#0e1117",
    padding: "32px",
    display: "flex",
    flexDirection: "column",
    position: "relative",
    overflow: "hidden",
    transform: plan.featured
      ? isHovered ? "translateY(-14px)" : "translateY(-10px)"
      : isHovered
      ? "translateY(-6px)"
      : "translateY(0)",
    boxShadow: plan.featured
      ? "0 32px 80px rgba(234,88,12,0.12), 0 0 0 1px rgba(234,88,12,0.15)"
      : isHovered
      ? "0 24px 60px rgba(0,0,0,0.5)"
      : "none",
    transition: "all 0.3s cubic-bezier(0.22,1,0.36,1)",
    animation: visible ? `fadeUp 0.6s ease ${index * 0.1 + 0.1}s both` : "none",
  };

  const accentLineStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "2px",
    background: "linear-gradient(90deg, #ea580c, #f97316)",
    opacity: plan.featured || isHovered ? 1 : 0.3,
    transition: "opacity 0.3s",
  };

  const btnStyle = plan.featured || isHovered
    ? {
        background: "linear-gradient(135deg, #ea580c, #f97316)",
        color: "#fff",
        border: "none",
        boxShadow: "0 8px 24px rgba(234,88,12,0.3)",
      }
    : {
        background: "transparent",
        color: "#ea580c",
        border: "1.5px solid rgba(234,88,12,0.4)",
        boxShadow: "none",
      };

  return (
    <div style={cardStyle} onMouseEnter={onHover} onMouseLeave={onLeave}>
      {/* Top accent line */}
      <div style={accentLineStyle} />

      {/* Badge */}
      {plan.badge && (
        <div
          style={{
            position: "absolute",
            top: "-1px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#ea580c",
            color: "#fff",
            fontSize: "9px",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            padding: "5px 14px",
            borderRadius: "0 0 8px 8px",
          }}
        >
          {plan.badge}
        </div>
      )}

      {/* Plan name */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
        <div style={{ width: "3px", height: "18px", background: "#ea580c", borderRadius: "2px", flexShrink: 0 }} />
        <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "#ea580c" }}>
          {plan.name} Plan
        </span>
      </div>

      {/* Tagline */}
      <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.50)", fontWeight: 500, letterSpacing: "0.05em", paddingLeft: "11px", marginBottom: "20px" }}>
        {plan.tagline}
      </p>

      {/* Price */}
      <div style={{ paddingLeft: "11px", marginBottom: "24px" }}>
        <div
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: isCustom ? "2rem" : "2.6rem",
            lineHeight: 1,
            color: plan.featured ? "#ea580c" : "#fff",
            letterSpacing: "-0.02em",
          }}
        >
          {plan.price}
        </div>
        <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.45)", fontWeight: 500, marginTop: "4px" }}>
          {plan.priceNote}
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: "1px", background: "rgba(255,255,255,0.06)", marginBottom: "24px" }} />

      {/* Features */}
      <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "11px", marginBottom: "32px", flexGrow: 1, padding: 0 }}>
        {plan.features.map((f, i) => (
          <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
            <CheckIcon />
            <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.85)", fontWeight: 500, lineHeight: 1.4 }}>
              {f}
            </span>
          </li>
        ))}
      </ul>

      {/* Button */}
      <button
        style={{
          width: "100%",
          padding: "14px",
          borderRadius: "10px",
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          cursor: "pointer",
          transition: "all 0.25s",
          fontFamily: "inherit",
          ...btnStyle,
        }}
      >
        {plan.btnLabel}
      </button>
    </div>
  );
}

export default function PricingSection() {
  const [hoveredId, setHoveredId] = useState(null);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseDot {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }

        .pricing-section * {
          font-family: 'DM Sans', sans-serif;
          box-sizing: border-box;
        }
        .pricing-btn:hover {
          opacity: 0.88;
          transform: translateY(-1px);
        }
        .pricing-btn:active {
          transform: scale(0.97);
        }
        .pricing-btn:focus-visible {
          outline: 2px solid #ea580c;
          outline-offset: 3px;
        }
      `}</style>

      <section
        ref={ref}
        className="pricing-section"
        style={{
          background: "linear-gradient(180deg, #08090d 0%, #0a0f1a 100%)",
          padding: "80px 24px 100px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle grid */}
        <div
          style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div style={{ position: "relative", zIndex: 1, maxWidth: "1100px", margin: "0 auto" }}>

          {/* Label row */}
          <div
            style={{
              display: "flex", alignItems: "center", gap: "10px",
              marginBottom: "16px",
              animation: visible ? "fadeUp 0.5s ease both" : "none",
            }}
          >
            <div style={{ width: "32px", height: "1px", background: "#ea580c" }} />
            <span style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "0.25em", textTransform: "uppercase", color: "#ea580c" }}>
              Pricing Plans
            </span>
            <div
              style={{
                width: "5px", height: "5px", borderRadius: "50%", background: "#ea580c",
                animation: "pulseDot 2s ease-in-out infinite",
              }}
            />
          </div>

          {/* Heading */}
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              color: "#fff",
              textTransform: "uppercase",
              marginBottom: "16px",
              animation: visible ? "fadeUp 0.6s ease 0.1s both" : "none",
            }}
          >
            Choose Your<br />
            <span style={{ color: "#ea580c" }}>Perfect Plan.</span>
          </h2>

          {/* Subtext */}
          <p
            style={{
              fontSize: "14px",
              color: "rgba(255,255,255,0.35)",
              maxWidth: "400px",
              lineHeight: 1.7,
              fontWeight: 500,
              marginBottom: "56px",
              animation: visible ? "fadeUp 0.6s ease 0.2s both" : "none",
            }}
          >
            India's most affordable eCommerce solutions — built with precision, delivered with purpose.
          </p>

          {/* Cards grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
              alignItems: "end",
            }}
          >
            {PLANS.map((plan, i) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                index={i}
                visible={visible}
                isHovered={hoveredId === plan.id}
                onHover={() => setHoveredId(plan.id)}
                onLeave={() => setHoveredId(null)}
              />
            ))}
          </div>

          {/* Footer notes */}
          <div
            style={{
              marginTop: "40px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "6px 20px",
              animation: visible ? "fadeUp 0.6s ease 0.45s both" : "none",
              animationFillMode: "forwards",
              opacity: 0,
            }}
          >
            <div style={{ width: "24px", height: "1px", background: "#ea580c" }} />
            {["All plans include GST", "No hidden charges", "Cancel anytime"].map((note, i) => (
              <span
                key={i}
                style={{ fontSize: "10px", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.2)" }}
              >
                ✦ {note}
              </span>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}