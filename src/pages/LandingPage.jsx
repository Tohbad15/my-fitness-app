
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 overflow-hidden bg-slate-950">
      
      {/* 🎥 PREMIUM BACKGROUND VIDEO STREAM */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-30 select-none pointer-events-none"
      >
        {/* Looks directly into your public folder for the mp4 file */}
        <source src="/fitness_bg.mp4" type="video/mp4" />

      </video>

      {/* High-end cinematic dark overlay vignette */}
      <div className="absolute inset-0 bg-linear-to-b from-slate-950/40 via-slate-950/80 to-slate-950 z-1"></div>

      {/* Hero content blocks */}
      <div className="relative z-10 text-center max-w-2xl mx-auto space-y-6">
        <span className="text-xs font-black tracking-widest text-blue-500 uppercase bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full backdrop-blur-md">
          Your Ultimate Fitness Companion
        </span>
        
        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-none">
          TRACK EVERY WORKOUT. <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-emerald-400">
            WATCH PROGRESS GROW.
          </span>
        </h1>
        
        <p className="text-sm md:text-base text-slate-300 max-w-md mx-auto font-medium leading-relaxed drop-shadow-md">
          Log custom sets, reps, and weights. Monitor consistency splits using predictive chart tracking analytics.
        </p>

        <div className="pt-4">
          <button 
            onClick={() => navigate('/onboarding')}
            className="group relative inline-flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white font-black px-8 py-4 rounded-2xl text-sm uppercase tracking-widest transition-all shadow-xl shadow-blue-600/30 active:scale-95"
          >
            Get Started
            <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>
      </div>

    </div>
  );
}