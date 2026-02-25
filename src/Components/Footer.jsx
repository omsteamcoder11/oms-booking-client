import { Phone, CalendarCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function StickyFooter() {
  return (
    <footer
      className="
        fixed bottom-0 left-0 right-0
        z-[9999]
        bg-white/95 backdrop-blur-xl
        border-t border-slate-200
        shadow-[0_-8px_24px_-10px_rgba(0,0,0,0.22)]
      "
    >
      <div
        className="
          w-full max-w-7xl mx-auto
          px-3 sm:px-6
          py-2
          flex items-center justify-between
          gap-3
        "
      >
        {/* CALL BUTTON – LEFT */}
        <motion.a
          href="tel:+919XXXXXXXXX"
          whileTap={{ scale: 0.96 }}
          animate={{
            boxShadow: [
              "0 0 0 rgba(0,0,0,0)",
              "0 0 14px rgba(15,23,42,0.55)",
              "0 0 0 rgba(0,0,0,0)",
            ],
          }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            flex items-center gap-2
            px-4 sm:px-6
            h-10 sm:h-12
            rounded-lg sm:rounded-xl
            bg-slate-900
            text-white
            text-xs sm:text-sm
            font-semibold
            shadow-md
            whitespace-nowrap
          "
        >
          <Phone size={16} className="sm:size-[18px]" />
          Call
        </motion.a>

        {/* PRICE BUTTON – RIGHT */}
        {/* <motion.div
          whileTap={{ scale: 0.96 }}
          className="
            flex items-center gap-2
            px-4 sm:px-6
            h-10 sm:h-12
            rounded-lg sm:rounded-xl
            bg-orange-600
            text-white
            text-xs sm:text-sm
            font-bold
            shadow-md
            whitespace-nowrap
          "
        >
         Book at ₹250 

        </motion.div> */}
<motion.div
  whileHover={{ rotateX: 6, rotateY: -6 }}
  whileTap={{ scale: 0.94 }}
  transition={{ type: "spring", stiffness: 200, damping: 15 }}
  onClick={() => window.dispatchEvent(new Event("open-booking-modal"))}
  className="
    relative
    flex items-center justify-center
    px-8
    h-12
    rounded-xl
    bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700
    text-white
    font-bold
    tracking-wide
    cursor-pointer
    overflow-hidden
    premium-3d-btn
  "
  style={{ transformStyle: "preserve-3d" }}
>
  {/* Outer Glow */}
  <span className="btn-glow-3d"></span>

  {/* Shine Sweep */}
  <span className="btn-shine-3d"></span>

  <span className="relative z-10">
    Book at ₹250
  </span>
</motion.div>
      </div>
    </footer>
  );
}
