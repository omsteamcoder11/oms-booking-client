import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Laptop,
  Smartphone,
  Palette,
  ShoppingCart,
  BarChart3,
  Lock,
  ArrowUpRight,
} from "lucide-react";


/* ─────────────────────────────────────────────
   SERVICES DATA  (id used as React key)
───────────────────────────────────────────── */
const services = [
  {
    id: "web-dev",
    icon: Laptop,
    label: "Web Development",
    title: "Web\nDevelopment",
    desc: "Custom websites and web applications built with modern technologies — fast, secure, and built to scale.",
    accent: "#FF5C00",
    tag: "Full‑Stack",
  },
  {
    id: "mobile-dev",
    icon: Smartphone,
    label: "Mobile App Development",
    title: "Mobile App\nDevelopment",
    desc: "Native and cross-platform apps delivering buttery-smooth performance and an experience users love.",
    accent: "#0057FF",
    tag: "iOS & Android",
  },
  {
    id: "ui-ux",
    icon: Palette,
    label: "UI / UX Design",
    title: "UI / UX\nDesign",
    desc: "Clean, intuitive, and user-focused designs that reduce friction, boost engagement, and convert visitors.",
    accent: "#9B00FF",
    tag: "Design Systems",
  },
  {
    id: "ecommerce",
    icon: ShoppingCart,
    label: "E-commerce Solutions",
    title: "E-commerce\nSolutions",
    desc: "End-to-end commerce platforms with secure payments, smart inventory, and a powerful admin dashboard.",
    accent: "#00A86B",
    tag: "Shopify / Custom",
  },
  {
    id: "digital-marketing",
    icon: BarChart3,
    label: "Digital Marketing",
    title: "Digital\nMarketing",
    desc: "SEO and performance marketing strategies engineered to grow your visibility and generate quality leads.",
    accent: "#E6A700",
    tag: "SEO & Growth",
  },
  {
    id: "cybersecurity",
    icon: Lock,
    label: "Cybersecurity",
    title: "Cyber\nSecurity",
    desc: "Protect every layer of your digital presence with thorough audits, hardened infra, and best practices.",
    accent: "#FF2D55",
    tag: "Audits & Compliance",
  },
];

/* ─────────────────────────────────────────────
   ANIMATION VARIANTS
───────────────────────────────────────────── */
const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 48, scale: 0.97 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 },
  }),
};

/* Float with staggered phase per card */
const floatVariants = (i) => ({
  animate: {
    y: [0, -7, 0],
    transition: {
      duration: 3.8,
      repeat: Infinity,
      ease: "easeInOut",
      delay: i * 0.55,   // ← each card floats at a different phase
    },
  },
});

