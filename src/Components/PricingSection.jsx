import { useState, useEffect, useRef } from "react";

const PLANS = [
  {
    id: "silver",
    name: "Silver",
    price: "₹8,000",
    tagline: "Perfect for startups",
    badge: null,
    featured: false,
    features: [
      "1 Free Domain Name",
      "5 Pages (Basic Design)",
      "Unlimited Product Listing",
      "Business Email (Webmail)",
      "Unlimited Images & Videos",
      "Unlimited Bandwidth/Space",
      "100% Responsive Website",
      "Social Media Integration",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    price: "₹12,000",
    tagline: "Most Popular Choice",
    badge: "BEST VALUE",
    featured: true,
    features: [
      "1 Free Domain Name",
      "10 Pages (Dynamic Design)",
      "Unlimited Product Listing",
      "Unlimited Email (Webmail)",
      "Unlimited Images & Videos",
      "Unlimited Bandwidth/Space",
      "100% Responsive Website",
      "Social Media Integration",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    tagline: "Tailored to your vision",
    badge: null,
    featured: false,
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
    <svg className="w-4 h-4 flex-shrink-0 mt-0.5" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7.5" fill="#ea580c" fillOpacity="0.15" stroke="#ea580c" strokeOpacity="0.4" strokeWidth="0.5" />
      <path d="M5 8.5L7 10.5L11 6" stroke="#ea580c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PricingCard({ plan, index, isHovered, onHover, onLeave }) {
  return (
    <div
      className="relative flex flex-col w-full"
      style={{
        animation: `oms-fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) both`,
        animationDelay: `${index * 120}ms`,
      }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {plan.badge && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 px-5 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase whitespace-nowrap bg-[#ea580c] text-white shadow-lg shadow-orange-500/30">
          ★ {plan.badge}
        </div>
      )}

      <div
        className="relative flex flex-col h-full rounded-2xl overflow-hidden transition-all duration-400"
        style={{
          background: plan.featured
            ? "linear-gradient(160deg, #1a1f2e 0%, #0f1520 100%)"
            : "#0d1219",
          border: plan.featured
            ? "1.5px solid rgba(234,88,12,0.5)"
            : isHovered
            ? "1.5px solid rgba(234,88,12,0.3)"
            : "1.5px solid rgba(255,255,255,0.07)",
          boxShadow: plan.featured
            ? "0 20px 60px rgba(234,88,12,0.15), 0 0 0 1px rgba(234,88,12,0.1)"
            : isHovered
            ? "0 16px 48px rgba(0,0,0,0.4)"
            : "0 4px 20px rgba(0,0,0,0.3)",
          transform: plan.featured
            ? "translateY(-8px)"
            : isHovered
            ? "translateY(-5px)"
            : "translateY(0)",
          paddingTop: plan.badge ? "1.5rem" : "0",
          transition: "all 0.35s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <div
          className="w-full h-1"
          style={{
            background: "linear-gradient(90deg, #ea580c, #f97316)",
            opacity: plan.featured || isHovered ? 1 : 0.3,
            transition: "opacity 0.35s",
          }}
        />

        <div className="flex flex-col h-full p-6 sm:p-7">
          <div className="mb-5">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-1.5 h-5 bg-[#ea580c] rounded-full" />
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#ea580c]">
                {plan.name} Plan
              </span>
            </div>
            <p className="text-white/30 text-[10px] font-semibold uppercase tracking-widest pl-3.5">
              {plan.tagline}
            </p>
          </div>

          <div className="mb-6 pl-3.5">
            <div className="flex items-end gap-1.5">
              <span
                className="font-black tracking-tighter leading-none"
                style={{
                  fontSize: plan.price === "Custom" ? "2.2rem" : "2.8rem",
                  color: plan.featured ? "#ea580c" : "#ffffff",
                  fontFamily: "'Georgia', serif",
                }}
              >
                {plan.price}
              </span>
              {plan.price !== "Custom" && (
                <span className="text-white/30 text-xs font-semibold mb-1.5">/project</span>
              )}
            </div>
          </div>

          <div className="w-full h-px mb-6" style={{ background: "rgba(255,255,255,0.06)" }} />

          <ul className="flex flex-col gap-3 mb-8 flex-grow">
            {plan.features.map((f, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckIcon />
                <span className="text-white/60 text-xs sm:text-sm leading-snug font-medium">{f}</span>
              </li>
            ))}
          </ul>

          <button
            className="w-full py-3.5 rounded-xl font-black text-xs uppercase tracking-[0.2em] transition-all duration-300 active:scale-95"
            style={{
              background: plan.featured || isHovered
                ? "linear-gradient(135deg, #ea580c, #f97316)"
                : "transparent",
              border: plan.featured || isHovered
                ? "none"
                : "1.5px solid rgba(234,88,12,0.4)",
              color: plan.featured || isHovered ? "#ffffff" : "#ea580c",
              boxShadow: plan.featured || isHovered
                ? "0 8px 24px rgba(234,88,12,0.3)"
                : "none",
            }}
          >
            {plan.id === "enterprise" ? "Get a Quote →" : "Get Started →"}
          </button>
        </div>
      </div>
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
        @keyframes oms-fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes oms-pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(0.75); }
        }
        @keyframes oms-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
      `}</style>

      <section
        ref={ref}
        style={{
          background: "linear-gradient(180deg, #080c14 0%, #0a0f1a 100%)",
          padding: "72px 0 96px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle grid background */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }} />

        {/* ✅ FIXED: top: 0 instead of top: -80 — stops glow bleeding into Hero */}
        <div style={{
          position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
          width: 600, height: 300, pointerEvents: "none",
          background: "radial-gradient(ellipse, rgba(234,88,12,0.08) 0%, transparent 70%)",
        }} />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div
            className="mb-12 sm:mb-16"
            style={{ animation: visible ? "oms-fadeUp 0.7s ease both" : "none" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#ea580c]" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#ea580c]">
                Pricing Plans
              </span>
              <span
                className="inline-block w-1.5 h-1.5 rounded-full bg-[#ea580c]"
                style={{ animation: "oms-pulse 1.8s ease-in-out infinite" }}
              />
            </div>

            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[0.9] text-white mb-4"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              CHOOSE YOUR <br />
              <span style={{
                background: "linear-gradient(135deg, #ea580c, #f97316)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontStyle: "italic",
              }}>
                PERFECT PLAN.
              </span>
            </h2>

            <p className="text-white/35 text-sm sm:text-base max-w-lg font-medium leading-relaxed">
              India's most affordable eCommerce solutions — built with precision, delivered with purpose.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-end">
            {PLANS.map((plan, i) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                index={i}
                isHovered={hoveredId === plan.id}
                onHover={() => setHoveredId(plan.id)}
                onLeave={() => setHoveredId(null)}
              />
            ))}
          </div>

          <div
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2"
            style={{ animation: visible ? "oms-fadeUp 0.9s ease 0.4s both" : "none", opacity: 0 }}
          >
            <div className="w-8 h-px bg-[#ea580c]" />
            {["All plans include GST", "No hidden charges", "Cancel anytime"].map((note, i) => (
              <span key={i} className="text-white/25 text-[10px] font-bold uppercase tracking-widest">
                ✦ {note}
              </span>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}