import { useState, useEffect, useRef } from "react";

const plans = [
  {
    id: "silver",
    name: "Silver",
    price: "₹15,300",
    tagline: "Perfect for startups",
    badge: null,
    accentFrom: "#64748b",
    accentTo: "#94a3b8",
    glowColor: "rgba(100,116,139,0.2)",
    borderColor: "rgba(100,116,139,0.25)",
    cardBg: "#ffffff",
    iconBg: "rgba(148,163,184,0.1)",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 md:w-20 md:h-20">
        <circle cx="40" cy="40" r="36" stroke="url(#silverGrad)" strokeWidth="2.5" fill="url(#silverFill)" fillOpacity="0.12"/>
        <circle cx="40" cy="40" r="24" stroke="url(#silverGrad)" strokeWidth="1" strokeDasharray="4 3" fill="none" opacity="0.4"/>
        <text x="40" y="37" textAnchor="middle" fill="url(#silverGrad)" fontSize="10" fontWeight="800" fontFamily="serif" letterSpacing="1">SILVER</text>
        <text x="40" y="50" textAnchor="middle" fill="url(#silverGrad)" fontSize="8" fontWeight="500" fontFamily="serif" opacity="0.7">PLAN</text>
        <defs>
          <linearGradient id="silverGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#94a3b8"/><stop offset="1" stopColor="#334155"/>
          </linearGradient>
          <linearGradient id="silverFill" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#cbd5e1"/><stop offset="1" stopColor="#64748b"/>
          </linearGradient>
        </defs>
      </svg>
    ),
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
    price: "₹18,300",
    tagline: "Most Popular Choice",
    badge: "BEST VALUE",
    accentFrom: "#d97706",
    accentTo: "#f59e0b",
    glowColor: "rgba(217,119,6,0.25)",
    borderColor: "rgba(217,119,6,0.35)",
    cardBg: "#fffbeb",
    iconBg: "rgba(245,158,11,0.08)",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 md:w-20 md:h-20">
        <polygon points="40,6 51,28 76,31 58,50 63,76 40,63 17,76 22,50 4,31 29,28" stroke="url(#goldGrad2)" strokeWidth="2" fill="url(#goldFill2)" fillOpacity="0.15"/>
        <polygon points="40,18 47,32 63,34 51,46 54,62 40,54 26,62 29,46 17,34 33,32" stroke="url(#goldGrad2)" strokeWidth="1" fill="url(#goldFill2)" fillOpacity="0.08" opacity="0.6"/>
        <text x="40" y="37" textAnchor="middle" fill="url(#goldGrad2)" fontSize="10" fontWeight="800" fontFamily="serif" letterSpacing="1">GOLD</text>
        <text x="40" y="50" textAnchor="middle" fill="url(#goldGrad2)" fontSize="8" fontWeight="500" fontFamily="serif" opacity="0.7">PLAN</text>
        <defs>
          <linearGradient id="goldGrad2" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fde68a"/><stop offset="0.5" stopColor="#d97706"/><stop offset="1" stopColor="#92400e"/>
          </linearGradient>
          <linearGradient id="goldFill2" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fbbf24"/><stop offset="1" stopColor="#b45309"/>
          </linearGradient>
        </defs>
      </svg>
    ),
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
    id: "custom",
    name: "Enterprise",
    price: "Custom",
    tagline: "Tailored to your vision",
    badge: null,
    accentFrom: "#7c3aed",
    accentTo: "#6366f1",
    glowColor: "rgba(124,58,237,0.18)",
    borderColor: "rgba(124,58,237,0.25)",
    cardBg: "#faf5ff",
    iconBg: "rgba(139,92,246,0.08)",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 md:w-20 md:h-20">
        <rect x="10" y="10" width="60" height="60" rx="16" stroke="url(#purpleGrad2)" strokeWidth="2" fill="url(#purpleFill2)" fillOpacity="0.1"/>
        <rect x="20" y="20" width="40" height="40" rx="10" stroke="url(#purpleGrad2)" strokeWidth="1" fill="none" opacity="0.4"/>
        <path d="M28 40 L40 28 L52 40 L40 52 Z" stroke="url(#purpleGrad2)" strokeWidth="1.8" fill="url(#purpleFill2)" fillOpacity="0.15"/>
        <circle cx="40" cy="40" r="4.5" fill="url(#purpleGrad2)"/>
        <defs>
          <linearGradient id="purpleGrad2" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#a78bfa"/><stop offset="1" stopColor="#4f46e5"/>
          </linearGradient>
          <linearGradient id="purpleFill2" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8b5cf6"/><stop offset="1" stopColor="#4338ca"/>
          </linearGradient>
        </defs>
      </svg>
    ),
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

