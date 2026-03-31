import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Cpu, Gavel, Globe, ShieldCheck } from "lucide-react";

export default function Terms() {
  const sections = [
    {
      icon: <Cpu size={18} className="text-orange-500" />,
      title: "1. Metric Accuracy",
      desc: "Clients are strictly required to provide verifiable business metrics. Orange Mega is not liable for architectural bottlenecks resulting from inaccurate data inputs during the Deep Discovery phase."
    },
    {
      icon: <Globe size={18} className="text-orange-500" />,
      title: "2. Global Deployment",
      desc: "Orange Mega operates across multiple regions, including the UK, Dubai, and the US. All payments are required in advance of Phase 03 (Elite Engineering) unless a separate enterprise billing schedule is documented."
    },
    {
      icon: <ShieldCheck size={18} className="text-orange-500" />,
      title: "3. Intellectual Property",
      desc: "All custom software systems and modular code packets engineered by Orange Mega remain the property of the service provider until full contractual fulfillment and final handover."
    },
    {
      icon: <Gavel size={18} className="text-orange-500" />,
      title: "4. Governing Law",
      desc: "These terms are strictly governed by the laws of India, reflecting our primary jurisdiction for digital software contract resolution and arbitration."
    },
  ];

  return (
    <div className="min-h-screen bg-[#fafaf8] font-sans antialiased overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        .display { font-family: 'Playfair Display', serif; }
      `}</style>

      <main className="min-h-screen px-4 sm:px-8 md:px-16 lg:px-20 py-10 sm:py-14 max-w-6xl mx-auto">

        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          onClick={() => window.history.back()}
          className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-stone-400 hover:text-orange-500 transition-colors mb-10 sm:mb-14 group"
        >
          <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform" />
          Return
        </motion.button>

        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 mb-14 sm:mb-20">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-orange-50 border border-orange-100 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              <span className="text-orange-600 text-[9px] font-black uppercase tracking-[0.25em]">OMS-2026-TC</span>
            </div>

            <h2 className="display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-stone-900 leading-[0.9] tracking-tight">
              Terms &<br />
              <span className="italic text-orange-500">Conditions.</span>
            </h2>

            <div className="w-12 h-1 bg-orange-500 rounded-full" />

            <p className="text-stone-400 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em]">
              Last Updated: Jan 2026
            </p>

            {/* Compliance box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-stone-900 space-y-2">
              <p className="text-[9px] font-black uppercase tracking-widest text-orange-400">Compliance Notice</p>
              <p className="text-[11px] text-white/60 leading-relaxed font-medium">
                Continued use of our infrastructure constitutes acceptance of all updated security protocols and engineering cycles.
              </p>
            </div>
          </motion.div>

          {/* Right — quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex items-start lg:pt-4"
          >
            <div className="border-l-2 border-orange-400 pl-6 sm:pl-8 py-2">
              <p className="display italic text-stone-500 text-lg sm:text-xl md:text-2xl leading-relaxed font-medium">
                "By accessing Orange Mega Strategy, you enter into a binding enterprise service agreement with Orange Mega Software Solutions."
              </p>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-stone-100 mb-10 sm:mb-16" />

        {/* Terms Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {sections.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-5 sm:p-7 rounded-2xl bg-white border border-stone-100 hover:border-orange-100 hover:shadow-lg hover:shadow-orange-50 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center border border-orange-100 shrink-0">
                  {s.icon}
                </div>
                <h3 className="display font-black text-stone-900 text-sm sm:text-base tracking-tight">{s.title}</h3>
              </div>
              <p className="text-stone-500 text-xs sm:text-sm leading-relaxed font-medium">{s.desc}</p>
            </motion.div>
          ))}
        </div>

      </main>
    </div>
  );
}