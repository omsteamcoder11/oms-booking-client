import { Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function StickyFooter() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-[9999] bg-white/95 backdrop-blur-xl border-t border-slate-200 shadow-[0_-4px_16px_-6px_rgba(0,0,0,0.15)]">

      <style>{`
        .btn-glow-3d {
          position: absolute; inset: 0;
          background: radial-gradient(ellipse at 60% 0%, rgba(255,255,255,0.22) 0%, transparent 70%);
          border-radius: inherit;
          pointer-events: none;
        }
        .btn-shine-3d {
          position: absolute; top: 0; left: -75%;
          width: 50%; height: 100%;
          background: linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.28) 50%, transparent 100%);
          transform: skewX(-20deg);
          pointer-events: none;
          animation: shine-sweep 3.5s ease-in-out infinite;
        }
        @keyframes shine-sweep {
          0%   { left: -75%; opacity: 0; }
          20%  { opacity: 1; }
          60%  { left: 130%; opacity: 0; }
          100% { left: 130%; opacity: 0; }
        }
      `}</style>

      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2">

        {/* CALL — left */}
        <motion.a
          href="tel:+919XXXXXXXXX"
          whileTap={{ scale: 0.96 }}
          animate={{
            boxShadow: [
              "0 0 0 rgba(0,0,0,0)",
              "0 0 12px rgba(15,23,42,0.5)",
              "0 0 0 rgba(0,0,0,0)",
            ],
          }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-1.5 px-3 sm:px-5 h-9 sm:h-10 rounded-lg bg-slate-900 text-white text-[11px] sm:text-xs font-semibold whitespace-nowrap"
        >
          <Phone size={13} fill="currentColor" />
          Call
        </motion.a>

        {/* BOOK — right, with full 3D glow + shine restored */}
        <motion.div
          whileHover={{ rotateX: 6, rotateY: -6 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          onClick={() => window.dispatchEvent(new Event("open-booking-modal"))}
          className="
            relative flex items-center justify-center
            px-4 sm:px-7
            h-9 sm:h-10
            rounded-lg
            bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700
            text-white text-[11px] sm:text-xs font-bold tracking-wide
            cursor-pointer overflow-hidden whitespace-nowrap
          "
          style={{ transformStyle: "preserve-3d" }}
        >
          <span className="btn-glow-3d" />
          <span className="btn-shine-3d" />
          <span className="relative z-10">Book at ₹299</span>
        </motion.div>

      </div>
    </footer>
  );
}