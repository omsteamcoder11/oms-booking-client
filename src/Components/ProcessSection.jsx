"use client";

import React, { useRef, useState, useEffect } from "react";
import { Check, User, Phone, ShieldCheck, Briefcase, Zap, Loader2, CheckCircle2 } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, "");
if (!API_URL) throw new Error("VITE_API_URL is not defined");

const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const iconMap = {
  "Startup Pack": Zap,
  "Growth Pro": Briefcase,
  "Elite Digital": ShieldCheck,
  "Local Business Pack": Zap,
  "E-Commerce Starter": ShieldCheck,
  "Portfolio Pro": Briefcase,
  "Business Plus": Briefcase,
};
const defaultIcon = Zap;

const fallbackPlans = [
  { id: 1, name: "Startup Pack", price: 3000, original_price: 6000, category: "Static", features: ["Single Page Portfolio", "Mobile Responsive", "Google Maps Setup", "7-Day Delivery"] },
  { id: 2, name: "Growth Pro", price: 6000, original_price: 12000, category: "Dynamic", features: ["Multi-Page Business Site", "WhatsApp Integration", "SEO Optimization", "Domain & Mail Setup"] },
  { id: 3, name: "Elite Digital", price: 12000, original_price: 20000, category: "Dynamic", features: ["Dynamic Web App", "Custom Admin Panel", "Premium Performance", "Priority Support"] },
];

const parseFeatures = (features) => {
  if (!features) return [];
  if (Array.isArray(features)) return features.filter(Boolean);
  return features.split(',').map(f => f.trim()).filter(Boolean);
};

/* ================= PACKAGE CARD ================= */
const PackageCard = ({ title, type, price, originalPrice, icon: Icon, features, featured, onSelect }) => (
  <div className={`relative flex flex-col p-4 sm:p-5 rounded-2xl border-2 transition-all duration-300 ${
    featured
      ? "bg-white text-[#0b1220] border-orange-500 shadow-xl"
      : "bg-white/5 border-white/10 text-white hover:border-white/30"
  }`}>
    {featured && (
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-[8px] font-black px-3 py-1 rounded-full tracking-widest uppercase whitespace-nowrap">
        Most Popular
      </div>
    )}

    {/* Icon + Price row */}
    <div className="flex items-center justify-between mb-3">
      <div className={`p-2 rounded-xl ${featured ? "bg-orange-500 text-white" : "bg-orange-500/10 text-orange-500"}`}>
        <Icon size={16} />
      </div>
      <div className="text-right">
        <p className={`text-[8px] font-black uppercase tracking-widest ${featured ? "text-zinc-400" : "text-zinc-500"}`}>Starting At</p>
        {originalPrice && (
          <div className="relative inline-block">
            <p className="text-[11px] font-black text-zinc-400">{originalPrice}</p>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-full h-[2px] bg-red-500 rotate-[-12deg]" />
            </div>
          </div>
        )}
        <p className={`text-lg sm:text-xl font-[1000] tracking-tighter leading-none ${featured ? "text-orange-500" : "text-orange-400"}`}>{price}</p>
      </div>
    </div>

    {/* Plan name */}
    <div className="mb-3">
      <h3 className="text-sm sm:text-base font-[1000] uppercase tracking-tight italic border-l-4 border-orange-500 pl-3 leading-tight">
        {title}
      </h3>
      <p className={`text-[8px] font-black uppercase tracking-widest pl-4 mt-0.5 ${
        type === "Dynamic" ? "text-orange-500" : featured ? "text-zinc-400" : "text-zinc-500"
      }`}>{type} Website</p>
    </div>

    {/* Features */}
    <ul className="space-y-1.5 mb-4 flex-grow">
      {features.map((f, i) => (
        <li key={i} className="flex items-center gap-2 text-[11px] sm:text-xs font-bold">
          <Check className="text-orange-500 shrink-0" size={10} strokeWidth={4} />
          <span className={featured ? "text-zinc-600" : "text-zinc-400"}>{f}</span>
        </li>
      ))}
    </ul>

    <button
      onClick={() => onSelect({ title, type, price, originalPrice })}
      className={`w-full py-2.5 sm:py-3 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] transition-all active:scale-95 ${
        featured
          ? "bg-[#0b1220] text-white hover:bg-orange-600"
          : "bg-orange-500 text-white border-b-4 border-orange-700 active:border-b-0 active:translate-y-1"
      }`}
    >
      Configure
    </button>
  </div>
);

