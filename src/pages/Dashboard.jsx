import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function Dashboard({ profileData, workouts, addWorkoutEntry }) {
  const navigate = useNavigate();
  const user = profileData || { name: 'Toba', goal: 'Build Muscle', weight: 75 };

  // --- 1. FITNESS GOALS STATE (Saves locally to satisfy assignment criteria) ---
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('fitlog_goals');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: "Bench press 100kg", targetDate: "2026-06-30", completed: false },
      { id: 2, text: "Run 5km without stopping", targetDate: "2026-07-15", completed: false }
    ];
  });

  const [newGoalText, setNewGoalText] = useState('');
  const [newGoalDate, setNewGoalDate] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    localStorage.setItem('fitlog_goals', JSON.stringify(goals));
  }, [goals]);

  // --- 2. PREMIUM DYNAMIC CALENDAR ENGINE ---
  // Generates a rolling list of the past 7 days based on the EXACT local timestamp right now
  const getDynamicChartData = () => {
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const chartArray = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i); // Step backward from today to map out the week cleanly

      const dayLabel = weekdays[d.getDay()]; // e.g., "Mon"
      const dateStringMatch = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); // e.g., "May 21"

      // Count how many entries the user actually logged on this exact calendar calendar date string match
      const matchingCount = workouts.filter(w => w.date === dateStringMatch).length;

      chartArray.push({
        day: `${dayLabel} (${d.getDate()})`, // Shows layout like "Thu (21)"
        count: matchingCount
      });
    }

    return chartArray;
  };

  const dynamicChartData = getDynamicChartData();

  // --- 3. RECOMMENDED TRAINING SPLITS PARADIGM ---
  const premiumPlans = [
    { 
      title: "Strength Builder", 
      description: "Heavy compound lifting focused on progressive muscle growth.", 
      duration: "45 mins", level: "Intermediate", color: "from-blue-600 to-indigo-700",
      exercises: [
        { name: "Barbell Squats", sets: 4, reps: 8, weightUsed: 60, duration: 15 },
        { name: "Bench Press", sets: 4, reps: 8, weightUsed: 50, duration: 15 },
        { name: "Deadlifts", sets: 3, reps: 5, weightUsed: 80, duration: 15 }
      ]
    },
    { 
      title: "HIIT Shred", 
      description: "High-intensity metabolic cardio loops to amplify fat burn.", 
      duration: "25 mins", level: "All Levels", color: "from-emerald-600 to-teal-700",
      exercises: [
        { name: "Burpees", sets: 3, reps: 20, weightUsed: 0, duration: 8 },
        { name: "Jump Squats", sets: 3, reps: 15, weightUsed: 0, duration: 8 },
        { name: "Mountain Climbers", sets: 3, reps: 30, weightUsed: 0, duration: 9 }
      ]
    }
  ];

  const handleTrackEntirePlan = (plan) => {
    plan.exercises.forEach(ex => {
      addWorkoutEntry(ex.name, ex.sets, ex.reps, ex.weightUsed, ex.duration);
    });
    setSelectedPlan(null);
  };

  const handleAddGoal = (e) => {
    e.preventDefault();
    if (!newGoalText || !newGoalDate) return;
    const newGoal = {
      id: Date.now(),
      text: newGoalText,
      targetDate: newGoalDate,
      completed: false
    };
    setGoals([...goals, newGoal]);
    setNewGoalText('');
    setNewGoalDate('');
  };

  const toggleGoal = (id) => {
    setGoals(goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  return (
    <div className="w-full space-y-8 animate-fadeIn pb-12">
      
      {/* 👑 DASHBOARD TOP BANNER */}
      <header className="flex justify-between items-center bg-slate-900/40 p-5 rounded-2xl border border-slate-800/80 backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-blue-500 tracking-widest uppercase">PRO DASHBOARD</span>
            <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[10px] px-2 py-0.5 rounded-full font-black">
              🔥 ACTIVE STREAK
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-white mt-1">
            Welcome back, <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-emerald-400">{user.name}</span>! 💪
          </h1>
        </div>
        <button 
          onClick={() => navigate('/')} 
          className="text-xs font-semibold px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all active:scale-95"
        >
          Sign Out
        </button>
      </header>

      {/* METRIC GRAPHS & TARGET BENCHMARKS TRACKER ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Dynamic Recharts Analytics Panel Component */}
        <div className="lg:col-span-2 bg-slate-900/40 p-6 rounded-3xl border border-slate-800/80 backdrop-blur-sm shadow-xl">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Workout Frequency (Past 7 Days)</h2>
          <div className="w-full h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dynamicChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={12} allowDecimals={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Goals Benchmark Dynamic Card List */}
        <div className="bg-slate-900/40 p-6 rounded-3xl border border-slate-800/80 backdrop-blur-sm flex flex-col justify-between shadow-xl">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Target Benchmarks</h2>
            <div className="space-y-2 max-h-36 overflow-y-auto mb-4 pr-1">
              {goals.map(g => (
                <div 
                  key={g.id} 
                  onClick={() => toggleGoal(g.id)} 
                  className="flex items-start gap-3 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/50 cursor-pointer hover:border-slate-700 transition-colors"
                >
                  <input type="checkbox" checked={g.completed} readOnly className="mt-1 accent-emerald-500 rounded cursor-pointer" />
                  <div>
                    <p className={`text-xs font-bold ${g.completed ? 'line-through text-slate-500' : 'text-slate-200'}`}>{g.text}</p>
                    <p className="text-[10px] text-slate-500 font-medium mt-0.5">Target: {g.targetDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleAddGoal} className="space-y-2 border-t border-slate-800/80 pt-3">
            <input 
              type="text" required value={newGoalText} onChange={(e) => setNewGoalText(e.target.value)}
              placeholder="Benchmark Target (e.g. 50 Push-ups)" className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            />
            <input 
              type="date" required value={newGoalDate} onChange={(e) => setNewGoalDate(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            />
            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 rounded-lg text-xs transition-colors uppercase tracking-wider">
              Add Benchmark
            </button>
          </form>
        </div>

      </div>

      {/* TRAINING SPLITS ROUTINES LIST PANEL */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-black tracking-wider text-white uppercase">Pre-Loaded Training Splits</h2>
          <p className="text-xs text-slate-400 mt-0.5">💡 Click on any module below to inspect full routines and instantly commit them to history.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {premiumPlans.map((plan, index) => (
            <div 
              key={index} 
              onClick={() => setSelectedPlan(plan)} 
              className={`bg-linear-to-br ${plan.color} p-6 rounded-2xl shadow-xl relative overflow-hidden group hover:scale-[1.01] active:scale-95 transition-all cursor-pointer`}
            >
              <div className="absolute right-2.5 bottom-5 text-white/5 font-black text-8xl select-none group-hover:scale-105 transition-transform">GYM</div>
              <span className="text-[9px] uppercase font-black tracking-widest bg-black/20 px-2 py-0.5 rounded text-white">{plan.level}</span>
              <h3 className="text-xl font-black text-white mt-2">{plan.title}</h3>
              <p className="text-slate-100/70 text-xs mt-1 mb-4 max-w-sm">{plan.description}</p>
              <span className="text-xs font-semibold bg-white/10 px-3 py-1.5 rounded-xl border border-white/10 text-white backdrop-blur-sm">{plan.duration}</span>
            </div>
          ))}
        </div>
      </section>

      {/* HISTORY ACTIVITY SESSION SUMMARY */}
      <section className="bg-slate-900/20 p-6 rounded-3xl border border-slate-800/80 flex flex-col shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Recent Activity Logs ({workouts.length})</h2>
          <button 
            onClick={() => navigate('/log-workout')}
            className="text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors uppercase tracking-wider"
          >
            + Form Entry
          </button>
        </div>
        
        <div className="space-y-2.5 overflow-y-auto max-h-70 pr-1">
          {workouts.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-8 font-medium">No activity logged this week yet. Launch a routine split to begin tracking!</p>
          ) : (
            workouts.map((workout) => (
              <div key={workout.id} className="flex justify-between items-center bg-slate-900/50 border border-slate-800/60 p-4 rounded-xl hover:border-slate-700 transition-colors">
                <div>
                  <h4 className="font-bold text-white text-sm">{workout.type}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {workout.sets} sets × {workout.reps} reps {workout.weightUsed > 0 && `@ ${workout.weightUsed}kg`} {workout.duration > 0 && `• [${workout.duration}m]`}
                  </p>
                </div>
                <span className="text-[10px] font-semibold bg-slate-800 border border-slate-700 text-slate-400 px-2.5 py-1 rounded-lg">
                  {workout.date}
                </span>
              </div>
            ))
          )}
        </div>
      </section>

      {/* DETAILED INTERACTIVE SPLIT POPUP MODAL */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-sm w-full p-6 relative shadow-2xl">
            <button onClick={() => setSelectedPlan(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white text-sm">✕</button>
            <span className="text-[9px] uppercase font-black tracking-widest bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded">{selectedPlan.level} Split</span>
            <h3 className="text-xl font-black text-white mt-1.5">{selectedPlan.title}</h3>
            <p className="text-slate-400 text-xs mb-4">{selectedPlan.description}</p>
            
            <div className="space-y-2 mb-5">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Routine Structure:</h4>
              {selectedPlan.exercises.map((ex, idx) => (
                <div key={idx} className="bg-slate-950/60 border border-slate-800/60 p-2.5 rounded-xl flex justify-between items-center">
                  <span className="font-bold text-xs text-slate-200">{ex.name}</span>
                  <span className="text-[10px] text-slate-400 font-medium bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                    {ex.sets}x{ex.reps} {ex.weightUsed > 0 && `@${ex.weightUsed}kg`}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => setSelectedPlan(null)} className="bg-slate-800 text-slate-300 font-bold py-2.5 rounded-xl text-xs active:scale-95 transition-all">Dismiss</button>
              <button onClick={() => handleTrackEntirePlan(selectedPlan)} className="bg-blue-600 hover:bg-blue-500 text-white font-black py-2.5 rounded-xl text-xs uppercase tracking-wide active:scale-95 transition-all">Log Routine</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}