/* ─────────────────────────────────────────────
   CARD COMPONENT
───────────────────────────────────────────── */
function ServiceCard({ service, index }) {
  const Icon = service.icon;
  const { accent } = service;

  return (
    <motion.article
      key={service.id}
      custom={index}
      variants={cardVariants}
      whileHover={{ y: -10, transition: { duration: 0.3, ease: "easeOut" } }}
      aria-label={service.label}
      className="
        group relative isolate
        bg-white
        border border-gray-100
        rounded-[28px]
        p-8 lg:p-9
        w-full max-w-[360px]
        shadow-[0_8px_32px_rgba(0,0,0,0.07)]
        hover:shadow-[0_24px_64px_rgba(0,0,0,0.14)]
        transition-shadow duration-300
        overflow-hidden
        cursor-pointer
      "
    >
      {/* Subtle accent glow on hover — CSS only, no JS */}
      <div
        className="
          absolute inset-0 opacity-0 group-hover:opacity-100
          transition-opacity duration-500 pointer-events-none rounded-[28px]
        "
        style={{
          background: `radial-gradient(ellipse at 20% 20%, ${accent}18 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Top row: icon + tag */}
      <div className="flex items-start justify-between mb-7 relative">
        {/* Floating icon wrapper */}
        <motion.div
          variants={floatVariants(index)}
          animate="animate"
          aria-hidden="true"
        >
          <div
            className="
              w-14 h-14 rounded-2xl
              flex items-center justify-center
              transition-transform duration-300
              group-hover:scale-110
            "
            style={{ backgroundColor: `${accent}18` }}
          >
            <Icon size={26} style={{ color: accent }} aria-hidden="true" />
          </div>
        </motion.div>

        {/* Tag pill */}
        <span
          className="
            text-[11px] font-semibold tracking-wider uppercase
            px-3 py-1 rounded-full
            border
          "
          style={{
            color: accent,
            borderColor: `${accent}40`,
            backgroundColor: `${accent}0d`,
          }}
        >
          {service.tag}
        </span>
      </div>

      {/* Title */}
      <h3
        className="
          text-[1.25rem] sm:text-[1.35rem] font-extrabold leading-tight
          text-[#0b1220]
          mb-3 whitespace-pre-line
        "
      >
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-gray-500 text-sm leading-relaxed mb-8">
        {service.desc}
      </p>

      {/* CTA */}
      <button
        type="button"
        onClick={() => console.log(`Navigate to: ${service.id}`)}
        aria-label={`Learn more about ${service.label}`}
        className="
          inline-flex items-center gap-2
          text-sm font-semibold
          transition-all duration-200
          group/btn
        "
        style={{ color: accent }}
      >
        Learn More
        <span
          className="
            w-7 h-7 rounded-full flex items-center justify-center
            transition-all duration-200
            group-hover/btn:translate-x-1 group-hover/btn:scale-110
          "
          style={{ backgroundColor: `${accent}18` }}
          aria-hidden="true"
        >
          <ArrowUpRight size={14} />
        </span>
      </button>

      {/* Bottom accent bar */}
      <div
        className="
          absolute bottom-0 left-8 right-8 h-[3px]
          rounded-full opacity-0 group-hover:opacity-100
          transition-opacity duration-500
        "
        style={{ background: `linear-gradient(90deg, ${accent}, ${accent}60)` }}
        aria-hidden="true"
      />
    </motion.article>
  );
}

/* ─────────────────────────────────────────────
   PAGE COMPONENT
───────────────────────────────────────────── */
export default function ServicesPage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="
        relative bg-[#f8f9fb]
        py-24 sm:py-32 px-4 sm:px-6
        overflow-hidden
      "
      aria-labelledby="services-heading"
    >
      {/* ── Background decoration ── */}
      <div
        className="absolute -top-48 -right-48 w-[600px] h-[600px] rounded-full opacity-30 -z-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #FF5C0020, transparent 70%)" }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 -left-48 w-[600px] h-[600px] rounded-full opacity-20 -z-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #0057FF18, transparent 70%)" }}
        aria-hidden="true"
      />
      {/* Subtle dot-grid texture */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.025]"
        style={{
          backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-20 sm:mb-28"
        >
          <span className="
            inline-block text-xs font-bold tracking-[0.18em] uppercase
            text-orange-600 bg-orange-50
            px-4 py-1.5 rounded-full mb-5
          ">
            What we do
          </span>

          <h2
            id="services-heading"
            className="
              text-4xl sm:text-5xl md:text-[3.5rem] font-extrabold
              text-[#0b1220]
              leading-[1.1] tracking-tight mb-5
            "
          >
            Services built for{" "}
            <span className="text-orange-500 italic">impact</span>
          </h2>

          <p className="text-gray-500 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            End‑to‑end IT solutions crafted to help businesses grow, scale,
            and lead in the digital era.
          </p>
        </motion.div>

        {/* ── Grid ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-6 sm:gap-8 lg:gap-10
            place-items-center
          "
          role="list"
          aria-label="Our services"
        >
          {services.map((service, i) => (
            <div key={service.id} role="listitem" className="w-full flex justify-center">
              <ServiceCard service={service} index={i} />
            </div>
          ))}
        </motion.div>



      </div>
    </section>
  );
}