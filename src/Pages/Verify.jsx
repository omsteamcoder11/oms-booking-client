import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { UserCheck, Loader2, ShieldCheck, ArrowRight } from "lucide-react";

export default function VerifyPage() {
  const [searchParams] = useSearchParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showConfirmation, setShowConfirmation] = useState(false); // New Guard
  const navigate = useNavigate();

  const email = searchParams.get("email");

  useEffect(() => {
    const fetchAndHold = async () => {
      if (!email) return setLoading(false);

      try {
        const res = await fetch(`http://localhost:3000/auth/get-user?email=${email}`);
        const data = await res.json();

        if (data.success) {
          setUser(data.user);
          // We wait a split second then show the UI to prevent "flicker" redirects
          setTimeout(() => {
            setLoading(false);
            setShowConfirmation(true);
          }, 500);
        }
      } catch (err) {
        console.error("Fetch error", err);
        setLoading(false);
      }
    };

    fetchAndHold();
  }, [email]);

  const handleFinalLogin = () => {
    localStorage.setItem("user", JSON.stringify(user));
    navigate("/dashboard");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <Loader2 className="text-orange-600 animate-spin" size={40} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6">
      <AnimatePresence>
        {showConfirmation && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }}
            className="bg-[#0f1117] border border-white/10 rounded-[2rem] p-10 w-full max-w-md shadow-2xl text-center"
          >
            <div className="h-20 w-20 mx-auto rounded-full bg-orange-600/20 border border-orange-600/30 flex items-center justify-center mb-6">
              <UserCheck className="text-orange-600" size={40} />
            </div>

            <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter mb-2">Login Required</h2>
            <p className="text-white/30 text-[10px] font-bold uppercase tracking-[0.2em] mb-8 text-center">Please confirm your identity</p>

            <div className="bg-white/5 rounded-2xl p-6 border border-white/5 text-left mb-8 space-y-4">
               <div>
                  <label className="text-[9px] font-black text-orange-600 uppercase tracking-widest block mb-1">Full Name</label>
                  <p className="text-white font-black italic uppercase text-lg">{user?.name}</p>
               </div>
               <div>
                  <label className="text-[9px] font-black text-white/20 uppercase tracking-widest block mb-1">Email Address</label>
                  <p className="text-white/60 font-medium text-sm">{user?.email}</p>
               </div>
            </div>

            <button 
              onClick={handleFinalLogin}
              className="w-full py-5 rounded-2xl bg-orange-600 text-white font-black italic uppercase text-sm flex items-center justify-center gap-3 hover:bg-orange-500 transition-all shadow-xl shadow-orange-600/20"
            >
              CONFIRM & LOGIN <ArrowRight size={20}/>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}