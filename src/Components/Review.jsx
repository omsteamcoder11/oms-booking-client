import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, MapPin, ShieldCheck } from "lucide-react";

const reviews = [
  {
    name: "Rajesh Kumar",
    location: "Marthandam",
    service: "MLM Software Architecture",
    text: "The binary software logic provided by Orange Mega is top-notch. Our system handles 10k+ users with zero latency. Truly the tech giants of Kanyakumari district.",
    rating: 5,
  },
  {
    name: "Ananya S.",
    location: "Nagercoil",
    service: "Android App Development",
    text: "Converted our retail business into a smooth mobile experience. Their support team at Clover Plaza is prompt and technically sound.",
    rating: 5,
  },
  {
    name: "Deepak V.",
    location: "Kanyakumari",
    service: "Digital Marketing Strategy",
    text: "Orange Mega Software helped us dominate local search results. Professional service and transparent reporting since 2011.",
    rating: 4,
  },
];

export default function OrangeMegaReviews() {
  const [index, setIndex] = useState(0);

  // AUTO SLIDE
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const review = reviews[index];

  return (
    <section className="py-24 bg-[#f8f9fa] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-100/60 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-zinc-200/60 blur-[120px] rounded-full" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* HEADER */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-950 text-white text-[10px] font-black uppercase tracking-[0.4em] mb-6">
            <ShieldCheck size={14} className="text-orange-500" />
            Verified Testimonials
          </div>

          <h2 className="text-4xl md:text-6xl font-extrabold italic uppercase tracking-tight text-zinc-900">
            Client <span className="text-orange-600">Feedback</span>
          </h2>

          <p className="text-zinc-500 font-semibold italic mt-4 uppercase text-xs tracking-[0.2em]">
            Trusted by businesses across Kanyakumari
          </p>
        </div>

        {/* SLIDER */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6 }}
              className="relative group"
            >
              {/* Neon border */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_180deg,#ffffff_220deg,transparent_260deg,#ea580c_360deg)] opacity-40"
                />
              </div>

              {/* Card */}
              <div className="relative z-10 m-[2px] bg-zinc-950 p-8 rounded-[22px] border border-white/5">
                <div className="flex justify-between items-start mb-6">
                  <Quote size={38} className="text-orange-600/30" />
                  <div
                    className="flex gap-1"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="fill-orange-500 text-orange-500"
                      />
                    ))}
                  </div>
                </div>

                <p className="text-zinc-300 italic font-medium leading-relaxed mb-8">
                  “{review.text}”
                </p>

                <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-black uppercase italic text-sm">
                      {review.name}
                    </h4>
                    <div className="flex items-center gap-2 text-zinc-500 text-[10px] uppercase font-bold mt-1">
                      <MapPin size={10} className="text-orange-600" />
                      {review.location}
                    </div>
                  </div>

                  <span className="bg-zinc-900 px-3 py-1 rounded-full text-[9px] font-black text-orange-500 uppercase border border-orange-500/20">
                    {review.service}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
