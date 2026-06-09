import React, { useState, useEffect } from 'react';

export default function GoalsPage() {
  // 📚 THE SIX ELITE 30-DAY BLUEPRINTS
  const blueprints = [
    { id: 'tummy', title: 'Flat Tummy Shred', color: 'from-orange-500 to-red-600', exercises: ['Plank Taps', 'Bicycle Crunches', 'Leg Raises'] },
    { id: 'muscle', title: 'Muscle Mass Pro', color: 'from-blue-600 to-indigo-700', exercises: ['Bench Press', 'Barbell Rows', 'Squats'] },
    { id: 'stamina', title: 'Endurance Engine', color: 'from-emerald-500 to-teal-600', exercises: ['High Knees', 'Mountain Climbers', 'Burpees'] },
    { id: 'glute', title: 'Glute & Leg Sculpt', color: 'from-pink-500 to-rose-600', exercises: ['Hip Thrusts', 'Lunges', 'Glute Bridges'] },
    { id: 'power', title: 'Powerlifting Peak', color: 'from-red-600 to-black', exercises: ['Deadlifts', 'Overhead Press', 'Pause Squats'] },
    { id: 'yoga', title: 'Mobility & Flex', color: 'from-cyan-500 to-blue-500', exercises: ['Cobra Stretch', 'Warrior Pose', 'Childs Pose'] }
  ];

  // --- 💾 PERSISTENT SYSTEM STATE ---
  const [activePlanId, setActivePlanId] = useState(() => localStorage.getItem('fitlog_active_plan_id'));
  
  // Track which days are completed (e.g. [1, 2, 3])
  const [completedDays, setCompletedDays] = useState(() => {
    const saved = localStorage.getItem('fitlog_completed_days');
    return saved ? JSON.parse(saved) : [];
  });

  // Track the timestamp of the last completion to prevent skipping days
  const [lastCompletedDate, setLastCompletedDate] = useState(() => localStorage.getItem('fitlog_last_date'));

  useEffect(() => {
    if (activePlanId) localStorage.setItem('fitlog_active_plan_id', activePlanId);
    localStorage.setItem('fitlog_completed_days', JSON.stringify(completedDays));
    if (lastCompletedDate) localStorage.setItem('fitlog_last_date', lastCompletedDate);
  }, [activePlanId, completedDays, lastCompletedDate]);

  // --- ⚙️ LOGIC ENGINE ---
  const currentPlan = blueprints.find(b => b.id === activePlanId);
  
  // Calculate which day the user is on (e.g. if completedDays is [1], they are on Day 2)
  const currentDayNumber = completedDays.length + 1;

  // Check if the user already worked out TODAY
  const todayDateString = new Date().toLocaleDateString();
  const isDoneForToday = lastCompletedDate === todayDateString;

  const handleStartPlan = (id) => {
    setActivePlanId(id);
    setCompletedDays([]); // Reset progress for new plan
    setLastCompletedDate(null);
  };

  const handleFinishDay = () => {
    if (isDoneForToday) return;

    const newCompletedDays = [...completedDays, currentDayNumber];
    setCompletedDays(newCompletedDays);
    setLastCompletedDate(todayDateString);

    // Audio confirmation (Premium touch)
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    osc.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + 0.2);
    
    alert(`Day ${currentDayNumber} Complete! See you tomorrow for Day ${currentDayNumber + 1}!`);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 animate-fadeIn pb-20">
      
      {/* HEADER OVERVIEW */}
      <div className="bg-slate-900/40 p-6 rounded-3xl border border-slate-800/80 backdrop-blur-md flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-white uppercase tracking-tighter">Transformation Hub</h1>
          <p className="text-xs text-slate-400">Step-by-step 30-day roadmap. One day at a time.</p>
        </div>
        {activePlanId && (
          <button 
            onClick={() => {setActivePlanId(null); localStorage.removeItem('fitlog_active_plan_id');}}
            className="text-[10px] font-bold text-red-400 bg-red-400/10 px-3 py-1.5 rounded-xl border border-red-400/20 uppercase"
          >
            Reset Plan
          </button>
        )}
      </div>

      {!activePlanId ? (
        /* 🏛️ VIEW 1: SELECT FROM 6 PLANS */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blueprints.map((plan) => (
            <div key={plan.id} className="bg-slate-900/60 border border-slate-800 p-6 rounded-3xl flex flex-col justify-between group hover:border-blue-500/50 transition-all">
              <div>
                <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">30-Day Program</span>
                <h3 className="text-xl font-black text-white mt-1 group-hover:text-blue-400 transition-colors">{plan.title}</h3>
                <p className="text-xs text-slate-500 mt-2">Targeted daily sequences for maximum physiological adaptation.</p>
              </div>
              <button 
                onClick={() => handleStartPlan(plan.id)}
                className={`w-full mt-6 bg-linear-to-r ${plan.color} text-white font-black py-3 rounded-xl text-xs uppercase tracking-widest transition-transform active:scale-95 shadow-lg`}
              >
                Initialize Plan
              </button>
            </div>
          ))}
        </div>
      ) : (
        /* 🎯 VIEW 2: THE DAILY ROADMAP HUD */
        <div className="max-w-xl mx-auto space-y-6">
          
          {/* Progress Circular/Bar HUD */}
          <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-[40px] text-center space-y-4 shadow-2xl relative overflow-hidden">
             <div className="relative z-10">
                <span className="bg-blue-500/10 text-blue-400 text-[10px] font-black px-3 py-1 rounded-full border border-blue-500/20 uppercase tracking-widest">
                  {currentPlan.title}
                </span>
                
                <h2 className="text-5xl font-black text-white mt-4">DAY {currentDayNumber}</h2>
                <div className="flex justify-center gap-1 mt-2">
                   {[...Array(30)].map((_, i) => (
                     <div key={i} className={`h-1.5 w-2 rounded-full ${i < completedDays.length ? 'bg-emerald-400' : 'bg-slate-800'}`}></div>
                   ))}
                </div>
                <p className="text-slate-500 text-[10px] mt-4 uppercase font-bold tracking-widest">Overall Progress: {Math.round((completedDays.length / 30) * 100)}%</p>
             </div>
             {/* Subtle background decoration */}
             <div className="absolute -bottom-10 -right-10 text-white/3 text-9xl font-black select-none italic">GOAL</div>
          </div>

          {/* TODAY'S EXERCISE CARD */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-xl">
             <h3 className="text-sm font-black text-white uppercase tracking-wider border-b border-slate-800 pb-3">
               {isDoneForToday ? "✅ Today's Task Concluded" : "🔥 Today's Routine"}
             </h3>

             {isDoneForToday ? (
               <div className="py-10 text-center space-y-3">
                  <div className="text-4xl">🌙</div>
                  <h4 className="text-lg font-bold text-white">Recovery Phase Active</h4>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto">You've mastered Day {completedDays.length}. Your muscles are now repairing. Come back in 24 hours for Day {currentDayNumber + 1}!</p>
               </div>
             ) : (
               <>
                 <div className="space-y-3">
                    {currentPlan.exercises.map((ex, i) => (
                      <div key={i} className="flex items-center gap-4 bg-slate-950/50 p-4 rounded-2xl border border-slate-800/50">
                        <span className="h-8 w-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 font-black text-xs">{i+1}</span>
                        <div>
                          <p className="text-sm font-bold text-white">{ex}</p>
                          <p className="text-[10px] text-slate-500">Perform 4 Sets × 12 Reps</p>
                        </div>
                      </div>
                    ))}
                 </div>

                 <button 
                  onClick={handleFinishDay}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-4 rounded-2xl text-sm uppercase tracking-widest shadow-lg shadow-emerald-500/20 transition-all active:scale-95"
                 >
                   Finish Day {currentDayNumber} Workout
                 </button>
               </>
             )}
          </div>

          <p className="text-center text-[10px] text-slate-600 font-bold uppercase tracking-widest">
            Note: You cannot skip days. Consistency is the only path to results.
          </p>

        </div>
      )}
    </div>
  );
}