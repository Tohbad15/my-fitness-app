import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Nav() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // 📱 Mobile dropdown open/close state logic
  const [isOpen, setIsOpen] = useState(false);

  const navigationLinks = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Log Workout', path: '/log-workout' },
    { name: '30-Day Goals', path: '/goals' }
  ];

  const handleMobileNav = (path) => {
    navigate(path);
    setIsOpen(false); // Close the dropdown menu automatically after tapping
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 border-b border-slate-900 backdrop-blur-xl w-full">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo Identity */}
        <div onClick={() => navigate('/dashboard')} className="flex items-center gap-2 cursor-pointer select-none">
          <div className="h-7 w-7 rounded-lg bg-linear-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-black">
            FL
          </div>
          <span className="text-sm font-black tracking-wider text-white uppercase">
            Fit<span className="text-blue-500">Log</span>
          </span>
        </div>

        {/* 💻 DESKTOP LINK LINKS (Hidden on small mobile screens via 'hidden md:flex') */}
        <div className="hidden md:flex items-center gap-1.5 bg-slate-900/40 p-1.5 rounded-xl border border-slate-900">
          {navigationLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className={`text-xs font-black px-4 py-2 rounded-lg uppercase tracking-wider transition-all ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/10' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
                }`}
              >
                {link.name}
              </button>
            );
          })}
        </div>

        {/* 📱 MOBILE HAMBURGER BUTTON (Visible ONLY on small phone viewports via 'md:hidden') */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white focus:outline-none transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? (
            /* X Close Vector Icon */
            <svg className="h-5 w-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            /* Hamburger Bars Vector Icon */
            <svg className="h-5 w-5 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

      </div>

      {/* 📱 MOBILE DROPDOWN DRAWER PANEL (Renders dynamically on tap) */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-slate-950 border-b border-slate-900 p-4 space-y-2 animate-fadeIn shadow-2xl">
          {navigationLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <button
                key={link.path}
                onClick={() => handleMobileNav(link.path)}
                className={`w-full text-left text-xs font-black px-4 py-3.5 rounded-xl uppercase tracking-widest block transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-900/30 text-slate-400 hover:text-white border border-slate-900'
                }`}
              >
                {link.name}
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}