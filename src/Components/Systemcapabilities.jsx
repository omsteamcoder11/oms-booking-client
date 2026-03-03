import React from "react";
import { motion } from "framer-motion";
import {
  Laptop,
  Smartphone,
  Palette,
  ShoppingCart,
  BarChart3,
  Lock
} from "lucide-react";

/* SERVICES DATA */
const services = [
  {
    icon: Laptop,
    title: "Web Development",
    desc: "Custom websites and web applications built using modern technologies that are fast, secure, and scalable."
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Native and cross-platform mobile applications delivering smooth performance and excellent user experience."
  },
  {
    icon: Palette,
    title: "UI / UX Design",
    desc: "Clean, intuitive, and user-focused designs that enhance engagement and improve conversions."
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    desc: "Complete e-commerce platforms with secure payments, inventory management, and admin dashboards."
  },
  {
    icon: BarChart3,
    title: "Digital Marketing",
    desc: "SEO and performance marketing strategies to increase online visibility and generate quality leads."
  },
  {
    icon: Lock,
    title: "Cybersecurity",
    desc: "Protect your digital assets with strong security audits, data protection, and best practices."
  }
];

/* CONTAINER ANIMATION */
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 }
  }
};

/* CARD ENTRY */
const cardEntry = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

/* FLOATING LOOP */
const floating = {
  animate: {
    y: [0, -6, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

export default function ServicesPage() {
  return (
    <section className="relative bg-[#f9fafb] py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0b1220] mb-4">
            Our Services
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            End-to-end IT solutions crafted to help businesses grow, scale,
            and lead in the digital era.
          </p>
        </div>

        {/* SERVICES GRID */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-6
            sm:gap-8
            lg:gap-12
            place-items-center
          "
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={i}
                variants={cardEntry}
                whileHover={{ y: -12 }}
                className="
                  group
                  bg-white
                  rounded-3xl
                  p-6
                  sm:p-8
                  lg:p-9
                  max-w-[340px]
                  w-full
                  border border-gray-100
                  shadow-[0_20px_40px_rgba(0,0,0,0.08)]
                  hover:shadow-[0_35px_70px_rgba(0,0,0,0.15)]
                  transition-all
                  duration-300
                  relative
                  isolate
                "
              >
                {/* FLOATING INNER */}
                <motion.div variants={floating} animate="animate">
                  {/* ICON */}
                  <div className="
                    w-14 h-14
                    sm:w-16 sm:h-16
                    rounded-2xl
                    bg-orange-100
                    flex
                    items-center
                    justify-center
                    mb-6
                    transition
                    group-hover:scale-110
                  ">
                    <Icon className="text-orange-600" size={28} />
                  </div>

                  {/* TITLE */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#0b1220] mb-3">
                    {service.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="text-gray-600 leading-relaxed mb-6 text-sm sm:text-base">
                    {service.desc}
                  </p>

                  {/* BUTTON */}
                  <button className="
                    px-5 py-2.5
                    sm:px-6 sm:py-3
                    bg-orange-600
                    text-white
                    rounded-full
                    text-sm
                    font-semibold
                    hover:bg-orange-500
                    transition
                  ">
                    Learn More
                  </button>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* BACKGROUND SHAPES */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-orange-100 opacity-40 rounded-full -z-10" />
      <div className="absolute bottom-0 -left-40 w-96 h-96 bg-blue-100 opacity-40 rounded-full -z-10" />
    </section>
  );
}
