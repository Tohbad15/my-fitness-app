import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import OnBoarding from './pages/OnBoarding'; 
import Dashboard from './pages/Dashboard';
import LogWorkoutPage from './pages/LogWorkoutPage';
import GoalsPage from './pages/GoalsPage';
import Navbar from './components/Nav';
import Footer from './components/Footer';


export default function App() {
  const [profileData, setProfileData] = useState(() => {
    const saved = localStorage.getItem('fitlog_profile');
    return saved ? JSON.parse(saved) : null;
  });

  const location = useLocation();

  // Shared Global Workouts State (Syncs automatically with localStorage)
  const [workouts, setWorkouts] = useState(() => {
    const saved = localStorage.getItem('fitlog_workouts');
    return saved ? JSON.parse(saved) : [
      { id: 1, type: 'Squats', sets: 4, reps: 8, weightUsed: 60, duration: 15, date: 'May 18' },
      { id: 2, type: 'Bench Press', sets: 3, reps: 10, weightUsed: 50, duration: 20, date: 'May 19' }
    ];
  });

  // Automatically track and save workouts to localStorage
  useEffect(() => {
    localStorage.setItem('fitlog_workouts', JSON.stringify(workouts));
  }, [workouts]);

  // Save profile metrics to localStorage when updated
  useEffect(() => {
    if (profileData) {
      localStorage.setItem('fitlog_profile', JSON.stringify(profileData));
    }
  }, [profileData]);

  // Handler to inject new sessions from LogWorkoutPage or pre-set plans
  const addWorkoutEntry = (type, sets, reps, weight, duration) => {
    const newWorkout = {
      id: Date.now() + Math.random(),
      type,
      sets: Number(sets) || 0,
      reps: Number(reps) || 0,
      weightUsed: Number(weight) || 0,
      duration: Number(duration) || 0,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    };
    setWorkouts((prev) => [newWorkout, ...prev]);
  };

  // Premium feature: Hide Navbar on the cinematic landing and onboarding pages
  const hideNavbarPaths = ['/', '/onboarding'];
  const showNavbar = !hideNavbarPaths.includes(location.pathname);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased flex flex-col">
      
      {/* 🧭 Global Navbar — Renders elegantly on internal pages */}
      {showNavbar && <Navbar />}

      {/* 🚀 Main Display Content — Uses 'pt-24' only if Navbar is visible */}
      <main className={`grow flex w-full ${showNavbar ? 'pt-24 px-4 md:px-8' : ''}`}>
        <Routes>
          {/* Main Cinematic Core Gate */}
          <Route path="/" element={<LandingPage />} />
          
          {/* User Profile Form Setup Gate */}
          <Route path="/onboarding" element={<OnBoarding setProfileData={setProfileData} />} />
          
          {/* PAGE 1: Core Dashboard Overview Panel */}
          <Route 
            path="/dashboard" 
            element={
              <Dashboard 
                profileData={profileData} 
                workouts={workouts} 
                setWorkouts={setWorkouts} 
                addWorkoutEntry={addWorkoutEntry}
              />
            } 
          />
          
          {/* PAGE 2: Independent Workout Entry Logger Form */}
          <Route 
            path="/log-workout" 
            element={<LogWorkoutPage onAddWorkout={addWorkoutEntry} />} 
          />

          {/* PAGE 3: Target Fitness Benchmark Milestones */}
          <Route 
            path="/goals" 
            element={<GoalsPage />} 
          />

          {/* Automation redirect fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        
      </main>
      <Footer/>
    </div>
  );
}