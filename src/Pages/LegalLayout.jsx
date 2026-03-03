import { useNavigate } from "react-router-dom";
import Footer from "../Components/Footer";

export default function LegalLayout({ title, children }) {
  const navigate = useNavigate();

  return (
    <>
      <div className="min-h-screen bg-[#F8FAFC] px-6 py-24">
        <div className="max-w-4xl mx-auto bg-white rounded-[2rem] p-8 md:p-14 shadow-xl border border-slate-100 relative">

          {/* CLOSE / BACK BUTTON */}
          <button
            onClick={() => navigate(-1)}
            className="absolute top-6 right-6 text-sm font-semibold text-slate-500 hover:text-orange-600 transition"
          >
            ✕ Close
          </button>

          <h1 className="text-3xl md:text-5xl font-black text-slate-950 mb-8">
            {title}
          </h1>

          <div className="space-y-5 text-slate-600 leading-relaxed">
            {children}
          </div>
        </div>
      </div>

      {/* FOOTER ON EVERY LEGAL PAGE */}
      <Footer />
    </>
  );
}
