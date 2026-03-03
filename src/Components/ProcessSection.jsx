"use client";

import React, { useRef, useState, useEffect } from "react";
import { Check, User, Phone, ShieldCheck, Briefcase, Zap, Loader2, CheckCircle2 } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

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
  { id: 1, name: "Startup Pack", price: 3000, original_price: 6000, category: "Static", description: "", features: ["Single Page Portfolio", "Mobile Responsive", "Google Maps Setup", "7-Day Delivery"] },
  { id: 2, name: "Growth Pro", price: 6000, original_price: 12000, category: "Dynamic", description: "", features: ["Multi-Page Business Site", "WhatsApp Integration", "SEO Optimization", "Domain & Mail Setup"] },
  { id: 3, name: "Elite Digital", price: 12000, original_price: 20000, category: "Dynamic", description: "", features: ["Dynamic Web App", "Custom Admin Panel", "Premium Performance", "Priority Support"] },
];

const parseFeatures = (features) => {
  if (!features) return [];
  if (Array.isArray(features)) return features.filter(Boolean);
  return features.split(',').map(f => f.trim()).filter(Boolean);
};

/* ================= PACKAGE CARD ================= */
const PackageCard = ({ title, type, price, originalPrice, icon: Icon, features, featured, onSelect }) => (
  <div
    className={`relative flex flex-col p-5 sm:p-8 md:p-10 rounded-[2rem] border-2 transition-all duration-300 ${
      featured
        ? "bg-white text-[#0b1220] border-orange-500 shadow-2xl scale-100 lg:scale-105 z-10"
        : "bg-white/5 border-white/10 text-white"
    }`}
  >
    {featured && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-[9px] font-black px-5 py-1.5 rounded-full tracking-widest uppercase whitespace-nowrap">
        Most Popular
      </div>
    )}

    <div className="flex items-center justify-between mb-5">
      <div className={`p-2.5 sm:p-3 rounded-xl ${featured ? "bg-orange-500 text-white" : "bg-orange-500/10 text-orange-500"}`}>
        <Icon size={22} />
      </div>
      <div className="text-right">
        <p className={`text-[10px] font-black uppercase tracking-widest ${featured ? "text-zinc-400" : "text-zinc-500"}`}>Starting At</p>
        {originalPrice && (
          <div className="relative inline-block">
            <p className="text-sm font-black text-zinc-400">{originalPrice}</p>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-full h-[2px] bg-red-500 rotate-[-12deg]" />
            </div>
          </div>
        )}
        <p className={`text-2xl sm:text-3xl font-[1000] tracking-tighter ${featured ? "text-orange-500" : "text-orange-400"}`}>{price}</p>
      </div>
    </div>

    <div className="mb-5">
      <h3 className="text-lg sm:text-xl font-[1000] uppercase tracking-tight italic border-l-4 border-orange-500 pl-4">
        {title}
      </h3>
      <p className={`text-[9px] font-black uppercase tracking-widest pl-5 mt-1 ${
        type === "Dynamic" ? "text-orange-500" : featured ? "text-zinc-400" : "text-zinc-500"
      }`}>
        {type} Website
      </p>
    </div>

    {features && features.length > 0 && (
      <ul className="space-y-2.5 mb-6 flex-grow">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-3 text-xs sm:text-sm font-bold">
            <Check className="text-orange-500 shrink-0" size={13} strokeWidth={4} />
            <span className={featured ? "text-zinc-600" : "text-zinc-400"}>{f}</span>
          </li>
        ))}
      </ul>
    )}

    <button
      onClick={() => onSelect({ title, type, price, originalPrice })}
      className={`w-full py-3.5 sm:py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.3em] transition-all ${
        featured
          ? "bg-[#0b1220] text-white hover:bg-orange-500 shadow-lg shadow-orange-500/20"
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
        const res = await fetch(`${API_URL}/api/products`);
        if (!res.ok) throw new Error("Failed");
        const data = await res.json();
        if (data.length > 0) setDbPlans(data);
        else setDbPlans(fallbackPlans);
      } catch {
        setDbPlans(fallbackPlans);
      } finally {
        setPlansLoading(false);
      }
    };
    fetchPlans();
  }, []);

  // ✅ Convert DB plans to card format — exact same style as before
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
    setTimeout(() => { contactRef.current?.scrollIntoView({ behavior: "smooth" }); }, 100);
  };

  const savePartial = async (name, phone) => {
    if (!name && !phone) return;
    try {
      const res = await fetch(`${API_URL}/api/auth/enquiry`, {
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
    setIsSubmitting(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/auth/enquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: formData.name, phone: formData.phone, plan: selectedPlan?.title || "Not selected", enquiryId: enquiryId || null }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed.");
      const finalEnquiryId = data.enquiryId;
      const loaded = await loadRazorpayScript();
      if (!loaded) throw new Error("Razorpay could not be loaded.");
      const planData = dbPlans.find((p) => p.name === selectedPlan?.title);
      const amount = planData ? Number(planData.price) : 3000;
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,
        amount: amount * 100,
        currency: "INR",
        name: "ORANGE MEGA SOFTWARE",
        description: selectedPlan?.title || "Website Package",
        prefill: { name: formData.name, contact: formData.phone },
        theme: { color: "#EA580C" },
        handler: async (response) => {
          await fetch(`${API_URL}/api/auth/enquiry-payment-complete`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ enquiryId: finalEnquiryId, paymentId: response.razorpay_payment_id }),
          });
          setSubmitted(true);
        },
        modal: {
          ondismiss: async () => {
            await fetch(`${API_URL}/api/auth/enquiry-payment-dropped`, {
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
    <div className="bg-[#0b1220] text-white min-h-screen selection:bg-orange-500 overflow-x-hidden font-sans">

      {/* 1. HERO */}
      <section className="pt-28 pb-12 md:pt-48 md:pb-32 px-4 sm:px-6 md:px-24 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-[1000] tracking-tighter leading-[0.9] uppercase mb-6 sm:mb-8">
            REFINED <br />
            <span className="text-orange-500 italic">PACKAGES.</span>
          </h1>
          <div className="h-1.5 w-16 sm:w-20 bg-orange-500 mx-auto rounded-full mb-6 sm:mb-8" />
          <p className="text-zinc-500 text-[10px] sm:text-xs font-black tracking-[0.4em] uppercase">
            Marthandam's Elite Software Standards
          </p>
        </div>
      </section>

      {/* 2. PACKAGE GRID */}
      <section className="pb-20 md:pb-32 px-4 sm:px-6 md:px-24">
        <div className="max-w-7xl mx-auto">
          {plansLoading ? (
            <div className="flex items-center justify-center h-48">
              <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
              {plans.map((plan, i) => (
                <PackageCard key={i} {...plan} onSelect={handleSelect} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. CONTACT SECTION */}
      <section ref={contactRef} className="relative bg-white pt-16 sm:pt-24 md:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 md:px-24 border-t-8 border-orange-500">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-20 items-center">
          <div className="text-center lg:text-left">
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-[1000] text-[#0b1220] leading-[0.85] tracking-tighter mb-6 sm:mb-8 uppercase">
              SECURE <br />
              <span className="text-orange-500 italic">PROJECT.</span>
            </h2>
            <div className="hidden lg:block h-3 w-32 bg-[#0b1220] rounded-full" />
            <p className="mt-6 text-zinc-400 font-black uppercase text-[10px] tracking-[0.3em]">
              Precision Built • Marthandam Crafted
            </p>
          </div>
          <div className="bg-[#0b1220] p-6 sm:p-10 md:p-14 rounded-[2rem] sm:rounded-[3rem] border-b-[10px] sm:border-b-[12px] border-orange-500 shadow-2xl w-full">
            {submitted ? (
              <div className="text-center py-8 sm:py-10 space-y-5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto border border-green-500/20">
                  <CheckCircle2 className="text-green-400" size={36} strokeWidth={2} />
                </div>
                <div>
                  <p className="text-white font-black uppercase text-sm tracking-wide">Payment Successful! 🎉</p>
                  <p className="text-white/40 text-[11px] mt-2">We'll contact you soon on <span className="text-orange-400 font-bold">{formData.phone}</span></p>
                </div>
              </div>
            ) : (
              <>
                {selectedPlan ? (
                  <div className="mb-6 sm:mb-8 p-4 bg-orange-500/10 rounded-xl border border-orange-500/20">
                    <p className="text-[9px] font-black text-orange-500 tracking-[0.3em] uppercase text-center mb-3">Order Selection</p>
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h4 className="text-base sm:text-lg font-black text-white italic uppercase">{selectedPlan.title}</h4>
                        <p className="text-[9px] font-black uppercase tracking-widest text-orange-500/70">{selectedPlan.type} Website</p>
                      </div>
                      <div className="text-right shrink-0">
                        {selectedPlan.originalPrice && (
                          <div className="relative inline-block">
                            <p className="text-sm font-black text-zinc-400">{selectedPlan.originalPrice}</p>
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                              <div className="w-full h-[2px] bg-red-500 rotate-[-12deg]" />
                            </div>
                          </div>
                        )}
                        <p className="text-orange-500 font-black text-xl sm:text-2xl">{selectedPlan.price}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mb-6 sm:mb-8 p-3 bg-white/5 rounded-xl border border-white/10 text-center">
                    <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">Select a package above to get started</p>
                  </div>
                )}
                {error && <p className="mb-4 text-red-400 text-[9px] font-black text-center uppercase bg-red-400/10 py-2 rounded-lg border border-red-400/20">{error}</p>}
                <div className="space-y-4 sm:space-y-5">
                  <div className="flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 bg-white rounded-2xl border-2 border-orange-500 focus-within:shadow-[0_0_0_3px_rgba(234,88,12,0.2)] transition-all">
                    <User className="text-[#0b1220] shrink-0" size={18} />
                    <input required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} onBlur={(e) => savePartial(e.target.value, formData.phone)} className="bg-transparent w-full outline-none font-black text-[#0b1220] uppercase text-sm placeholder:text-slate-400 placeholder:font-semibold placeholder:normal-case" placeholder="Full Name" />
                  </div>
                  <div className="flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 bg-white rounded-2xl border-2 border-orange-500 focus-within:shadow-[0_0_0_3px_rgba(234,88,12,0.2)] transition-all">
                    <Phone className="text-[#0b1220] shrink-0" size={18} />
                    <input required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} onBlur={(e) => savePartial(formData.name, e.target.value)} className="bg-transparent w-full outline-none font-black text-[#0b1220] uppercase text-sm placeholder:text-slate-400 placeholder:font-semibold placeholder:normal-case" placeholder="+91 9999 9999" />
                  </div>
                  <button onClick={handleSubmit} disabled={isSubmitting} className="w-full py-5 sm:py-6 bg-orange-500 hover:bg-orange-600 text-white rounded-[1.5rem] sm:rounded-[2rem] font-[1000] text-xs uppercase tracking-[0.4em] shadow-xl transition-all active:scale-95 disabled:opacity-60 flex items-center justify-center gap-2">
                    {isSubmitting ? <><Loader2 className="animate-spin" size={16} /> Processing...</> : "Finalize Order"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}