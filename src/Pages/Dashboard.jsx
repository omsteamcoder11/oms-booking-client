import React from 'react';

// Make sure it says 'export default' here
const Dashboard = ({ percentage = 0, userData = {} }) => {
  return (
    <div className="p-10 max-w-4xl mx-auto pt-24 text-white">
      <h1 className="text-3xl font-black italic uppercase mb-8">Business Dashboard</h1>
      
      <div className="flex justify-between mb-2">
        <span className="font-bold text-slate-400 uppercase text-xs tracking-widest">Profile Completion</span>
        <span className="text-orange-500 font-black">{percentage}%</span>
      </div>
      
      <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden border border-white/5">
        <div 
          className="bg-orange-600 h-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(234,88,12,0.5)]" 
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        <div className="bg-slate-900 p-6 rounded-2xl border border-white/5">
          <p className="text-white/30 text-[10px] font-bold uppercase mb-2">Business Name</p>
          <p className="text-white font-medium uppercase">{userData.business_name || "Not set"}</p>
        </div>
        <div className="bg-slate-900 p-6 rounded-2xl border border-white/5">
          <p className="text-white/30 text-[10px] font-bold uppercase mb-2">Account Status</p>
          <p className="text-green-500 font-black italic uppercase tracking-tighter">Verified Member</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; // <--- THIS LINE IS ESSENTIAL