function CheckIcon({ color }) {
  return (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7.5" fill={color} fillOpacity="0.12" stroke={color} strokeOpacity="0.3" strokeWidth="0.5"/>
      <path d="M5 8.5L7 10.5L11 6" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function PricingCard({ plan, index, isHovered, onHover, onLeave }) {
  const isGold = plan.id === "gold";

  return (
    <div
      className="relative flex flex-col w-full max-w-[92%] sm:max-w-[360px] md:max-w-none mx-auto"
      style={{
        animation: `fadeSlideUp 0.65s cubic-bezier(0.22,1,0.36,1) both`,
        animationDelay: `${index * 130}ms`,
      }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {plan.badge && (
        <div
          className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 px-4 md:px-5 py-1.5 rounded-full text-[10px] md:text-xs font-bold tracking-widest uppercase shadow-lg whitespace-nowrap"
          style={{
            background: `linear-gradient(135deg, ${plan.accentFrom}, ${plan.accentTo})`,
            color: "#fff",
            boxShadow: `0 4px 16px ${plan.glowColor}`,
            letterSpacing: "0.18em",
          }}
        >
          ★ {plan.badge}
        </div>
      )}

      <div
        className="relative flex flex-col h-full rounded-3xl overflow-hidden transition-all duration-500 cursor-pointer"
        style={{
          background: plan.cardBg,
          border: `1.5px solid ${isHovered || isGold ? plan.borderColor : "rgba(0,0,0,0.07)"}`,
          boxShadow: isHovered
            ? `0 24px 60px ${plan.glowColor}, 0 0 0 1.5px ${plan.borderColor}`
            : isGold
            ? `0 16px 48px ${plan.glowColor}, 0 0 0 1.5px ${plan.borderColor}`
            : `0 4px 24px rgba(0,0,0,0.07)`,
          transform: isHovered ? "translateY(-10px) scale(1.01)" : isGold ? "translateY(-5px)" : "translateY(0)",
          paddingTop: plan.badge ? "1.5rem" : "0",
        }}
      >
        <div
          className="w-full h-1.5"
          style={{
            background: `linear-gradient(90deg, ${plan.accentFrom}, ${plan.accentTo})`,
            opacity: isHovered || isGold ? 1 : 0.45,
            transition: "opacity 0.4s",
          }}
        />

        <div className="relative z-10 flex flex-col h-full p-6 md:p-8">
          <div
            className="flex justify-center items-center mx-auto mb-6 rounded-2xl"
            style={{
              width: 80, height: 80,
              background: plan.iconBg,
              border: `1px solid ${plan.borderColor}`,
              transition: "all 0.5s",
              transform: isHovered ? "scale(1.08)" : "scale(1)",
              boxShadow: isHovered ? `0 8px 30px ${plan.glowColor}` : "none",
            }}
          >
            {plan.icon}
          </div>

          <div className="text-center mb-1">
            <span
              className="text-[10px] md:text-xs font-bold tracking-[0.2em] md:tracking-[0.28em] uppercase"
              style={{
                background: `linear-gradient(135deg, ${plan.accentFrom}, ${plan.accentTo})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {plan.name} Plan
            </span>
          </div>

          <div className="text-center mb-1">
            <span
              className="text-4xl md:text-5xl font-black tracking-tight"
              style={{
                background: `linear-gradient(135deg, #1e293b, ${plan.accentFrom})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontFamily: "'Georgia', serif",
              }}
            >
              {plan.price}
            </span>
            {plan.id !== "custom" && (
              <span className="text-slate-400 text-xs md:text-sm ml-1 font-medium">/project</span>
            )}
          </div>

          <p className="text-center text-slate-400 text-[10px] md:text-xs mb-6 tracking-wide font-medium">{plan.tagline}</p>

          <div
            className="w-full h-px mb-6"
            style={{ background: `linear-gradient(90deg, transparent, ${plan.accentFrom}40, transparent)` }}
          />

          <ul className="flex flex-col gap-3 mb-8 flex-grow">
            {plan.features.map((f, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="mt-1"><CheckIcon color={plan.accentFrom} /></div>
                <span className="text-slate-600 text-xs md:text-sm leading-tight">{f}</span>
              </li>
            ))}
          </ul>

          <button
            className="relative w-full py-3 md:py-3.5 rounded-xl md:rounded-2xl font-bold text-xs md:text-sm tracking-wider uppercase transition-all duration-300"
            style={{
              background: isGold || isHovered
                ? `linear-gradient(135deg, ${plan.accentFrom}, ${plan.accentTo})`
                : "transparent",
              border: `1.5px solid ${isGold || isHovered ? "transparent" : plan.borderColor}`,
              color: isGold || isHovered ? "#fff" : plan.accentFrom,
              boxShadow: isGold || isHovered ? `0 8px 28px ${plan.glowColor}` : "none",
            }}
          >
            {plan.id === "custom" ? "Get a Quote →" : "Get Started →"}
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
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600;700&display=swap');

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes floatDot {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(-6px); }
        }
        @keyframes pulseDot {
          0%,100% { opacity: 1; transform: scale(1); }
          50%      { opacity: 0.5; transform: scale(0.8); }
        }

        .pricing-root-light {
          font-family: 'DM Sans', sans-serif;
          background: linear-gradient(160deg, #f8fafc 0%, #f1f5f9 40%, #fefce8 70%, #f5f3ff 100%);
          min-height: auto; /* Changed for mobile height flexibility */
          position: relative;
          overflow-x: hidden;
          padding: 60px 0 100px; /* Wider padding for better mobile end-of-page flow */
        }

        @media (min-width: 768px) {
          .pricing-root-light { padding: 100px 24px 120px; }
        }

        .light-dots {
          position: absolute; inset: 0; pointer-events: none;
          background-image: radial-gradient(circle, #cbd5e1 1px, transparent 1px);
          background-size: 32px 32px;
          opacity: 0.45;
        }
        .light-blob1 {
          position: absolute; width: 300px; height: 300px; pointer-events: none;
          background: radial-gradient(ellipse, rgba(251,191,36,0.1) 0%, transparent 65%);
          top: -40px; left: 50%; transform: translateX(-50%);
        }
        @media (min-width: 768px) {
            .light-blob1 { width: 700px; height: 500px; }
        }
        .heading-gradient {
          background: linear-gradient(135deg, #1e293b 0%, #d97706 40%, #7c3aed 80%, #1e293b 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 5s linear infinite;
          font-family: 'Playfair Display', serif;
        }
      `}</style>

      <section className="pricing-root-light" ref={ref}>
        <div className="light-dots" />
        <div className="light-blob1" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-0">
          <div
            className="text-center mb-12 md:mb-20"
            style={{ animation: visible ? "fadeSlideUp 0.8s ease both" : "none" }}
          >
            <div
              className="inline-flex items-center gap-2 mb-5 px-4 md:px-5 py-2 rounded-full text-[10px] md:text-xs font-bold tracking-[0.15em] md:tracking-[0.2em] uppercase shadow-sm"
              style={{
                background: "rgba(217,119,6,0.08)",
                border: "1.5px solid rgba(217,119,6,0.2)",
                color: "#d97706",
              }}
            >
              <span
                className="inline-block w-2 h-2 rounded-full"
                style={{ background: "#f59e0b", animation: "pulseDot 1.8s ease-in-out infinite" }}
              />
              e-Commerce Web Development
            </div>

            <h2 className="heading-gradient text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-4 md:mb-5 px-2">
              Pricing Plans
            </h2>

            <p className="text-slate-500 text-sm md:text-lg max-w-xl mx-auto leading-relaxed px-4">
              India's most affordable eCommerce solutions — built with precision, delivered with purpose.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 lg:gap-8 items-stretch justify-items-center">
            {plans.map((plan, i) => (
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
            className="text-center text-slate-400 text-[10px] md:text-xs mt-16 md:mt-20 pb-10 tracking-wide px-4"
            style={{ animation: visible ? "fadeSlideUp 1s ease 0.5s both" : "none" }}
          >
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-1">
              <span>✦ All plans include GST</span>
              <span className="hidden sm:inline">·</span>
              <span>No hidden charges</span>
              <span className="hidden sm:inline">·</span>
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}