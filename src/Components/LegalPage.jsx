import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

// Add "export default" here
export default function LegalPage({ type, onBack }) {
  const content = {
    terms: {
      title: "Terms & Conditions",
      text: "By using Orange Mega Strategy, you agree to our enterprise service agreements. We prioritize high-scale engineering and require clients to provide accurate business metrics for optimal system architecture."
    },
    refund: {
      title: "Refund Policy",
      text: "Our services involve custom software engineering. Refunds are evaluated on a case-by-case basis before the development sprint begins. Once architectural deployment has started, fees are non-refundable."
    },
    privacy: {
      title: "Privacy & Data",
      text: "Your data is secured using enterprise-grade encryption. We do not sell your business strategy or user data to third parties. All information is used strictly for building your empire's software infrastructure."
    }
  }[type] || { title: "Policy", text: "Details coming soon." };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }} 
      className="min-h-screen bg-white p-6 md:p-20"
    >
      <div className="max-w-3xl mx-auto">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-orange-600 mb-12 hover:gap-4 transition-all"
        >
          <ArrowLeft size={16} /> Back to Home
        </button>
        
        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-slate-950 mb-10 leading-[0.8]">
          {content.title}
        </h1>
        
        <div className="prose prose-slate prose-xl font-medium text-slate-500 leading-relaxed">
          <p>{content.text}</p>
          <p className="mt-8 text-sm">Last Updated: January 2026. For specific inquiries, please contact legal@orangemega.com.</p>
        </div>
      </div>
    </motion.div>
  );
}