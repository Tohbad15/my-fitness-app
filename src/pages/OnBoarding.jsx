import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function OnBoarding({ setProfileData }) {
  const navigate = useNavigate(); 

  const [name, setName] = useState('');
  const [goal, setGoal] = useState('Build Muscle');
  const [weight, setWeight] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Save the input values into your global app state
    setProfileData({
      name: name || 'Athlete',
      goal: goal,
      weight: weight || 75
    });

    
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-950 px-4 relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-position-[4rem_4rem] mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      
      <div className="relative z-10 bg-slate-900/60 border border-slate-800/80 p-8 rounded-3xl max-w-md w-full backdrop-blur-xl shadow-2xl space-y-6">
        <div className="text-center">
          <span className="text-[10px] font-black tracking-widest text-emerald-400 uppercase bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
            Profile Setup
          </span>
          <h2 className="text-2xl font-black text-white mt-2">Build Your Identity</h2>
          <p className="text-xs text-slate-400 mt-1">Let's customize your tracking metrics to match your exact targets.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Your Name</label>
            <input 
              type="text" required value={name} onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Toba" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Primary Fitness Goal</label>
            <select 
              value={goal} onChange={(e) => setGoal(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
            >
              <option value="Build Muscle">Build Muscle 💪</option>
              <option value="Cardio & Endurance">Cardio & Endurance 🏃‍♂️</option>
              <option value="Fat Loss">Fat Loss 🔥</option>
              <option value="Powerlifting">Powerlifting 🏋️‍♂️</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Current Weight (kg)</label>
            <input 
              type="number" required value={weight} onChange={(e) => setWeight(e.target.value)}
              placeholder="e.g. 75" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <button type="submit" className="w-full bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black py-3.5 rounded-xl text-xs uppercase tracking-widest shadow-lg shadow-blue-600/20 transition-all active:scale-95 pt-4">
            Initialize Dashboard →
          </button>
        </form>
      </div>
    </div>
  );
}