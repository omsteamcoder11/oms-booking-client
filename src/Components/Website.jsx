// WebsiteDesign.jsx — src/components/WebsiteDesign.jsx

import { useEffect, useRef, useState } from "react";

const OG = "#e85d04";

const keywords = [
  "Website Design Company in Kanyakumari",
  "Professional Web Design Tamil Nadu",
  "Affordable Website Designing India",
  "Responsive Website Development",
  "E-Commerce Website Kanyakumari",
  "Dynamic Website Design India",
  "WordPress Website Development",
  "Business Website Designer Nagercoil",
  "Mobile-Friendly Website Design",
  "SEO-Optimised Website India",
  "Low Cost Website Design Tamil Nadu",
  "Startup Website Design India",
  "Small Business Website Kanyakumari",
  "Payment Gateway Integration",
  "Live Chat Integration Website",
  "Business Email Setup India",
  "Social Media Marketing Tamil Nadu",
  "Google Ads Management Kanyakumari",
  "Digital Marketing South India",
  "Online Store Development India",
  "Website Redesign Services",
  "12-Hour Website Delivery India",
  "Free Domain Website India",
  "Static Website Design Kanyakumari",
  "Web Development Company Nagercoil",
  "Best Website Designer South India",
  "Website Design Agency Tamil Nadu",
  "Create Professional Website India",
  "Website Cost for Small Business",
  "Web Design Company Near Me",
];

export default function WebsiteDesign() {
  const [vis, setVis] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @keyframes fadeUpWD {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section ref={ref} className="w-full bg-white py-14 px-6 font-[Manrope]">
        <div
          className="max-w-4xl mx-auto"
          style={{ opacity: vis ? 1 : 0, animation: vis ? "fadeUpWD 0.6s ease both" : "none" }}
        >
          {/* ── Heading ── */}
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-3">
              Website Design
            </h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Businesses across India discover{" "}
              <span className="font-semibold" style={{ color: OG }}>OrangeMega Software</span>{" "}
              through these searches every single day.
            </p>
          </div>

          {/* ── Box ── */}
          <div
            className="rounded-2xl border border-gray-200 bg-white px-8 py-8 text-center"
            style={{ boxShadow: "0 4px 30px rgba(0,0,0,0.06)" }}
          >
            {/* Intro sentence */}
            <p className="text-sm text-gray-400 mb-6 italic">
              "Our clients find us by searching for:"
            </p>

            {/* Keywords — dot separated, color alternating */}
            <div className="leading-[2.6] text-[13px] sm:text-sm">
              {keywords.map((kw, i) => (
                <span key={kw}>
                  <span
                    className="font-semibold cursor-default hover:opacity-70 transition-opacity duration-150"
                    style={{
                      color:
                        i % 3 === 0 ? OG :
                        i % 3 === 1 ? "#111827" :
                        "#9ca3af",
                    }}
                  >
                    {kw}
                  </span>
                  {i < keywords.length - 1 && (
                    <span className="mx-2 text-gray-200 font-light">·</span>
                  )}
                </span>
              ))}
            </div>

            {/* Bottom note */}
            <div className="mt-8 pt-5 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-400">
              <span>✦ GST @ 18% applicable on all purchases</span>
              <span
                className="font-semibold"
                style={{ color: OG }}
              >
                Serving clients across India &amp; worldwide 🌍
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}