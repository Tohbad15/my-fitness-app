import React, { useState, useEffect } from 'react';

export default function LogWorkoutPage({ onAddWorkout }) {
  // 📚 Premium Exercise Database featuring Step-by-Step AI coaching tips
  const exerciseGuides = {
    "Incline Bench Press": {
      tips: ["Set the bench to a 30-45 degree angle.", "Lower the bar smoothly to your upper chest.", "Drive the weight up powerfully while keeping your shoulder blades packed."],
      target: "Upper Chest & Anterior Deltoids",
      tempo: "3s Lowering | 1s Exploding"
    },
    "Dumbbell Shoulder Press": {
      tips: ["Keep your core braced and don't arch your lower back.", "Press the dumbbells straight up until your arms are fully locked.", "Lower under control until your elbows form a 90-degree angle."],
      target: "Shoulder Caps (Lateral & Front Delts)",
      tempo: "2s Lowering | 1s Exploding"
    },
    "Tricep Overhead Extensions": {
      tips: ["Keep your elbows locked close to your ears; don't let them flare out.", "Lower the weight deeply behind your head to fully stretch the tricep long head.", "Extend straight up through your elbows."],
      target: "Triceps Long-Head",
      tempo: "3s Lowering | 1s Lockout"
    },
    "Lateral Raises": {
      tips: ["Lead with your elbows and keep a slight forward lean.", "Think about throwing the weights outward to the walls, not just up.", "Control the descent completely; don't swing."],
      target: "Side Deltoids (Shoulder Width)",
      tempo: "2s Lowering | 1s Hold"
    },
    "Burpees": {
      tips: ["Drop into a fluid squat, jump your feet back into a strong plank.", "Perform a full chest-to-floor push-up.", "Snap your feet back under your hips and explode vertically into a jump!"],
      target: "Full-Body Cardiovascular Stamina",
      tempo: "Continuous High-Velocity Rhythm"
    },
    "Mountain Climbers": {
      tips: ["Maintain a rigid straight plank line; keep your hips low.", "Drive your knees alternating toward your chest as fast as possible.", "Keep your hands directly stacked underneath your shoulders."],
      target: "Core Stability & Cardiovascular Endurance",
      tempo: "Rapid Alternating Cadence"
    },
    "Kettlebell Swings": {
      tips: ["Hinge at your hips; do not squat. This is a posterior chain snap.", "Drive your hips forward aggressively to project the bell outward.", "Let your arms act simply as ropes; your glutes drive the weight."],
      target: "Glutes, Hamstrings, & Hip Power",
      tempo: "Explosive Hinge Frequency"
    },
    "Plank Shoulder Taps": {
      tips: ["Set a wide foot base to keep your hips from rocking back and forth.", "Tap your right shoulder with your left hand without shifting your weight.", "Brace your core tightly throughout the movement."],
      target: "Deep Transverse Abdominals & Stability",
      tempo: "Slow, Controlled Cadence"
    },
    "Conventional Deadlifts": {
      tips: ["Pack your lats tight and pull the slack completely out of the barbell.", "Push the floor away through your heels, dragging the bar up your shins.", "Lock out your hips firmly at the top without leaning backward."],
      target: "Entire Posterior Chain (Back, Hamstrings, Glutes)",
      tempo: "1s Pull | 2s Controlled Reset"
    },
    "Romanian Deadlifts": {
      tips: ["Keep the barbell skimming close against your thighs.", "Push your hips far back into the wall behind you until you feel a deep hamstring stretch.", "Keep your spine completely neutral."],
      target: "Hamstrings & Glute-Ham Junction",
      tempo: "3s Eccentric Stretch | 1s Drive"
    },
    "Barbell Rows": {
      tips: ["Hinge forward to roughly a 45-degree angle with a flat back.", "Pull the bar toward your belly button, driving through your elbows.", "Squeeze your shoulder blades together tightly at the peak."],
      target: "Latissimus Dorsi & Rhomboids (Back Density)",
      tempo: "1s Pull | 1s Squeeze | 2s Lower"
    },
    "Pull-ups": {
      tips: ["Dead-hang completely, then depress your shoulder blades first.", "Drive your elbows down toward your back pockets to pull your chin over the bar.", "Control your descent slowly; avoid swinging."],
      target: "Upper Lat Width & Biceps",
      tempo: "1s Explode | 2s Controlled Drop"
    }
  };

  const workoutPlans = [
    { name: "Hypertrophy Push Split", category: "Strength", restTime: 60, exercises: ["Incline Bench Press", "Dumbbell Shoulder Press", "Tricep Overhead Extensions", "Lateral Raises"] },
    { name: "Metabolic HIIT Core", category: "Cardio", restTime: 30, exercises: ["Burpees", "Mountain Climbers", "Kettlebell Swings", "Plank Shoulder Taps"] },
    { name: "Posterior Chain Day", category: "Powerlifting", restTime: 90, exercises: ["Conventional Deadlifts", "Romanian Deadlifts", "Barbell Rows", "Pull-ups"] }
  ];

  // Engine States
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  
  // 🤖 AI Assistant Side Panel Overlay Toggle State
  const [showAiAssistant, setShowAiAssistant] = useState(false);

  // Manual Logger Form States
  const [customName, setCustomName] = useState('');
  const [sets, setSets] = useState(3);
  const [reps, setReps] = useState(10);
  const [weight, setWeight] = useState(0);
  const [duration, setDuration] = useState(15);

  useEffect(() => {
    let interval = null;
    if (isResting && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0 && isResting) {
      setIsResting(false);
      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(440, audioCtx.currentTime);
        oscillator.connect(audioCtx.destination);
        oscillator.start(); oscillator.stop(audioCtx.currentTime + 0.3);
      } catch (e) { console.log("Audio feedback enabled."); }
    }
    return () => clearInterval(interval);
  }, [isResting, timeLeft]);

  const startPlanRoutine = (plan) => {
    setSelectedPlan(plan);
    setCurrentExerciseIndex(0);
    setIsResting(false);
    setTimeLeft(0);
    setShowAiAssistant(false);
  };

  const completeCurrentExercise = (exerciseName) => {
    onAddWorkout(exerciseName, 4, 10, selectedPlan.category === "Strength" ? 40 : 0, 10);
    if (currentExerciseIndex < selectedPlan.exercises.length - 1) {
      setTimeLeft(selectedPlan.restTime);
      setIsResting(true);
      setCurrentExerciseIndex((prev) => prev + 1);
    } else {
      alert(`Workout Completed! Journey tracked successfully to your global metrics history logs.`);
      setSelectedPlan(null);
    }
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customName) return;
    onAddWorkout(customName, sets, reps, weight, duration);
    alert(`"${customName}" logged into history!`);
    setCustomName('');
  };

  const activeExerciseName = selectedPlan ? selectedPlan.exercises[currentExerciseIndex] : "";
  const activeGuide = exerciseGuides[activeExerciseName] || { tips: ["Perform exercises smoothly with maximum control."], target: "General Conditioning", tempo: "Regular Pace" };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 animate-fadeIn pb-16 relative">
      
      {/* SECTION VIEW 1: ACTIVE LIVE PLAN TRACKER HUD */}
      {selectedPlan ? (
        <div className="flex flex-col lg:flex-row gap-6 max-w-4xl mx-auto items-stretch">
          
          {/* Main Exercise HUD Panel */}
          <div className="flex-1 bg-slate-900/60 border border-slate-800/80 p-6 md:p-8 rounded-3xl backdrop-blur-xl shadow-2xl text-center space-y-6 flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase font-black tracking-widest bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full border border-blue-500/20">
                Session Active: {selectedPlan.name}
              </span>
              <p className="text-xs text-slate-500 mt-2">
                Exercise {currentExerciseIndex + 1} of {selectedPlan.exercises.length}
              </p>
            </div>

            {/* TIMER SCREEN DISPLAY */}
            {isResting ? (
              <div className="bg-emerald-500/5 border border-emerald-500/20 py-8 px-4 rounded-2xl animate-pulse">
                <span className="block text-xs font-bold text-emerald-400 uppercase tracking-widest">Interval Rest Countdown</span>
                <h3 className="text-6xl font-black text-white mt-2">{timeLeft}s</h3>
                <p className="text-xs text-slate-400 mt-2">Up Next: <span className="text-slate-200 font-bold">{selectedPlan.exercises[currentExerciseIndex]}</span></p>
                <button onClick={() => setIsResting(false)} className="mt-3 text-[9px] uppercase tracking-wider bg-slate-800 px-2.5 py-1 rounded text-slate-400 hover:text-white transition-colors">Skip Rest ⏭️</button>
              </div>
            ) : (
              <div className="bg-slate-950/60 border border-slate-800/80 py-8 px-4 rounded-2xl relative group">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Active Target Exercise</span>
                <h3 className="text-xl md:text-2xl font-black text-white mt-2 px-2">{activeExerciseName}</h3>
                <p className="text-xs text-slate-500 mt-1">4 working sets × 10 reps</p>
                
                {/* 🤖 CHOOSE AI COACH BUTTON TRIGGER */}
                <button 
                  onClick={() => setShowAiAssistant(!showAiAssistant)}
                  className="mt-4 bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-[10px] font-black uppercase px-3 py-1.5 rounded-xl shadow-md transition-all active:scale-95"
                >
                  {showAiAssistant ? "🤖 Close Coach AI" : "🤖 Ask Coach AI (Form Guide)"}
                </button>
              </div>
            )}

            <div className="flex gap-2 pt-2">
              <button onClick={() => setSelectedPlan(null)} className="w-1/3 bg-slate-800 hover:bg-slate-750 text-slate-400 font-bold py-3 rounded-xl text-xs uppercase tracking-wider transition-all">Abort</button>
              <button disabled={isResting} onClick={() => completeCurrentExercise(activeExerciseName)} className={`w-2/3 font-black py-3 rounded-xl text-xs uppercase tracking-widest transition-all ${isResting ? 'bg-slate-800 text-slate-600 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20'}`}>
                Set Completed →
              </button>
            </div>
          </div>

          {/* ⚡ RIGHT SIDE PANEL: THE PREMIUM COACH LOGIC ASSISTANT PANEL */}
          {showAiAssistant && (
            <div className="w-full lg:w-80 bg-linear-to-b from-slate-900 to-slate-950 border border-purple-500/20 p-6 rounded-3xl shadow-2xl flex flex-col justify-between animate-fadeIn">
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                  <div className="h-8 w-8 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/30 text-base">🤖</div>
                  <div>
                    <h4 className="text-xs font-black text-white uppercase tracking-wider">Coach AI Assistant</h4>
                    <p className="text-[10px] text-purple-400 font-bold">Form Correction Engine</p>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Primary Target:</p>
                  <p className="text-xs font-bold text-slate-200 bg-slate-950 border border-slate-850 px-2.5 py-1 rounded-lg w-fit">{activeGuide.target}</p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Execution Instructions:</p>
                  <ul className="space-y-2">
                    {activeGuide.tips.map((tip, i) => (
                      <li key={i} className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-2 rounded-xl border border-slate-900 flex items-start gap-2">
                        <span className="text-purple-400 font-bold mt-0.5">{i+1}.</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-slate-850 pt-3 mt-4 flex justify-between items-center bg-purple-500/5 p-2 rounded-xl border border-purple-500/10 text-[10px]">
                <span className="font-bold text-purple-400 uppercase tracking-wide">Pro Tempo Guide:</span>
                <span className="text-slate-300 font-mono font-bold bg-slate-950 px-2 py-0.5 rounded border border-slate-850">{activeGuide.tempo}</span>
              </div>
            </div>
          )}

        </div>
      ) : (
        
        /* SECTION VIEW 2: PLAN SELECTOR GRID & MANUAL OVERRIDE PACK */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div>
              <h1 className="text-xl font-black uppercase tracking-wider text-white">Select Training Framework</h1>
              <p className="text-xs text-slate-400 mt-0.5">Launch a structured split routine to activate live timer telemetry and step-by-step assistant coaching guides.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {workoutPlans.map((plan, idx) => (
                <div key={idx} className="bg-slate-900/40 border border-slate-800/80 p-5 rounded-2xl hover:border-blue-500/40 transition-all flex flex-col justify-between group">
                  <div>
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-slate-800 text-slate-400">{plan.category}</span>
                      <span className="text-[10px] text-slate-500 font-medium">⏱️ {plan.restTime}s Rest</span>
                    </div>
                    <h3 className="text-lg font-black text-white mt-3 group-hover:text-blue-400 transition-colors">{plan.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">Exercises: {plan.exercises.join(', ')}</p>
                  </div>
                  <button onClick={() => startPlanRoutine(plan)} className="w-full bg-slate-800 group-hover:bg-blue-600 text-slate-200 group-hover:text-white font-bold text-xs uppercase py-2.5 rounded-xl transition-all mt-5 tracking-wider">
                    Launch Routine Session
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* MANUAL SUBMISSION COMPONENT BACKUP BOX */}
          <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-3xl backdrop-blur-sm shadow-xl h-fit">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Manual Entry Override</h2>
            <form onSubmit={handleCustomSubmit} className="space-y-4">
              <div>
                <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1 tracking-wider">Exercise Name</label>
                <input type="text" required value={customName} onChange={(e) => setCustomName(e.target.value)} placeholder="e.g. Incline Bench Press" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1 tracking-wider">Sets</label>
                  <input type="number" value={sets} onChange={(e) => setSets(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1 tracking-wider">Reps</label>
                  <input type="number" value={reps} onChange={(e) => setReps(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none" />
                </div>
                <div>
                  <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1 tracking-wider">Load (kg)</label>
                  <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1 tracking-wider">Total Duration (mins)</label>
                <input type="number" value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none" />
              </div>
              <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-xl text-xs uppercase tracking-widest transition-all mt-2">Log Quick Entry</button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}