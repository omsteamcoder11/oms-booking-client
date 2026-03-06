// CTASection.jsx — src/components/CTASection.jsx
//
// Setup:
// 1. index.html <head>:
//    <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
// 2. tailwind.config.js → theme.extend.fontFamily:
//    bebas: ['"Bebas Neue"'], manrope: ['Manrope']

import { useState, useEffect } from "react";

// Exact orange from your header "BOOK NOW" button
const OG  = "#e85d04";   // deep orange — primary
const OGD = "#c44d02";   // darker shade for gradients/shadows

const features = [
  "1 Free Domain",
  "10 Page Hosting",
  "Business Email IDs",
  "Live Chat Integration",
  "Social Media Links",
  "Unlimited Images & Videos",
  "Unlimited Bandwidth",
  "24/7 Support",
  "Responsive Website",
  "Payment Gateway",
];

function CheckIcon() {
  return (
    <svg className="w-2 h-2 text-white" viewBox="0 0 12 12" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="2,6 5,9 10,3" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.63 3.37 2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l.81-.81a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16z" />
    </svg>
  );
}

function useCountdown(initialSeconds) {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  useEffect(() => {
    if (timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft((p) => p - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft]);
  return {
    h: String(Math.floor(timeLeft / 3600)).padStart(2, "0"),
    m: String(Math.floor((timeLeft % 3600) / 60)).padStart(2, "0"),
    s: String(timeLeft % 60).padStart(2, "0"),
  };
}

export default function CTASection() {
  const { h, m, s } = useCountdown(12 * 3600);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    // No background on section — transparent so page bg shows through
    // py for spacing, px for mobile gutters, centered
    <section className="w-full font-[Manrope] py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center bg-white">

      {/* ── CARD ── */}
      <div
        className={`relative w-full max-w-4xl rounded-2xl overflow-hidden border border-white/[0.09] transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        style={{
          background: "linear-gradient(135deg, #0f1520 0%, #141e2e 55%, #101827 100%)",
          boxShadow: `0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(232,93,4,0.1), inset 0 1px 0 rgba(255,255,255,0.05)`,
        }}
      >
        {/* Diagonal accent shapes */}
        <div
          className="absolute -top-12 -right-12 w-52 h-52 rounded-xl opacity-75 pointer-events-none"
          style={{ background: `linear-gradient(135deg, ${OG} 0%, ${OGD} 100%)`, transform: "rotate(18deg)" }}
        />
        <div
          className="absolute -top-14 right-32 w-32 h-60 rounded-xl opacity-80 pointer-events-none"
          style={{ background: "linear-gradient(135deg, #1b2a6b 0%, #0d1b4b 100%)", transform: "rotate(18deg)" }}
        />

        {/* ── Timer Strip ── */}
        <div
          className="relative z-10 w-full flex items-center justify-center gap-2 px-4 py-2.5 flex-wrap"
          style={{ background: `linear-gradient(90deg, ${OG} 0%, ${OGD} 100%)` }}
        >
          <span className="text-white text-[11px] sm:text-xs font-bold tracking-wide">
            ⚡ LIMITED OFFER — Delivered in just
          </span>
          <div className="flex items-center gap-1">
            {[h, m, s].map((unit, i) => (
              <span key={i} className="flex items-center gap-1">
                <span
                  className="font-[Bebas_Neue] text-base text-white px-2 py-0.5 rounded min-w-[30px] text-center"
                  style={{ background: "rgba(0,0,0,0.3)" }}
                >
                  {unit}
                </span>
                {i < 2 && <span className="text-white/70 font-bold text-xs">:</span>}
              </span>
            ))}
          </div>
          <span className="text-white text-[11px] sm:text-xs font-bold tracking-wide">hours!</span>
        </div>

        {/* ── Main content ── */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 p-5 sm:p-6 md:p-8">

          {/* LEFT */}
          <div className="flex flex-col justify-center">

            {/* Eyebrow */}
            <div
              className="inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 mb-3 border"
              style={{ background: `rgba(232,93,4,0.13)`, borderColor: `rgba(232,93,4,0.4)` }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: OG }} />
              <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.12em] uppercase" style={{ color: OG }}>
                Best Quality Website
              </span>
            </div>

            {/* Headline */}
            <div className="font-[Bebas_Neue] leading-[0.9] tracking-wide">
              <div className="text-[clamp(30px,4.5vw,46px)] text-white">GET YOUR</div>
              <div className="text-[clamp(30px,4.5vw,46px)]" style={{ color: OG }}>WEBSITE</div>
              <div className="mt-2">
                <span
                  className="inline-block text-[clamp(26px,3.8vw,40px)] text-white px-3 py-1 rounded-lg"
                  style={{
                    background: `linear-gradient(135deg, ${OG} 0%, ${OGD} 100%)`,
                    boxShadow: `0 4px 18px rgba(232,93,4,0.45)`,
                  }}
                >
                  @ ₹7800
                </span>
              </div>
            </div>

            {/* Subline */}
            <p className="mt-2.5 text-[10px] sm:text-[11px] text-white/40 font-medium leading-relaxed">
              GST @ 18% applicable · Annual Renewal: ₹3,000 · No hidden charges
            </p>

            {/* CTA Button */}
            <a
              href="#"
              className="mt-4 self-start inline-flex items-center gap-2 text-white text-xs sm:text-sm font-extrabold tracking-wider px-5 py-2.5 rounded-lg hover:-translate-y-0.5 hover:scale-[1.02] active:scale-95 transition-all duration-200"
              style={{
                background: `linear-gradient(135deg, ${OG} 0%, ${OGD} 100%)`,
                boxShadow: `0 5px 20px rgba(232,93,4,0.5)`,
              }}
            >
              <PhoneIcon />
              Get Started Now
            </a>
          </div>

          {/* RIGHT — features */}
          <div className="flex flex-col justify-center">
            <p className="text-[9px] sm:text-[10px] font-bold tracking-[0.14em] uppercase text-white/30 mb-2.5">
              Everything Included
            </p>
            {/* 2 cols on all sizes */}
            <div className="grid grid-cols-2 gap-1.5">
              {features.map((feat) => (
                <div
                  key={feat}
                  className="flex items-center gap-2 text-[10px] sm:text-[11px] text-white/75 font-medium px-2 sm:px-2.5 py-1.5 rounded-lg border border-white/[0.07] bg-white/[0.03] transition-all duration-200 cursor-default"
                  onMouseEnter={e => {
                    e.currentTarget.style.background = `rgba(232,93,4,0.1)`;
                    e.currentTarget.style.borderColor = `rgba(232,93,4,0.3)`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = `rgba(255,255,255,0.03)`;
                    e.currentTarget.style.borderColor = `rgba(255,255,255,0.07)`;
                  }}
                >
                  <div
                    className="w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, ${OG}, ${OGD})` }}
                  >
                    <CheckIcon />
                  </div>
                  <span className="truncate">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom note ── */}
        <div className="relative z-10 border-t border-white/[0.06] px-5 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[9px] sm:text-[10px] text-white/25 font-medium">
            ✓ No hidden charges · GST @ 18% applicable on all purchases
          </p>
          <div className="flex items-center gap-1.5 text-white/30 text-[9px] sm:text-[10px] font-bold">
            <span>Annual Renewal</span>
            <span className="bg-white/[0.06] rounded px-1.5 py-0.5 text-white/20">₹3,000 / yr</span>
          </div>
        </div>
      </div>
    </section>
  );
}