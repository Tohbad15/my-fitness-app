import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Footer() {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-slate-950 border-t border-slate-900 overflow-hidden z-10">
      {/* Visual Design Accent Grid & Glowing Line */}
      <div className="absolute top-0 left-0 right-0 h-1px bg-linear-to-r from-transparent via-blue-500/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="h-7 w-7 rounded-lg bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-black">
                FL
              </span>
              <span className="text-base font-black tracking-wider text-white uppercase">
                Fit<span className="text-blue-500">Log</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed font-medium">
              An intelligent, state-driven 30-day tactical training companion engineered to track performance telemetry, manage rest optimization patterns, and guide body recomposition.
            </p>
          </div>

          {/* Navigation Links Column */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Platform Hub</h4>
            <ul className="space-y-2.5 text-xs font-bold">
              <li>
                <button onClick={() => navigate('/dashboard')} className="text-slate-400 hover:text-blue-400 transition-colors">
                  Control Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/log-workout')} className="text-slate-400 hover:text-blue-400 transition-colors">
                  Telemetry Logger
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/goals')} className="text-slate-400 hover:text-blue-400 transition-colors">
                  30-Day Blueprints
                </button>
              </li>
            </ul>
          </div>

          {/* Social Media Vectors Column */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Telemetry Nodes</h4>
            <div className="flex gap-3">
              {/* GitHub Link Icon (Using pure native inline SVG paths) */}
              <a 
                href="https://github.com" target="_blank" rel="noreferrer"
                className="h-9 w-9 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-all hover:scale-105"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>

              {/* Twitter/X Icon */}
              <a 
                href="https://twitter.com" target="_blank" rel="noreferrer"
                className="h-9 w-9 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-all hover:scale-105"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Metadata Copyright Row */}
        <div className="border-t border-slate-900/60 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          <p>© {currentYear} FitLog Inc. All global telemetry rights reserved.</p>
          <div className="flex gap-4">
            <span className="text-slate-600">Built for Premium Adaptation</span>
          </div>
        </div>

      </div>
    </footer>
  );
}