/* ================= MAIN PAGE ================= */
export default function PrestigePage() {
  const contactRef = useRef(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [formData, setFormData] = useState({ name: "", phone: "" });
  const [enquiryId, setEnquiryId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [dbPlans, setDbPlans] = useState([]);
  const [plansLoading, setPlansLoading] = useState(true);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await fetch(`${API_URL}/api/admin/products/public`);
        if (!res.ok) throw new Error("Failed");
        const data = await res.json();
        setDbPlans(data.length > 0 ? data : fallbackPlans);
      } catch {
        setDbPlans(fallbackPlans);
      } finally {
        setPlansLoading(false);
      }
    };
    fetchPlans();
  }, []);

  const plans = dbPlans.map((p, i) => ({
    title: p.name,
    type: p.category,
    price: `₹${Number(p.price).toLocaleString("en-IN")}`,
    originalPrice: p.original_price ? `₹${Number(p.original_price).toLocaleString("en-IN")}` : null,
    icon: iconMap[p.name] || defaultIcon,
    features: parseFeatures(p.features),
    featured: i === 1,
  }));

  const handleSelect = (plan) => {
    setSelectedPlan(plan);
    setSubmitted(false);
    setError("");
    requestAnimationFrame(() => {
      contactRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

  const savePartial = async (name, phone) => {
    if (!name && !phone) return;
    try {
      const res = await fetch(`${API_URL}/api/enquiry/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name || null, phone: phone || null, plan: selectedPlan?.title || "Not selected", enquiryId: enquiryId || null }),
      });
      const data = await res.json();
      if (data.enquiryId) setEnquiryId(data.enquiryId);
    } catch {}
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedPlan) {
      setError("Please select a package first.");
      window.scrollTo({ top: 400, behavior: "smooth" });
      return;
    }
    if (!formData.name || formData.phone.length < 10) {
      setError("Please enter a valid Name and 10-digit Phone Number.");
      return;
    }
    setIsSubmitting(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/enquiry/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: formData.name, phone: formData.phone, plan: selectedPlan?.title, enquiryId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed.");
      const finalEnquiryId = data.enquiryId;

      const loaded = await loadRazorpayScript();
      if (!loaded) throw new Error("Razorpay SDK failed to load.");

      const planData = dbPlans.find((p) => p.name === selectedPlan?.title);
      const amount = planData ? Number(planData.price) : null;
      if (!amount) throw new Error("Plan price not found. Please reselect your package.");

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: amount * 100,
        currency: "INR",
        name: "ORANGE MEGA SOFTWARE",
        description: `${selectedPlan?.title} Package`,
        prefill: { name: formData.name, contact: formData.phone },
        theme: { color: "#EA580C" },
        handler: async (response) => {
          await fetch(`${API_URL}/api/enquiry/payment-complete`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ enquiryId: finalEnquiryId, paymentId: response.razorpay_payment_id }),
          });
          setSubmitted(true);
          setIsSubmitting(false);
        },
        modal: {
          ondismiss: async () => {
            await fetch(`${API_URL}/api/enquiry/payment-dropped`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ enquiryId: finalEnquiryId }),
            });
            setIsSubmitting(false);
          },
        },
      };
      new window.Razorpay(options).open();
    } catch (err) {
      setError(err.message);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#0b1220] text-white selection:bg-orange-500 overflow-hidden font-sans">

      {/* 1. HERO */}
      <section className="pt-14 pb-6 sm:pt-20 sm:pb-8 md:pt-32 md:pb-12 px-4 sm:px-6 md:px-12 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-[1000] tracking-tighter leading-[0.9] uppercase mb-3">
            REFINED <br />
            <span className="text-orange-500 italic">PACKAGES.</span>
          </h1>
          <div className="h-1 w-10 bg-orange-500 mx-auto rounded-full mb-3" />
          <p className="text-zinc-500 text-[9px] font-black tracking-[0.3em] uppercase">
            Marthandam's Elite Software Standards
          </p>
        </div>
      </section>

      {/* 2. PACKAGE GRID */}
      <section className="pb-8 md:pb-16 px-4 sm:px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          {plansLoading ? (
            <div className="flex items-center justify-center h-40">
              <Loader2 className="w-7 h-7 text-orange-500 animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
              {plans.map((plan, i) => (
                <PackageCard key={i} {...plan} onSelect={handleSelect} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. CONTACT SECTION */}
      <section ref={contactRef} className="bg-white pt-8 pb-8 sm:pt-10 sm:pb-10 md:pt-14 md:pb-14 px-4 sm:px-6 md:px-12 border-t-4 border-orange-500">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">

          {/* Left heading */}
          <div className="text-center lg:text-left">
            <h2 className="text-2xl sm:text-4xl md:text-6xl font-[1000] text-[#0b1220] leading-[0.85] tracking-tighter mb-3 uppercase">
              SECURE <br />
              <span className="text-orange-500 italic">PROJECT.</span>
            </h2>
            <div className="hidden lg:block h-2 w-20 bg-[#0b1220] rounded-full" />
            <p className="mt-3 text-zinc-400 font-black uppercase text-[9px] tracking-[0.3em]">
              Precision Built • Marthandam Crafted
            </p>
          </div>

          {/* Right form */}
          <div className="bg-[#0b1220] p-4 sm:p-6 md:p-8 rounded-2xl border-b-8 border-orange-500 shadow-xl">
            {submitted ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 bg-green-500/10 rounded-full flex items-center justify-center mx-auto border border-green-500/20">
                  <CheckCircle2 className="text-green-400" size={28} />
                </div>
                <div>
                  <p className="text-white font-black uppercase text-sm tracking-wide">Payment Successful! 🎉</p>
                  <p className="text-white/40 text-xs mt-2">
                    We'll reach out to you shortly at <br />
                    <span className="text-orange-400">{formData.phone}</span>
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                {selectedPlan ? (
                  <div className="p-3 sm:p-4 bg-orange-500/10 rounded-xl border border-orange-500/20">
                    <div className="flex justify-between items-center gap-2">
                      <div className="min-w-0">
                        <h4 className="text-white font-black uppercase italic text-xs sm:text-sm truncate">{selectedPlan.title}</h4>
                        <p className="text-[8px] text-orange-500 uppercase tracking-widest font-black">{selectedPlan.type} Website</p>
                      </div>
                      <p className="text-orange-500 font-black text-base sm:text-xl tracking-tighter shrink-0">{selectedPlan.price}</p>
                    </div>
                  </div>
                ) : (
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-center">
                    <p className="text-zinc-500 text-[9px] font-black uppercase tracking-widest">Select a package above to continue</p>
                  </div>
                )}

                {error && (
                  <p className="text-red-400 text-[9px] font-black text-center uppercase bg-red-400/10 p-2.5 rounded-xl border border-red-400/20">
                    {error}
                  </p>
                )}

                <div className="space-y-2.5 sm:space-y-3">
                  <div className="flex items-center gap-2.5 p-3 sm:p-3.5 bg-white rounded-xl border-2 border-orange-500 focus-within:ring-4 focus-within:ring-orange-500/20 transition-all">
                    <User className="text-[#0b1220] shrink-0" size={15} />
                    <input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      onBlur={() => savePartial(formData.name, formData.phone)}
                      className="bg-transparent w-full outline-none font-black text-[#0b1220] uppercase text-xs sm:text-sm placeholder:text-slate-500 placeholder:normal-case placeholder:font-medium"
                      placeholder="Your Full Name"
                    />
                  </div>

                  <div className="flex items-center gap-2.5 p-3 sm:p-3.5 bg-white rounded-xl border-2 border-orange-500 focus-within:ring-4 focus-within:ring-orange-500/20 transition-all">
                    <Phone className="text-[#0b1220] shrink-0" size={15} />
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                        setFormData({ ...formData, phone: val });
                      }}
                      onBlur={() => savePartial(formData.name, formData.phone)}
                      className="bg-transparent w-full outline-none font-black text-[#0b1220] text-xs sm:text-sm placeholder:text-slate-500 placeholder:font-medium"
                      placeholder="10-Digit Mobile Number"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 sm:py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-[1000] text-xs sm:text-sm uppercase tracking-[0.2em] shadow-lg transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <><Loader2 className="animate-spin" size={16} /> Validating...</>
                    ) : (
                      "Finalize Order"
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}